# Title: Plan — S4 Switch account and run sessions on it

- Classification: feature
- Description: Store one active account in the DB and add a header switcher. The server sends only the active account's rooms and events, and every session and room read uses its room's own account folder.

---

## Approach Summary / Goal

- **Active account:** migration `0007` adds `accounts.is_active`, with a unique partial index, and sets the default account active. `AccountSchema` gets `isActive`, so the existing `accounts` event already carries the active account. No new server event is needed.
- **Each room has its own account:**
  - The in-memory `Session` gets `accountId`.
  - New sessions take the active account.
  - Resume from History takes the default account and switches to it.
  - Rooms restored from the DB take their row's account.
  - `ensureQuery` passes `env: AccountEnvUtil.build(account)`.
- **Room reads:** a small helper sets or deletes `process.env.CLAUDE_CONFIG_DIR` for one SDK read, then puts the old value back. It runs only one read at a time, as S1 found was safe. Account folder paths replace the hardcoded `~/.claude` paths.
- **Filtering:** `ws.route` sends the `sessions` and `archived` lists, room events, and `session_state` only for the active account. Sessions on other accounts keep running on the server. When you switch back and open the room, the server reloads its messages.
- **Goal:** company and personal work stay apart, a switch takes one click, and a session never runs with the wrong account's folder.

## Functional Requirements

- **Switch:**
  - The new client event `account_switch {accountId}` sets the active account in one transaction.
  - The server then sends `accounts`, and the filtered `sessions` and `archived` lists, to every socket.
  - An unknown id gets `account_failed`.
  - The active account survives a restart.
- **New session:** it runs with the active account's env, and its room row saves that `account_id`.
- **Resume a room:** a restored, unarchived or reopened room always runs on its row's account, even when that account is not active.
- **Resume from History (until S5):**
  - The room belongs to the default account.
  - If another account is active, the server switches to the default account first, so you see the room.
- **Filtering:** these go only to the active account, and nothing about another account's rooms reaches the web:
  - the `sessions` and `archived` lists
  - all room events (`assistant_text`, `auth_error`, and the rest)
  - `session_state`
- **Background sessions:**
  - A running session on account A keeps running after you switch to B.
  - When you switch back to A and open the room, its full history appears, including messages that arrived while you were on B.
- **Room reads use the room's account folder:**
  - `loadRoomEvents` (`getSessionMessages`)
  - the transcript system rows (`<account folder>/projects`)
  - `getSubagentMessages`
  - `refreshTitle` (`getSessionInfo`)
- **Default-account reads:** the History list (`listSessions`) and `doResume`'s `getSessionInfo` use the default account explicitly, through the same helper.
- **Slash commands:** the disk fallback scans `<account folder>/commands` and `/skills` instead of `~/.claude`. The project's own `.claude` folder is still scanned. The MCP panel follows the room's live query, so it needs no change.
- **Remove account:** you can't remove the active account. The message is "Switch to another account first."
- **Web switcher:**
  - A header dropdown shows the active account's name.
  - Each item shows the name and the email, or "Logged out", and the active one has a check mark.
  - The last item, "Manage accounts…", opens the Accounts dialog. It replaces the current `people` button.
  - Esc closes the dropdown without reaching the app, the same as `RoomActionsMenu`.
- **Web, on a switch:**
  - The room list and the office update with no reload.
  - The selected room is cleared.
  - The per-room panels close: MCP, session info, code viewer and subagent details.
  - The New session dialog shows "Account: `<name>`".

## Non-Functional Requirements

- **Correctness:**
  - Every `query()` and every room read builds its env or config path only from the room's account. Nothing reads the active account at the moment of the read.
  - The env helper always puts the old value back, even when the SDK call throws.
- **Security:** no tokens are read or logged. Paths are built only as `join(HOME_DIR, account.folder)`. Logs name only the accountId.
- **Performance:** a switch is one DB write plus one list broadcast, with no page reload.
- **Conventions:** the existing layers, zod row DTOs, prepared statements in the constructor, and no explanatory comments.

## Files in Scope

- **Shared:**
  - `packages/shared/src/models/account.ts` (`isActive`)
  - new `events/account-switch.ts`
  - `events/index.ts`, `events/client-event.ts`
- **Server, new:**
  - `migrations/0007_active_account.sql`
  - `utils/account-sdk-read.util.ts` (the env helper that runs one read at a time)
- **Server, changed:**
  - `dtos/account-row.dto.ts`
  - `repositories/account.repository.ts` (getActive, setActive)
  - `services/account.service.ts` (switch, remove guard)
  - `controllers/account.controller.ts`
  - `routes/ws.route.ts` (dispatch and filtering)
  - `repositories/session-store.repository.ts` (`accountId` on Session)
  - `services/session.service.ts` (start, doResume, restore, ensureQuery env, refreshTitle)
  - `repositories/history.repository.ts`
  - `repositories/transcript-system-rows.repository.ts`
  - `repositories/subagent-transcript.repository.ts`
  - `repositories/command.repository.ts`
  - `services/catalog.service.ts`
  - `main.ts`, plus whichever services call these repositories
