# Title: Plan — S3 Log in and log out per account

- Classification: feature
- Description: The server runs the SDK's bundled `claude` binary with `auth login/logout/status` for each account's folder, keeps each account's login state, and sends it to the web. The Accounts dialog gets Log in, Cancel and Log out controls, and the `auth_error` card names the account and starts its login.

---

## Approach Summary / Goal

- A new `AccountEnvUtil.build(account)` builds the child env from a copy of `process.env`:
  - For the default account, it **deletes** `CLAUDE_CONFIG_DIR`. This is the S1 rule.
  - For any other account, it sets the variable to `join(HOME_DIR, folder)`.
  - S4 reuses this helper for sessions.
- A `ClaudeCliRepository` finds the SDK's bundled native binary the same way `sdk.mjs` does, and runs it with `spawn`, without a shell.
- A new `AccountAuthService` keeps a status for each account. It runs one login at a time per account, parses the `visit:` URL, and stops a login after 5 minutes or on Cancel. After every login or logout it checks `auth status`, and it stops all children when the server shuts down.
- Goal: you can log in to and out of each account from the app and see its email and organization, without a terminal.

## Functional Requirements

- **Status for each account**: `unknown`, `logged_in`, `logged_out` or `logging_in`.
  - It includes the email, the organization name, the `loginUrl` (while logging in), and a `message` ("Login cancelled", "Login failed", or "Login timed out").
  - The server sends `{type:'account_status', statuses}` to every socket on connect and after every change.
- **When the status is checked:** at server start, when the Accounts dialog opens (`account_list`), after an account is added, after each login or logout ends, and after an `auth_error`.
  - It runs `claude auth status` with a 15 s limit. The server parses stdout JSON only (`loggedIn`, `email`, `orgName`) and uses the exit code: 0 means logged in, 1 means logged out.
  - Anything else gives `unknown`.
- **Log in** (`account_login {accountId}`):
  - If a login is already running for that account, the server rejects it with "A login is already running for this account."
  - Otherwise it spawns `claude auth login` with the account env. The status becomes `logging_in`.
  - The first `visit: <https URL>` line sets `loginUrl`. The CLI opens the browser itself.
  - Exit 0 runs a status check. Any other exit sets `logged_out` with "Login failed".
- **Cancel** (`account_login_cancel {accountId}`) sends SIGTERM, then SIGKILL after 3 s. The status becomes `logged_out` with "Login cancelled". The 5-minute timeout does the same, with "Login timed out".
- **Log out** (`account_logout {accountId}`) runs `claude auth logout`, then a status check. Other accounts are not touched.
- **Remove an account:**
  - Removing an account is blocked while its login is running, with "Cancel the login first."
  - After a remove, the server drops that account's status.
- **`auth_error`** gets `accountId` and `accountName` from the room's `account_id`. That account's status is then checked again.
- **Web, account rows:** each row shows one of these states:
  - "Logged in as `<email>` · `<org>`"
  - "Logged out"
  - "Checking…"
  - "Waiting for login…", with an "Open login page" link and a Cancel button
  - plus the last message, if there is one

  The row also has a **Log in** button (when logged out) or a **Log out** button (when logged in). Log out asks you to confirm. For the default account, the confirm says the `claude` command in your terminal will also be logged out.
- **Web, `auth_error` card:**
  - The card title becomes "Not logged in: `<account name>`".
  - A **Log in** button opens the Accounts dialog and starts the login for that account.
  - The old "npm install / ANTHROPIC_API_KEY" steps are replaced by one short line.
- Every failure sends `account_failed` with a plain message, the same as S2.

## Non-Functional Requirements

- **Security:**
  - The server never reads, logs or sends tokens. The only things it reads from a child are the `visit:` line and the status JSON fields `loggedIn`, `email` and `orgName`.
  - Raw child output is never logged.
  - `spawn` runs without a shell, and its arguments are fixed.
  - The `loginUrl` is accepted only if it starts with `https://`.
- **Reliability:**
  - Each account has at most one login.
  - Every child has a time limit, and all of them are killed in the `onClose` hook.
  - A child that is stuck never blocks the event loop.

## Files in Scope

- **New, shared:**
  - `packages/shared/src/models/account-status.ts`
  - `packages/shared/src/events/account-login.ts`, `account-login-cancel.ts`, `account-logout.ts`, `account-status.ts`
- **Changed, shared:**
  - `models/index.ts`, `events/index.ts`, `events/client-event.ts`, `events/server-event.ts`
  - `events/auth-error.ts`: add optional `accountId` and `accountName`
