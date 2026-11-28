import { z } from 'zod';

export const AccountLoginEventSchema = z.object({
  type: z.literal('account_login'),
  accountId: z.string().min(1),
});

export type AccountLoginEvent = z.infer<typeof AccountLoginEventSchema>;
