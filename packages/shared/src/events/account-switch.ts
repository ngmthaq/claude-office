import { z } from 'zod';

export const AccountSwitchEventSchema = z.object({
  type: z.literal('account_switch'),
  accountId: z.string().min(1),
});

export type AccountSwitchEvent = z.infer<typeof AccountSwitchEventSchema>;
