# S5 — History per account

- **Epic:** [Multiple Claude Accounts overview](./2026-11-28-multi-account-overview.md)
- **Story Points:** 3
- **Depends On:** S4 ([doc](./2026-11-28-switch-account-run-sessions-story.md))

## User Story

As a user, I want the History dialog to show only the active account's old sessions so that I can resume the right account's work.

## Goal

**Problem:** The History dialog lists old sessions from `~/.claude` only. Sessions from other accounts do not show. If they did show in one list, the user could resume them on the wrong account.

**Solution:** The history repository reads the active account's config folder. A session resumed from history becomes a room of that account.

**Impact:** The user finds and resumes old work for each account.

## Requirements

### Functional Requirements

- The History dialog shows only sessions from the active account's folder.
- A resumed session opens as a room of that account, with its old messages.
- The open History dialog reloads after an account switch.

### Non-Functional Requirements

- **Correctness:** sessions from one account never show in another account's history.
- **Performance:** the list loads as fast as it does today.

## Acceptance Criteria

- [ ] Given the active account, when I open the History dialog, then it shows only the sessions in that account's folder.
- [ ] Given an old session in the list, when I resume it, then it opens as a room of that account, with its old messages.
- [ ] Given I switch accounts while the History dialog is open, when the switch finishes, then the list shows the new account's sessions.

## Tasks

| #    | Task                                                                                                                                                       | Done when                                      | Depends On |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ---------- |
| S5.1 | [BE] Make `apps/server/src/repositories/history.repository.ts` (`listSessions`, `getSessionMessages`) read the active account's folder, using the S1 approach | Each account lists only its own sessions       | S1.4, S4.1 |
| S5.2 | [BE] Set `account_id` when a room is resumed from history                                                                                                 | The resumed room belongs to the right account  | S5.1       |
| S5.3 | [FE] Reload `apps/web/src/hooks/store/useHistoryStore.ts` when the active account changes                                                                | The open dialog updates after a switch         | S5.1, S4.5 |
| S5.4 | [QA] Check the S5 acceptance criteria by hand                                                                                                             | Every criterion is checked and passes          | S5.3       |

## Estimate

- **Points:** 3
- **Reason:** Low effort, medium complexity, medium uncertainty. Small change, but it depends on how S1 finds `listSessions()` can read another folder. Re-estimate after S1.

## Out of Scope

- Searching history across all accounts.
- Moving an old session to another account.
