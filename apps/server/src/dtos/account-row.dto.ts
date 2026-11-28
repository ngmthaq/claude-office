import { z } from 'zod';

export const AccountRowSchema = z
  .object({
    id: z.string(),
    name: z.string().nullable(),
    folder: z.string(),
    is_default: z.number(),
    is_active: z.number(),
    created_at: z.number(),
  })
  .transform((row) => ({
    id: row.id,
    name: row.name,
    folder: row.folder,
    isDefault: row.is_default === 1,
    isActive: row.is_active === 1,
    createdAt: row.created_at,
  }));

export type RawAccountRow = z.input<typeof AccountRowSchema>;

export function parseAccountRow(raw: unknown) {
  return AccountRowSchema.parse(raw);
}
