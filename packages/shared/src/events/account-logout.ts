import { z } from 'zod';

export const AccountLogoutEventSchema = z.object({
  type: z.literal('account_logout'),
  accountId: z.string().min(1),
});

export type AccountLogoutEvent = z.infer<typeof AccountLogoutEventSchema>;
