# S2 — Manage accounts

- **Epic:** [Multiple Claude Accounts overview](./2026-11-28-multi-account-overview.md)
- **Story Points:** 5
- **Depends On:** —

## User Story

As a user, I want to add, rename, and remove accounts, each with its own config folder, so that the app knows all my Claude accounts.

## Goal

**Problem:** The app only knows the default login in `~/.claude`. It has no idea that the user has other accounts, or which folder each one uses. On another device, `~/.claude` may be a different account.

**Solution:** An `accounts` table and an "Accounts" dialog. Each account has a display name and a folder name in the home folder. On first start, the app adds `~/.claude` as the first account and asks the user to name it. Existing rooms belong to that account.

**Impact:** The app has a list of accounts. The login (S3) and switch (S4) stories build on it.

## Requirements

### Functional Requirements

- On first start, add an account for `~/.claude` and ask the user for its name. Show this prompt once.
- Existing rooms move to the `~/.claude` account.
- Add an account with a display name and a folder name. The app suggests a folder name, for example `.claude-enterprise`.
- The folder is directly in the home folder. If it does not exist, the app creates it. If it exists, the app reuses it and does not change its files.
- Reject folder names with `/` or `..`, empty names, and folders that another account already uses.
- Rename an account's display name. Its folder cannot change.
- Remove an account. Its folder and files stay on disk. The last account cannot be removed.

### Non-Functional Requirements

- **Security:** the server checks every folder name. It never creates or reads a folder outside the home folder.
- **Data:** the migration keeps all existing rooms, with no data loss.
- **Privacy:** the app never reads the credential files inside a config folder.

## Acceptance Criteria

- [ ] Given no accounts yet, when the app starts, then it adds an account for `~/.claude` and asks me to name it. Existing rooms belong to that account.
- [ ] Given the account dialog, when I add an account with a name and a folder name, then the app saves it. If the folder does not exist, the app creates it in my home folder.
- [ ] Given a folder that already exists, when I add it, then the app reuses it without changing its files.
- [ ] Given a folder name with `/`, `..`, or a name already in use, when I save, then the app shows an error and saves nothing.
- [ ] Given an account, when I rename it, then the new name shows everywhere. Its folder does not change.
- [ ] Given more than one account, when I remove one, then it leaves the app, and its folder and files stay on disk.
- [ ] Given only one account, when I try to remove it, then the app blocks it.

## Tasks

| #    | Task                                                                                                                                                         | Done when                                                                     | Depends On |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- | ---------- |
| S2.1 | [DB] Add migration `0006_accounts.sql` in `apps/server/src/migrations/`: an `accounts` table (id, name, folder name, created_at) and `rooms.account_id`. Existing rooms go to the `~/.claude` account | The migration runs on a copy of a real DB, and all rooms have an account      | —          |
| S2.2 | [BE] Add an account repository, service, and controller in `apps/server/src/` (list, add, rename, remove) with folder checks                                | The API returns the right errors for bad names, duplicates, and the last account | S2.1       |
| S2.3 | [BE] Add account models and events in `packages/shared/src/models/` and `packages/shared/src/events/`                                                       | The web and server build with the new types                                   | —          |
| S2.4 | [FE] Build an "Accounts" dialog in `apps/web/src/components/organisms/`: list, add, rename, remove                                                          | The dialog shows server errors and updates the list                           | S2.2, S2.3 |
| S2.5 | [FE] Show a first-start prompt that asks for the `~/.claude` account's name                                                                                 | The prompt shows once, then never again                                       | S2.4       |
| S2.6 | [QA] Check the S2 acceptance criteria by hand                                                                                                               | Every criterion is checked and passes                                         | S2.5       |

## Estimate

- **Points:** 5
- **Reason:** Medium effort, medium complexity, low uncertainty. New table, a data migration, a CRUD API, a dialog, and a first-start prompt. Known patterns.

## Out of Scope

- Log in and log out (S3).
- Switching the active account (S4).
- Config folders outside the home folder.
- Changing an account's folder after it is added.
- Deleting a folder from disk.
