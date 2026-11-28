import type { WebSocket } from 'ws';
import type { ClientEvent } from '@claude-office/shared';
import type { AccountResult } from '@/dtos/account-result.dto.ts';
import type { AccountAuthService } from '@/services/account-auth.service.ts';
import type { AccountService } from '@/services/account.service.ts';
import { WsSendUtil } from '@/utils/ws-send.util.ts';

export class AccountController {
  constructor(
    private readonly accountService: AccountService,
    private readonly accountAuthService: AccountAuthService,
  ) {}

  list(socket: WebSocket): void {
    WsSendUtil.send(socket, { type: 'accounts', accounts: this.accountService.list() });
    void this.accountAuthService.refreshAll();
  }

  add(socket: WebSocket, event: Extract<ClientEvent, { type: 'account_add' }>): void {
    this.reply(socket, this.accountService.add(event.name, event.folder));
  }

  rename(socket: WebSocket, event: Extract<ClientEvent, { type: 'account_rename' }>): void {
    this.reply(socket, this.accountService.rename(event.accountId, event.name));
  }

  remove(socket: WebSocket, event: Extract<ClientEvent, { type: 'account_remove' }>): void {
    this.reply(socket, this.accountService.remove(event.accountId));
  }

  switch(socket: WebSocket, event: Extract<ClientEvent, { type: 'account_switch' }>): void {
    this.reply(socket, this.accountService.switch(event.accountId));
  }

  login(socket: WebSocket, event: Extract<ClientEvent, { type: 'account_login' }>): void {
    this.reply(socket, this.accountAuthService.login(event.accountId));
  }

  cancelLogin(
    socket: WebSocket,
    event: Extract<ClientEvent, { type: 'account_login_cancel' }>,
  ): void {
    this.reply(socket, this.accountAuthService.cancel(event.accountId));
  }

  async logout(
    socket: WebSocket,
    event: Extract<ClientEvent, { type: 'account_logout' }>,
  ): Promise<void> {
    this.reply(socket, await this.accountAuthService.logout(event.accountId));
  }

  private reply(socket: WebSocket, result: AccountResult): void {
    if (!result.ok) {
      WsSendUtil.send(socket, WsSendUtil.errorEvent('account_failed', result.message));
    }
  }
}