- **New, server:**
  - `apps/server/src/utils/account-env.util.ts`
  - `apps/server/src/repositories/claude-cli.repository.ts`
  - `apps/server/src/services/account-auth.service.ts`
  - a config constant file or addition, e.g. `apps/server/src/configs/auth.config.ts`
- **Changed, server:**
  - `controllers/account.controller.ts` (login, cancel and logout handlers)
  - `services/account.service.ts` (the remove guard and status hooks)
  - `services/event-bus.service.ts` (`onAccountStatusChanged`)
  - `routes/ws.route.ts`
  - `main.ts` (wiring, the start-up check, `onClose` stopping all children)
  - `services/sdk-event-mapper.service.ts` and/or `services/session.service.ts` (adding the account to `auth_error`)
- **Changed, web:**
  - `hooks/store/useAccountsStore.ts`
  - `services/ws-client.service.ts`
  - `components/molecules/AccountRow.tsx`
  - `components/organisms/AccountsDialog.tsx`
  - `components/atoms/AuthErrorNotice.tsx` (it may move to a molecule if it needs the store)
  - `components/organisms/MessageList.tsx`
  - `hooks/store/useChatStore.ts`

## Risks & Assumptions

- **Assumption:** the binary is found as `@anthropic-ai/claude-agent-sdk-<platform>-<arch>/claude`, resolved from the SDK package. The server build keeps the SDK external, so this resolves at runtime in dev and in prod. If it isn't found, Log in shows "Claude binary not found."
- **Assumption:** until S4, every session runs on the default login, so every `auth_error` names the default account. This is correct today, because all rooms are default rooms.
- **Assumption:** logging out the default account also logs out your normal terminal `claude`. The confirm text warns about this.
- **Risk:** each status check runs a 300 MB binary. That's fine for a few accounts, and the checks run in parallel only when the dialog opens or the server starts.
- **Risk:** the paste-code fallback isn't in scope. If the browser can't open, the link still works only when the redirect reaches the CLI.
- **Testing:** the project uses Skip-Testing, so there are no tester tasks. The manual check needs a real browser login.

## Open Questions / Blockers

- None.

## Status

- [x] Ready to execute
- [ ] Blocked

## Task List

| # | Status | Task | Responsible Role | Dependencies | Acceptance Criteria | Skills |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | DONE | Shared types:<br>• `AccountStatusSchema` {accountId, state, email, orgName, loginUrl, message}<br>• client events `account_login`, `account_login_cancel`, `account_logout`<br>• server event `account_status` {statuses}<br>• optional `accountId` and `accountName` on `auth_error`<br>• the index exports and union entries | developer | none | The shared typecheck passes | `guides/CLEAN_CODE/KISS.md` |
| 2 | DONE | Server:<br>• `AccountEnvUtil`<br>• `ClaudeCliRepository` (bundled binary, spawn, timeout and kill)<br>• `AccountAuthService` (status, login, cancel, logout, refresh, stopAll)<br>• controller handlers, dispatch cases and broadcast<br>• the remove guard<br>• the account on `auth_error`<br>• `main.ts` wiring and `onClose` | developer | task 1 | The server typecheck passes.<br>A throwaway script checks `auth status` for `~/.claude` (logged in, email shown) and for `~/.claude-test` (logged out).<br>The default env has no `CLAUDE_CONFIG_DIR`.<br>A login started and then cancelled ends as `logged_out` with "Login cancelled", and no child is left running.<br>No token-like text is logged | `guides/CLEAN_CODE/SEPARATION_OF_CONCERNS.md`, `guides/SECURITY_SCANNER/ENTRY_POINT.md` |
| 3 | DONE | Web:<br>• statuses in the store, and the `account_status` case<br>• the AccountRow status line, Log in, Cancel and "Open login page" link<br>• Log out with a confirm (extra warning for the default account)<br>• the `auth_error` card with the account name and a Log in button that opens the dialog and starts the login | developer | task 1 | `pnpm -r typecheck`, lint and format pass | `guides/CLEAN_CODE/ATOMIC_DESIGN.md`, `guides/CLEAN_CODE/KISS.md` |
| 4 | DONE | Review: typecheck, lint, format, build, `graphify update .`, and a check against the plan | Root Agent | tasks 2, 3 | Everything passes, and there are no review issues | — |
| 5 | TODO | **You:** check the S3 acceptance criteria by hand, with a real browser login | user | task 4 | Every S3 criterion passes | — |

Tasks 2 and 3 run at the same time after task 1.
