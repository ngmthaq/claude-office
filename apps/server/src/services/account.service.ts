import { randomUUID } from 'node:crypto';
import { lstatSync, mkdirSync, realpathSync, statSync } from 'node:fs';
import { join, sep } from 'node:path';
import type { FastifyBaseLogger } from 'fastify';
import { ACCOUNT_NAME_MAX, type Account } from '@claude-office/shared';
import { HOME_DIR } from '@/configs/app.config.ts';
import type { AccountResult } from '@/dtos/account-result.dto.ts';
import type { AccountRepository } from '@/repositories/account.repository.ts';
import type { AccountAuthService } from '@/services/account-auth.service.ts';
import type { EventBusService } from '@/services/event-bus.service.ts';

const FOLDER_PATTERN = /^\.[A-Za-z0-9._-]{1,63}$/;
const DEFAULT_FOLDER = '.claude';
const ACCOUNT_DIR_MODE = 0o700;

const fail = (message: string): AccountResult => ({ ok: false, message });

export class AccountService {
  constructor(
    private readonly accountRepository: AccountRepository,
    private readonly accountAuthService: AccountAuthService,
    private readonly eventBusService: EventBusService,
    private readonly log: FastifyBaseLogger,
  ) {}

  activeId(): string | undefined {
    return this.accountRepository.getActive()?.id;
  }

  list(): Account[] {
    return this.accountRepository.list();
  }

  add(rawName: string, folder: string): AccountResult {
    const name = rawName.trim();
    const nameError = this.validateName(name);
    if (nameError) return fail(nameError);
    const folderError = this.validateFolder(folder);
    if (folderError) return fail(folderError);
    const folderCheck = this.ensureFolder(folder);
    if (folderCheck) return fail(folderCheck);

    const id = randomUUID();
    this.accountRepository.insert(id, name, folder, Date.now());
    this.log.info({ folder }, 'account added');
    this.eventBusService.notifyAccountsChanged();
    void this.accountAuthService.refresh(id);
    return { ok: true };
  }

  rename(id: string, rawName: string): AccountResult {
    if (!this.accountRepository.get(id)) return fail('Account not found.');
    const name = rawName.trim();
    const nameError = this.validateName(name, id);
    if (nameError) return fail(nameError);

    this.accountRepository.setName(id, name);
    this.log.info({ accountId: id }, 'account renamed');
    this.eventBusService.notifyAccountsChanged();
    return { ok: true };
  }

  switch(id: string): AccountResult {
    const account = this.accountRepository.get(id);
    if (!account) return fail('Account not found.');
    if (account.isActive) return { ok: true };

    this.accountRepository.setActive(id);
    this.log.info({ accountId: id }, 'account switched');
    this.eventBusService.notifyAccountsChanged();
    this.eventBusService.notifyChanged();
    this.eventBusService.notifyArchivedChanged();
    return { ok: true };
  }

  remove(id: string): AccountResult {
    const account = this.accountRepository.get(id);
    if (!account) return fail('Account not found.');
    if (account.isDefault) return fail("The default account can't be removed.");
    if (account.isActive) return fail('Switch to another account first.');
    if (this.accountAuthService.isLoggingIn(id)) return fail('Cancel the login first.');
    if (this.accountRepository.countRooms(id) > 0) return fail('Close or remove its rooms first.');

    this.accountRepository.delete(id);
    this.accountAuthService.forget(id);
    this.log.info({ accountId: id }, 'account removed');
    this.eventBusService.notifyAccountsChanged();
    this.eventBusService.notifyAccountStatusChanged();
    return { ok: true };
  }

  private validateName(name: string, selfId?: string): string | null {
    if (name.length < 1 || name.length > ACCOUNT_NAME_MAX) {
      return `Name is required and must be at most ${ACCOUNT_NAME_MAX} characters.`;
    }
    const existing = this.accountRepository.findByName(name);
    if (existing && existing.id !== selfId) return 'Another account already uses this name.';
    return null;
  }

  private validateFolder(folder: string): string | null {
    if (!FOLDER_PATTERN.test(folder) || folder.includes('..')) {
      return 'Folder name must start with "." and use only letters, digits, ".", "-" or "_".';
    }
    if (folder.toLowerCase() === DEFAULT_FOLDER) return 'This folder is for the default account.';
    if (this.accountRepository.findByFolder(folder))
      return 'Another account already uses this folder.';
    return null;
  }

  private ensureFolder(folder: string): string | null {
    const path = join(HOME_DIR, folder);
    let exists = true;
    try {
      lstatSync(path);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') return 'This path is not a folder.';
      exists = false;
    }

    if (!exists) {
      try {
        mkdirSync(path, { mode: ACCOUNT_DIR_MODE });
        return null;
      } catch {
        return 'Could not create this folder.';
      }
    }

    try {
      const real = realpathSync(path);
      if (!statSync(real).isDirectory()) return 'This path is not a folder.';
      const home = realpathSync(HOME_DIR);
      if (!real.startsWith(home + sep)) return 'This folder points outside your home folder.';
    } catch {
      return 'This path is not a folder.';
    }
    return null;
  }
}
