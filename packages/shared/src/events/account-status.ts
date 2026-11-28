import { z } from 'zod';
import { AccountStatusSchema } from '../models/account-status.ts';

export const AccountStatusEventSchema = z.object({
  type: z.literal('account_status'),
  statuses: z.array(AccountStatusSchema),
});

export type AccountStatusEvent = z.infer<typeof AccountStatusEventSchema>;
