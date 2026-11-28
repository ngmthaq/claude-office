# Title: Plan — S6 Usage limit per account

- Classification: feature
- Description: `UsageLimitService` keeps one 5-hour limit per account. The server sends only the active account's limit, or `null`, and the meter shows "No data" when it is empty.

---

## Approach Summary / Goal

- `UsageLimitService` keeps a `Map<accountId, UsageLimit>`.
- `fromRateLimitEvent` and `refresh` take the session's `accountId` and change only that account's entry. The "refreshing" guard also works per account.
- `current(accountId)` returns that account's limit or `null`.
- `ws.route`:
  - It sends `usage_limit` only when the change is for the active account.
  - It also sends the active account's limit on connect and after every switch.
  - The event's `limit` can now be `null`.
- The web store takes `null`. The header always shows the meter, with "No data" when the limit is empty.
- Goal: the meter always shows the active account's own numbers, and a background account never changes it.

## Functional Requirements

- A rate-limit event or usage refresh from a session updates only `session.accountId`'s limit.
- `usage_limit {limit}` reaches sockets in these cases:
  - after a change to the active account's limit
  - on connect, always, even when the limit is `null`
  - after every account switch, whether the switch came from the switcher or from resume
- A change to a background account's limit sends nothing.
- The web: `usage_limit` with `null` clears the store.
- The header shows the meter with the hourglass icon:
  - It shows "No data" when the limit is `null`, or when both values are `null`.
  - Otherwise it shows today's text (resets in … · …% used).
- Limits stay in memory only, the same as today. After a restart, each account shows "No data" until its next session event.

## Non-Functional Requirements

- **Correctness:** an event from a background account's session never changes the active account's meter.
- **Conventions:** follow the existing patterns. Add no explanatory comments, and keep the existing comment about the utilization unit.

## Files in Scope

- **Shared:** `packages/shared/src/events/usage-limit.ts` (`limit` becomes nullable)
- **Server:**
  - `apps/server/src/services/usage-limit.service.ts`
  - `apps/server/src/services/session.service.ts` (the two call sites pass `session.accountId`)
  - `apps/server/src/services/event-bus.service.ts` (the change notice carries `accountId`)
  - `apps/server/src/routes/ws.route.ts` (send on change, connect and switch)
  - `main.ts`, if the wiring changes
- **Web:**
  - `apps/web/src/hooks/store/useUsageLimitStore.ts`
  - `apps/web/src/components/organisms/HeaderActions.tsx`
  - `apps/web/src/components/molecules/UsageLimitBadge.tsx`
  - `apps/web/src/configs/ui.config.ts` (the "No data" text)

## Risks & Assumptions

- **Assumption (my choice):**
  - The switch broadcast hooks into the existing `onAccountsChanged` listener in `ws.route`. It sends the active account's limit each time accounts change. This is cheap, and it covers both the switcher and resume.
  - The limits are not saved to the DB.
- **Assumption:** the meter now shows "No data" even on the default account before its first session. Before, it was hidden.
- **Testing:** Skip-Testing, so there are no tester tasks.

## Open Questions / Blockers

- None.

## Status

- [x] Ready to execute
- [ ] Blocked

## Task List

| # | Status | Task | Responsible Role | Dependencies | Acceptance Criteria | Skills |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | DONE | Shared and server:<br>• nullable `limit` on `usage_limit`<br>• a per-account map in `UsageLimitService` (the event and refresh take `accountId`)<br>• the session.service call sites pass `session.accountId`<br>• the event bus change notice carries `accountId`<br>• `ws.route` sends on an active-account change, on connect (even `null`), and after accounts change | developer | none | The server and shared typecheck pass.<br>A scratch script with two account ids: an event for B leaves A's `current` unchanged, and `current` of an account with no data is `null` | `guides/CLEAN_CODE/KISS.md` |
| 2 | DONE | Web:<br>• the store accepts `null`<br>• the header always shows the meter<br>• the badge shows "No data" (text in `ui.config.ts`) when the limit is empty | developer | task 1 (the shared type) | `pnpm -r typecheck`, lint and format pass | `guides/CLEAN_CODE/ATOMIC_DESIGN.md`, `guides/CLEAN_CODE/KISS.md` |
| 3 | DONE | Review: typecheck, lint, format, build, `graphify update .`, and a check against this plan | Root Agent | tasks 1, 2 | Everything passes, and there are no review issues | — |
| 4 | DONE | **You:** check the S6 acceptance criteria by hand | user | task 3 | Every S6 criterion passes | — |

Task 2 starts after task 1. It is small, so the developer for task 1 could do both, but I'll keep them as separate runs.
