ALTER TABLE accounts ADD COLUMN is_active INTEGER NOT NULL DEFAULT 0;
UPDATE accounts SET is_active = 1 WHERE is_default = 1;
CREATE UNIQUE INDEX accounts_active_unique ON accounts (is_active) WHERE is_active = 1;
