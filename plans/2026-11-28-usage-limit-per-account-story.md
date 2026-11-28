# S6 — Usage limit per account

- **Epic:** [Multiple Claude Accounts overview](./2026-11-28-multi-account-overview.md)
- **Story Points:** 2
- **Depends On:** S4 ([doc](./2026-11-28-switch-account-run-sessions-story.md))

## User Story

As a user, I want the usage meter to show the active account's own 5-hour limit so that I know how much I have left on that account.

## Goal

**Problem:** `apps/server/src/services/usage-limit.service.ts` keeps one limit for the whole app. With two accounts, the meter mixes both accounts' values. The user cannot tell how much is left on the active account.

**Solution:** The service keeps one limit for each account. The meter shows the active account's limit, and "no data" when that account has none yet.

**Impact:** The user plans work on each account with the right numbers.

## Requirements

### Functional Requirements

- Keep one 5-hour limit for each account.
- A rate-limit event or usage refresh changes only the limit of the session's own account.
- The meter shows the active account's limit, and reloads after a switch.
- An account with no data yet shows "no data".

### Non-Functional Requirements

- **Correctness:** a background account's events never change the active account's meter.

## Acceptance Criteria

- [ ] Given two accounts with different usage, when I switch accounts, then the usage meter shows the new account's 5-hour limit.
- [ ] Given an account with no data yet, when I switch to it, then the meter shows "no data" instead of the other account's value.
- [ ] Given a session on a background account sends a rate-limit event, when it comes in, then only that account's limit changes.

## Tasks

| #    | Task                                                                                                                       | Done when                            | Depends On |
| ---- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ---------- |
| S6.1 | [BE] Keep one limit for each account in `apps/server/src/services/usage-limit.service.ts`. Send the active account's limit | Two accounts keep separate values    | S4.2       |
| S6.2 | [FE] Reload `apps/web/src/hooks/store/useUsageLimitStore.ts` on account switch, and show "no data" when it is empty      | The meter matches the active account | S6.1, S4.5 |
| S6.3 | [QA] Check the S6 acceptance criteria by hand                                                                              | Every criterion is checked and passes | S6.2       |

## Estimate

- **Points:** 2
- **Reason:** Low effort, low complexity, low uncertainty. One service holds a map instead of one value, and one store reloads.

## Out of Scope

- Weekly or other limit types.
- Showing all accounts' limits at the same time.
