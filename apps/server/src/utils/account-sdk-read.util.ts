import type { Account } from '@claude-office/shared';
import { AccountEnvUtil } from '@/utils/account-env.util.ts';

// eslint-disable-next-line @typescript-eslint/no-extraneous-class
export class AccountSdkReadUtil {
  private static chain: Promise<unknown> = Promise.resolve();

  static run<T>(account: Account, read: () => Promise<T>): Promise<T> {
    const result = AccountSdkReadUtil.chain.then(() => AccountSdkReadUtil.withEnv(account, read));
    AccountSdkReadUtil.chain = result.catch(() => undefined);
    return result;
  }

  private static async withEnv<T>(account: Account, read: () => Promise<T>): Promise<T> {
    const hadValue = 'CLAUDE_CONFIG_DIR' in process.env;
    const previous = process.env.CLAUDE_CONFIG_DIR;
    if (account.isDefault) delete process.env.CLAUDE_CONFIG_DIR;
    else process.env.CLAUDE_CONFIG_DIR = AccountEnvUtil.configDir(account);
    try {
      return await read();
    } finally {
      if (hadValue) process.env.CLAUDE_CONFIG_DIR = previous;
      else delete process.env.CLAUDE_CONFIG_DIR;
    }
  }
}
