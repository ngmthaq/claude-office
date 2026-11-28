import type { Account } from '@claude-office/shared';
import type Database from 'better-sqlite3';
import { parseAccountRow, type RawAccountRow } from '@/dtos/account-row.dto.ts';

export const DEFAULT_ACCOUNT_ID = 'default';

export class AccountRepository {
  private static readonly columns = 'id, name, folder, is_default, created_at';

  private readonly listStmt;
  private readonly getStmt;
  private readonly getDefaultStmt;
  private readonly insertStmt;
  private readonly setNameStmt;
  private readonly deleteStmt;
  private readonly countRoomsStmt;
  private readonly findByFolderStmt;
  private readonly findByNameStmt;

  constructor(db: Database.Database) {
    const columns = AccountRepository.columns;
    this.listStmt = db.prepare<[], RawAccountRow>(
      `SELECT ${columns} FROM accounts ORDER BY is_default DESC, created_at ASC`,
    );
    this.getStmt = db.prepare<[string], RawAccountRow>(
      `SELECT ${columns} FROM accounts WHERE id = ?`,
    );
    this.getDefaultStmt = db.prepare<[], RawAccountRow>(
      `SELECT ${columns} FROM accounts WHERE is_default = 1`,
    );
    this.insertStmt = db.prepare(
      'INSERT INTO accounts (id, name, folder, is_default, created_at) VALUES (?, ?, ?, 0, ?)',
    );
    this.setNameStmt = db.prepare('UPDATE accounts SET name = ? WHERE id = ?');
    this.deleteStmt = db.prepare('DELETE FROM accounts WHERE id = ?');
    this.countRoomsStmt = db.prepare<[string], { count: number }>(
      'SELECT COUNT(*) AS count FROM rooms WHERE account_id = ?',
    );
    this.findByFolderStmt = db.prepare<[string], RawAccountRow>(
      `SELECT ${columns} FROM accounts WHERE folder = ? COLLATE NOCASE`,
    );
    this.findByNameStmt = db.prepare<[string], RawAccountRow>(
      `SELECT ${columns} FROM accounts WHERE lower(trim(name)) = lower(?)`,
    );
  }

  list(): Account[] {
    return this.listStmt.all().map(parseAccountRow);
  }

  get(id: string): Account | undefined {
    const row = this.getStmt.get(id);
    return row ? parseAccountRow(row) : undefined;
  }

  getDefault(): Account | undefined {
    const row = this.getDefaultStmt.get();
    return row ? parseAccountRow(row) : undefined;
  }

  insert(id: string, name: string, folder: string, createdAt: number): void {
    this.insertStmt.run(id, name, folder, createdAt);
  }

  setName(id: string, name: string): void {
    this.setNameStmt.run(name, id);
  }

  delete(id: string): void {
    this.deleteStmt.run(id);
  }

  countRooms(accountId: string): number {
    return this.countRoomsStmt.get(accountId)?.count ?? 0;
  }

  findByFolder(folder: string): Account | undefined {
    const row = this.findByFolderStmt.get(folder);
    return row ? parseAccountRow(row) : undefined;
  }

  findByName(name: string): Account | undefined {
    const row = this.findByNameStmt.get(name.trim());
    return row ? parseAccountRow(row) : undefined;
  }
}
