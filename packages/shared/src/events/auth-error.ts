import { z } from 'zod';

export const AuthErrorEventSchema = z.object({
  type: z.literal('auth_error'),
  roomId: z.string(),
  message: z.string(),
  accountId: z.string().optional(),
  accountName: z.string().nullable().optional(),
});

export type AuthErrorEvent = z.infer<typeof AuthErrorEventSchema>;
