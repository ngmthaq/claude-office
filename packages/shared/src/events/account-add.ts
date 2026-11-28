import { z } from 'zod';
import { ACCOUNT_NAME_MAX } from '../models/account.ts';

export const AccountAddEventSchema = z.object({
  type: z.literal('account_add'),
  name: z.string().trim().max(ACCOUNT_NAME_MAX),
  folder: z.string().max(64),
});

export type AccountAddEvent = z.infer<typeof AccountAddEventSchema>;
