import { z } from 'zod';
import { ACCOUNT_NAME_MAX } from '../models/account.ts';

export const AccountRenameEventSchema = z.object({
  type: z.literal('account_rename'),
  accountId: z.string().min(1),
  name: z.string().trim().max(ACCOUNT_NAME_MAX),
});

export type AccountRenameEvent = z.infer<typeof AccountRenameEventSchema>;
