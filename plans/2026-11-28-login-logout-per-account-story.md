# S3 — Log in and log out per account

- **Epic:** [Multiple Claude Accounts overview](./2026-11-28-multi-account-overview.md)
- **Story Points:** 5
- **Depends On:** S1 ([doc](./2026-11-28-spike-multi-account-check-story.md)), S2 ([doc](./2026-11-28-manage-accounts-story.md))

## User Story

As a user, I want to log in to and log out of each account from the app, and see its email and organization, so that I do not need the terminal.

## Goal

**Problem:** To log in to a second account today, the user must open a terminal and run `claude` with the right `CLAUDE_CONFIG_DIR`. It is easy to forget which folder holds which account.

**Solution:** The server runs `claude auth login`, `claude auth logout`, and `claude auth status` with the account's config folder. The Accounts dialog has "Log in" and "Log out" buttons, and shows each account's email and organization.

**Impact:** The user logs in and out of every account from the app. The `auth_error` card says which account needs a login.

## Requirements

### Functional Requirements

- "Log in" starts `claude auth login` for one account. The browser opens the Claude login page. The app shows "Waiting for login…".
- When the login ends, the app checks `claude auth status` and shows the email and organization.
- If the user cancels or the login passes the time limit, the app stops the child process and shows "Login cancelled".
- "Log out" runs `claude auth logout` for one account. Other accounts stay logged in.
- An `account_status` event sends each account's state (logged in or out, email, organization) to the web.
- The `auth_error` card names the account and has a "Log in" link.

### Non-Functional Requirements

- **Security:** the app never reads, logs, or sends tokens or credentials. It only passes `CLAUDE_CONFIG_DIR`.
- **Security:** only one login runs for each account at a time.
- **Reliability:** a stuck login never blocks the server. The child process always ends.

## Acceptance Criteria

- [ ] Given a logged-out account, when I click "Log in", then the browser opens the Claude login page, and the app shows "Waiting for login…".
- [ ] Given the login finishes, when the app checks the status, then the account shows as logged in, with its email and organization.
- [ ] Given I close the browser or wait past the time limit, when the login does not finish, then the app shows "Login cancelled" and the account stays logged out.
- [ ] Given a logged-in account, when I click "Log out", then the account shows as logged out, and the other accounts stay logged in.
- [ ] Given a session gets `auth_error`, when the error shows, then the message names the account and offers "Log in".
- [ ] The app never reads, logs, or sends tokens.

## Tasks

| #    | Task                                                                                                                                         | Done when                                                 | Depends On |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ---------- |
| S3.1 | [BE] Add an auth service that runs `claude auth login / logout / status` with the account's `CLAUDE_CONFIG_DIR`. Handle cancel and timeout. Use the S1 findings | Each command works for one account and does not touch the others | S1.4, S2.2 |
| S3.2 | [BE] Add auth endpoints and an `account_status` event (logged in or out, email, organization)                                                | The web gets the status after login and logout            | S3.1       |
| S3.3 | [FE] Add "Log in" / "Log out" buttons, a waiting state, and the email and organization to the Accounts dialog                                | The buttons show the right state at each step             | S3.2, S2.4 |
| S3.4 | [FE] Change the `auth_error` card to name the account and link to "Log in"                                                                   | The card shows the account name and opens the login       | S3.3       |
| S3.5 | [QA] Check the S3 acceptance criteria by hand with two real accounts                                                                         | Every criterion is checked and passes                     | S3.4       |

## Estimate

- **Points:** 5
- **Reason:** Medium effort, medium complexity, low uncertainty. The S1 spike showed that the child-process login, status JSON, cancel, and Keychain separation work as expected. See [spike findings](./2026-11-28-spike-multi-account-findings.md). Was 8 before S1.

## Out of Scope

- API-key, Bedrock, and Vertex logins.
- Typing a password or email into the app.
- Switching the active account (S4).
