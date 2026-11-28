import type { FastifyBaseLogger } from 'fastify';
import { z } from 'zod';
import type { AccountStatus } from '@claude-office/shared';
import {
  AUTH_LOGIN_TIMEOUT_MS,
  AUTH_LOGOUT_TIMEOUT_MS,
  AUTH_STATUS_TIMEOUT_MS,
} from '@/configs/auth.config.ts';
import type { AccountResult } from '@/dtos/account-result.dto.ts';
import type { ClaudeCliHandle, ClaudeCliOptions } from '@/dtos/claude-cli-run.dto.ts';
import type { AccountRepository } from '@/repositories/account.repository.ts';
import type { ClaudeCliRepository } from '@/repositories/claude-cli.repository.ts';
import type { EventBusService } from '@/services/event-bus.service.ts';
import { AccountEnvUtil } from '@/utils/account-env.util.ts';

const LOGIN_URL_PATTERN = /visit:\s*(https:\/\/\S+)/;
const MESSAGE_CANCELLED = 'Login cancelled';
const MESSAGE_TIMED_OUT = 'Login timed out';
const MESSAGE_FAILED = 'Login failed';

const StatusOutputSchema = z.object({
  loggedIn: z.boolean().nullish(),
  email: z.string().nullish(),
  orgName: z.string().nullish(),
});

const fail = (message: string): AccountResult => ({ ok: false, message });

export class AccountAuthService {
  private readonly statuses = new Map<string, AccountStatus>();
  private readonly logins = new Map<string, ClaudeCliHandle>();
  private readonly cancelled = new Set<string>();

  constructor(
    private readonly accountRepository: AccountRepository,
    private readonly claudeCliRepository: ClaudeCliRepository,
    private readonly eventBusService: EventBusService,
    private readonly log: FastifyBaseLogger,
  ) {}

  list(): AccountStatus[] {
    return this.accountRepository
      .list()
      .map((account) => this.statuses.get(account.id) ?? AccountAuthService.blank(account.id));
  }

  isLoggingIn(accountId: string): boolean {
    return this.logins.has(accountId);
  }

  forget(accountId: string): void {
    this.statuses.delete(accountId);
  }

  stopAll(): void {
    for (const handle of this.logins.values()) handle.kill();
  }

  async refreshAll(): Promise<void> {
    await Promise.all(this.accountRepository.list().map((account) => this.refresh(account.id)));
  }

  async refresh(accountId: string): Promise<void> {
    if (this.logins.has(accountId)) return;
    const account = this.accountRepository.get(accountId);
    if (!account) return;

    const previous = this.statuses.get(accountId) ?? AccountAuthService.blank(accountId);
    const handle = this.start(['auth', 'status'], accountId, { timeoutMs: AUTH_STATUS_TIMEOUT_MS });
    let next: AccountStatus = { ...AccountAuthService.blank(accountId), state: 'unknown' };
    if (handle) {
      const result = await handle.done;
      if (this.logins.has(accountId)) return;
      if (result.code === 0) next = AccountAuthService.fromStatusOutput(accountId, result.stdout);
      else if (result.code === 1 && !result.timedOut) {
        next = { ...next, state: 'logged_out', message: previous.message };
      }
    }
    this.statuses.set(accountId, next);
    this.log.info({ accountId, state: next.state }, 'account status refreshed');
    this.eventBusService.notifyAccountStatusChanged();
  }

  login(accountId: string): AccountResult {
    if (!this.accountRepository.get(accountId)) return fail('Account not found.');
    if (this.logins.has(accountId)) return fail('A login is already running for this account.');

    let urlSeen = false;
    const handle = this.start(['auth', 'login'], accountId, {
      timeoutMs: AUTH_LOGIN_TIMEOUT_MS,
      onStdoutLine: (line) => {
        if (urlSeen) return;
        const match = LOGIN_URL_PATTERN.exec(line);
        if (!match) return;
        urlSeen = true;
        this.setStatus(accountId, { loginUrl: match[1] ?? null });
      },
    });
    if (!handle) return fail('Claude binary not found.');

    this.logins.set(accountId, handle);
    this.setStatus(accountId, {
      state: 'logging_in',
      email: null,
      orgName: null,
      loginUrl: null,
      message: null,
    });
    this.log.info({ accountId }, 'account login started');
    void this.finishLogin(accountId, handle);
    return { ok: true };
  }

  cancel(accountId: string): AccountResult {
    const handle = this.logins.get(accountId);
    if (!handle) return fail('No login is running for this account.');
    this.cancelled.add(accountId);
    handle.kill();
    return { ok: true };
  }

  async logout(accountId: string): Promise<AccountResult> {
    if (!this.accountRepository.get(accountId)) return fail('Account not found.');
    if (this.logins.has(accountId)) return fail('Cancel the login first.');

    const handle = this.start(['auth', 'logout'], accountId, { timeoutMs: AUTH_LOGOUT_TIMEOUT_MS });
    if (!handle) return fail('Claude binary not found.');
    const result = await handle.done;
    this.log.info({ accountId, code: result.code }, 'account logout finished');
    await this.refresh(accountId);
    return { ok: true };
  }

  private async finishLogin(accountId: string, handle: ClaudeCliHandle): Promise<void> {
    const result = await handle.done;
    this.logins.delete(accountId);
    const wasCancelled = this.cancelled.delete(accountId);
    this.log.info(
      { accountId, code: result.code, timedOut: result.timedOut },
      'account login ended',
    );

    if (wasCancelled) this.setLoggedOut(accountId, MESSAGE_CANCELLED);
    else if (result.timedOut) this.setLoggedOut(accountId, MESSAGE_TIMED_OUT);
    else if (result.code === 0) await this.refresh(accountId);
    else this.setLoggedOut(accountId, MESSAGE_FAILED);
  }

  private setLoggedOut(accountId: string, message: string): void {
    this.statuses.set(accountId, {
      ...AccountAuthService.blank(accountId),
      state: 'logged_out',
      message,
    });
    this.eventBusService.notifyAccountStatusChanged();
  }

  private setStatus(accountId: string, patch: Partial<AccountStatus>): void {
    const current = this.statuses.get(accountId) ?? AccountAuthService.blank(accountId);
    this.statuses.set(accountId, { ...current, ...patch });
    this.eventBusService.notifyAccountStatusChanged();
  }

  private start(
    args: string[],
    accountId: string,
    options: ClaudeCliOptions,
  ): ClaudeCliHandle | null {
    const account = this.accountRepository.get(accountId);
    if (!account) return null;
    const handle = this.claudeCliRepository.run(args, AccountEnvUtil.build(account), options);
    if ('error' in handle) {
      this.log.warn({ accountId }, 'claude binary not found');
      return null;
    }
    return handle;
  }

  private static blank(accountId: string): AccountStatus {
    return {
      accountId,
      state: 'unknown',
      email: null,
      orgName: null,
      loginUrl: null,
      message: null,
    };
  }

  private static fromStatusOutput(accountId: string, stdout: string): AccountStatus {
    const blank = AccountAuthService.blank(accountId);
    try {
      const parsed = StatusOutputSchema.safeParse(JSON.parse(stdout));
      if (!parsed.success) return blank;
      const { loggedIn, email, orgName } = parsed.data;
      if (loggedIn !== true) return { ...blank, state: 'logged_out' };
      return { ...blank, state: 'logged_in', email: email ?? null, orgName: orgName ?? null };
    } catch {
      return blank;
    }
  }
}
