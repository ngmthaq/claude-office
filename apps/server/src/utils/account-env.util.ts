import { join } from 'node:path';
import type { Account } from '@claude-office/shared';
import { HOME_DIR } from '@/configs/app.config.ts';

// eslint-disable-next-line @typescript-eslint/no-extraneous-class
export class AccountEnvUtil {
  static configDir(account: Account): string {
    return join(HOME_DIR, account.folder);
  }

  static build(account: Account): NodeJS.ProcessEnv {
    const env: NodeJS.ProcessEnv = { ...process.env };
    if (account.isDefault) delete env.CLAUDE_CONFIG_DIR;
    else env.CLAUDE_CONFIG_DIR = AccountEnvUtil.configDir(account);
    return env;
  }
}
