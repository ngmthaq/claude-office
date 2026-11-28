CREATE TABLE accounts (
  id TEXT PRIMARY KEY,
  name TEXT,
  folder TEXT NOT NULL,
  is_default INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
CREATE UNIQUE INDEX accounts_folder_unique ON accounts (folder COLLATE NOCASE);
CREATE UNIQUE INDEX accounts_default_unique ON accounts (is_default) WHERE is_default = 1;
INSERT INTO accounts (id, name, folder, is_default, created_at)
VALUES ('default', NULL, '.claude', 1, CAST(strftime('%s', 'now') AS INTEGER) * 1000);
ALTER TABLE rooms ADD COLUMN account_id TEXT REFERENCES accounts(id);
UPDATE rooms SET account_id = 'default';