- **Web:**
  - new `components/molecules/AccountSwitcher.tsx`
  - `components/organisms/HeaderActions.tsx`
  - `hooks/store/useAccountsStore.ts`
  - `services/ws-client.service.ts`
  - the New session dialog component
  - the close or reset actions in the MCP, session info, code viewer and subagent details stores, as needed
  - `hooks/feature/useEscapeClose.ts`, if needed

## Risks & Assumptions

- **Assumption (my choice):**
  - The switcher replaces the `people` button, and "Manage accounts…" moves into it.
  - Filtering happens on the server, not the web.
  - Switching back reloads history through `session_open`. Live room events are not kept in a buffer.
- **Assumption:** until S5, the History dialog still lists only `~/.claude` sessions, whatever account is active.
- **Assumption:** until S6, the usage meter stays one global value. It may show another account's last value after a switch.
- **Risk:**
  - The env helper relies on S1's finding: the SDK reads `CLAUDE_CONFIG_DIR` before its first `await`.
  - To be safe, the helper also waits for each read to finish before it starts the next one. This makes room history loads run one at a time, which is slightly slower when many rooms load at once.
- **Risk:** `session.service.ts` is touched by tasks 2 and 3, so those tasks run in order, not at the same time.
- **Testing:** the project uses Skip-Testing, so there are no tester tasks. The real check needs two accounts (task 6).

## Open Questions / Blockers

- None.

## Status

- [x] Ready to execute
- [ ] Blocked

## Task List

| # | Status | Task | Responsible Role | Dependencies | Acceptance Criteria | Skills |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | DONE | Shared:<br>• `isActive` on `AccountSchema`<br>• client event `account_switch {accountId}`<br>• the index export and the union entry | developer | none | The shared typecheck passes | `guides/CLEAN_CODE/KISS.md` |
| 2 | DONE | Server, switch and run:<br>• migration `0007` (`is_active`, unique partial index, default set active)<br>• the repository's getActive and setActive in a transaction<br>• `AccountService.switch` and the remove guard<br>• the controller and the dispatch case<br>• `Session.accountId`, set in start, doResume (default + auto-switch) and restore<br>• `ensureQuery` env from `AccountEnvUtil`<br>• filtering in `ws.route` for `sessions`, `archived`, room events and `session_state`<br>• after a switch, broadcast `accounts` and `sessions` | developer | task 1 | The server typecheck passes.<br>The migration runs on a scratchpad copy of the DB: the room count is unchanged and exactly one account is active (`default`).<br>A scratch run starts a session on a `.claude-test` account and gets an `auth_error` that names that account, while the default stays logged in. This proves the env is set.<br>After a switch, `sessions` holds only that account's rooms | `guides/CLEAN_CODE/SEPARATION_OF_CONCERNS.md`, `guides/SECURITY_SCANNER/ENTRY_POINT.md` |
| 3 | DONE | Server, account folders for reads:<br>• the `account-sdk-read.util.ts` helper (set or delete env, call, restore in `finally`, one read at a time)<br>• use it in `loadRoomEvents`, `getSubagentMessages`, `refreshTitle`, `listSessions` and doResume's `getSessionInfo`<br>• the transcript system rows and the command disk scan use the account folder<br>• `CatalogService` passes the room's account | developer | task 2 | The server typecheck passes.<br>A scratch script: `getSessionMessages` of a `~/.claude-test` session through the helper returns its messages, and through the default account returns 0.<br>`process.env.CLAUDE_CONFIG_DIR` is the same after the call as before.<br>The command scan for a `.claude-test` room does not list `~/.claude/commands` items | `guides/CLEAN_CODE/SEPARATION_OF_CONCERNS.md`, `guides/CLEAN_CODE/KISS.md` |
| 4 | DONE | Web:<br>• the `AccountSwitcher` dropdown (name, email or "Logged out", check mark, "Manage accounts…")<br>• it replaces the `people` button<br>• it sends `account_switch`<br>• when the active id changes, clear the selection and close the per-room panels<br>• the New session dialog shows "Account: `<name>`"<br>• Esc is handled the same as `RoomActionsMenu` | developer | task 1 | `pnpm -r typecheck`, lint and format pass | `guides/CLEAN_CODE/ATOMIC_DESIGN.md`, `guides/CLEAN_CODE/KISS.md` |
| 5 | DONE | Review: typecheck, lint, format, build, `graphify update .`, and a check against this plan | Root Agent | tasks 3, 4 | Everything passes, and there are no review issues | — |
| 6 | DONE | **You:** check the S4 acceptance criteria by hand with two accounts | user | task 5 | Every S4 criterion passes | — |

Task 4 runs at the same time as tasks 2 and 3, after task 1.
