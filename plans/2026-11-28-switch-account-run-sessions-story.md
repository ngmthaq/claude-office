# S4 — Switch account and run sessions on it

- **Epic:** [Multiple Claude Accounts overview](./2026-11-28-multi-account-overview.md)
- **Story Points:** 8
- **Depends On:** S1 ([doc](./2026-11-28-spike-multi-account-check-story.md)), S2 ([doc](./2026-11-28-manage-accounts-story.md))

## User Story

As a user, I want to switch the active account and start or resume sessions on it so that my work runs on the right account.

## Goal

**Problem:** Every session runs on the default login. Company work and personal work mix in one office. The user can run company work on the personal account by mistake.

**Solution:** A switcher in the header picks the active account. The office shows only that account's rooms. New sessions start with that account's `CLAUDE_CONFIG_DIR`. A room always runs on its own account, even after a switch.

**Impact:** Company and personal work stay apart. Switching takes one click.

## Requirements

### Functional Requirements

- The header has an account switcher. It lists all accounts and marks the active one.
- The server stores the active account. It survives a restart.
- The room list and room events show only the active account's rooms.
- A new session uses the active account's config folder, and its room saves that `account_id`.
- A room always runs with its own account's config folder.
- Sessions on other accounts keep running after a switch. Their new messages show when the user switches back.
- The slash-command list and MCP panel use the active account's folder.

### Non-Functional Requirements

- **Correctness:** a session never runs with the wrong account's config folder.
- **Performance:** a switch updates the office with no page reload.

## Acceptance Criteria

- [ ] Given two accounts, when I pick one in the header switcher, then the office shows only that account's rooms.
- [ ] Given the active account, when I start a new session, then the session runs with that account's config folder, and its room belongs to that account.
- [ ] Given a room of account A, when I resume it, then it always runs on account A, even if account A is no longer active.
- [ ] Given a running session on account A, when I switch to account B, then the session keeps running. When I switch back, I see it and its new messages.
- [ ] Given the active account, when I open the slash-command list or the MCP panel, then it shows that account's commands and MCP servers.
- [ ] Given I restart the app, when it opens, then the last active account is still active.

## Tasks

| #    | Task                                                                                                                                                                | Done when                                                       | Depends On |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ---------- |
| S4.1 | [BE] Store the active account, with get and set endpoints. Send an `active_account_changed` event                                                                    | The setting survives a server restart                           | S2.2       |
| S4.2 | [BE] Pass `env.CLAUDE_CONFIG_DIR` from the room's account in `SessionService.ensureQuery()` (`apps/server/src/services/session.service.ts`). Save `account_id` on new rooms | The transcript of a new session lands in that account's folder | S1.4, S4.1 |
| S4.3 | [BE] Filter the room list and room events by the active account in `apps/server/src/services/room.service.ts` and `apps/server/src/routes/ws.route.ts`            | Only the active account's rooms are sent                        | S4.1       |
| S4.4 | [BE] Use the account's folder instead of `~/.claude` in `apps/server/src/repositories/command.repository.ts` and `transcript-system-rows.repository.ts`             | Each account gets its own commands and system rows              | S4.2       |
| S4.5 | [FE] Add an account switcher to `apps/web/src/components/organisms/HeaderActions.tsx`. Reload the sessions, MCP, and command stores on switch                      | Switching updates the office with no page reload                | S4.3, S2.3 |
| S4.6 | [QA] Check the S4 acceptance criteria by hand with two accounts                                                                                                     | Every criterion is checked and passes                           | S4.5       |

## Estimate

- **Points:** 8
- **Reason:** High effort, high complexity, medium uncertainty. It touches the core of `SessionService`, room filtering, WebSocket events, two repositories, and the header. Background sessions must stay correct.

## Out of Scope

- The History dialog per account (S5).
- The usage meter per account (S6).
- Viewing two accounts at the same time.
- Moving a session from one account to another.
