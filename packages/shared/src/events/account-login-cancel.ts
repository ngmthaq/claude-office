import { z } from 'zod';

export const AccountLoginCancelEventSchema = z.object({
  type: z.literal('account_login_cancel'),
  accountId: z.string().min(1),
});

export type AccountLoginCancelEvent = z.infer<typeof AccountLoginCancelEventSchema>;
