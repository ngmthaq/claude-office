# S1 — Spike: multi-account check

- **Epic:** [Multiple Claude Accounts overview](./2026-11-28-multi-account-overview.md)
- **Story Points:** 3
- **Depends On:** —

## User Story

As the developer, I want to check that the app can log in, run sessions, and read history for any Claude config folder so that I can build the account stories without surprises.

## Goal

**Problem:** The account stories depend on `CLAUDE_CONFIG_DIR` (the env var that tells Claude Code which config folder to use). We have not tested it with `claude auth login`, the Agent SDK, or macOS Keychain. If one part does not work, S3, S4, and S5 change.

**Solution:** A short, time-boxed test with two real accounts. It answers each unknown and writes the findings to `/plans`.

**Impact:** S3–S5 start with known facts. The estimates for S3 and S5 can be checked.

## Requirements

### Functional Requirements

- Run `claude auth login`, `claude auth status`, and `claude auth logout` as a child process with `CLAUDE_CONFIG_DIR` set. Write down how the browser opens, the exit codes, the output, cancel, and timeout.
- Check that two logged-in folders do not overwrite each other in macOS Keychain.
- Run SDK `query()` with `env.CLAUDE_CONFIG_DIR`. Check where the transcript is saved, and what `accountInfo()` returns.
- Check how `listSessions()` and `getSessionMessages()` can read a non-default config folder: an option, the env var, or a fallback that reads the files.

### Non-Functional Requirements

- **Security:** never print or save tokens or credentials during the spike.
- **Scope:** no production code. Test scripts stay outside `apps/` and are not committed.

## Acceptance Criteria

- [ ] Given a new folder `~/.claude-test`, when the spike runs `claude auth login` with `CLAUDE_CONFIG_DIR` set to it, then the login works and `claude auth status` shows the new account.
- [ ] Given two folders, each logged in to a different account, when both logins exist, then neither login overwrites the other in macOS Keychain.
- [ ] Given SDK `query()` with `env.CLAUDE_CONFIG_DIR`, when a session runs, then its transcript goes to that folder's `projects/`, and `accountInfo()` returns that account's email.
- [ ] Given `listSessions()` and `getSessionMessages()`, when the spike checks them, then it writes down how to point them at a chosen config folder.
- [ ] The findings are written to a doc in `/plans`.

## Tasks

| #    | Task                                                                                                                                 | Done when                                           | Depends On  |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------- | ----------- |
| S1.1 | [BE] Try `claude auth login / status / logout` as a child process with `CLAUDE_CONFIG_DIR`. Check the browser, exit codes, cancel, and timeout | The steps and results are written down              | —           |
| S1.2 | [BE] Try SDK `query()` with `env.CLAUDE_CONFIG_DIR` and `accountInfo()` on two accounts                                              | The transcript folder and email match each account  | —           |
| S1.3 | [BE] Check whether `listSessions()` / `getSessionMessages()` can read a non-default config folder                                    | The supported way is found, or a fallback is named  | —           |
| S1.4 | [Docs] Write the spike report in `/plans`                                                                                            | The report answers S1.1–S1.3 and lists the risks    | S1.1–S1.3   |

## Estimate

- **Points:** 3
- **Reason:** Low effort, medium complexity, high uncertainty. Short research with no production code. It removes the unknowns of S3–S5.

## Out of Scope

- Any production code or UI.
- Linux and Windows checks. macOS only for now.
