import { z } from 'zod';

export const ACCOUNT_NAME_MAX = 40;

const ACCOUNT_FOLDER_MAX = 64;
const ACCOUNT_FOLDER_PREFIX = '.claude-';

export const AccountSchema = z.object({
  id: z.string(),
  name: z.string().nullable(),
  folder: z.string(),
  isDefault: z.boolean(),
  isActive: z.boolean(),
  createdAt: z.number(),
});

export type Account = z.infer<typeof AccountSchema>;

export function suggestAccountFolder(name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, ACCOUNT_FOLDER_MAX - ACCOUNT_FOLDER_PREFIX.length)
    .replace(/-+$/g, '');
  return slug ? `${ACCOUNT_FOLDER_PREFIX}${slug}` : '.claude-account';
}
