import { z } from 'zod';

export const AccountLoginStateSchema = z.enum(['unknown', 'logged_in', 'logged_out', 'logging_in']);

export type AccountLoginState = z.infer<typeof AccountLoginStateSchema>;

export const AccountStatusSchema = z.object({
  accountId: z.string(),
  state: AccountLoginStateSchema,
  email: z.string().nullable(),
  orgName: z.string().nullable(),
  loginUrl: z.string().nullable(),
  message: z.string().nullable(),
});

export type AccountStatus = z.infer<typeof AccountStatusSchema>;
