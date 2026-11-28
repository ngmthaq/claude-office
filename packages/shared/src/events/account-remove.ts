import { z } from 'zod';

export const AccountRemoveEventSchema = z.object({
  type: z.literal('account_remove'),
  accountId: z.string().min(1),
});

export type AccountRemoveEvent = z.infer<typeof AccountRemoveEventSchema>;
