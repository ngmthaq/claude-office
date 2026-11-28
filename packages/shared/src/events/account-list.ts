import { z } from 'zod';

export const AccountListEventSchema = z.object({
  type: z.literal('account_list'),
});

export type AccountListEvent = z.infer<typeof AccountListEventSchema>;
