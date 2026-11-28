import { z } from 'zod';
import { AccountSchema } from '../models/account.ts';

export const AccountsEventSchema = z.object({
  type: z.literal('accounts'),
  accounts: z.array(AccountSchema),
});

export type AccountsEvent = z.infer<typeof AccountsEventSchema>;
