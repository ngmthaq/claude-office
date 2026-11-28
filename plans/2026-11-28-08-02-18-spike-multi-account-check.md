# Title: Plan — S1 Spike: multi-account check

- Classification: feature (spike)
- Description: Small scripts in the session scratchpad test `CLAUDE_CONFIG_DIR` with `claude auth`, the Agent SDK and Keychain, using `~/.claude` and a new `~/.claude-test`. The findings go to one report in `/plans`.

---

## Approach Summary / Goal

- A developer sub-agent writes small scripts in the scratchpad and runs every step that needs no browser. You run the browser login with `! <command>`.
- The account folders are `~/.claude` (kept as is) and `~/.claude-test` (logged in to your other account). Logout is tested only on `~/.claude-test`.
- Goal: answer each unknown for S3, S4 and S5 with facts, then re-check the S3 and S5 estimates.

## Functional Requirements

- Run `claude auth login / status / logout` with `CLAUDE_CONFIG_DIR`, from the shell and from a Node child process. Write down the exit codes, the output, how the browser opens, cancel (kill) and timeout.
- Find where `.claude.json` is written when `CLAUDE_CONFIG_DIR` is set (inside the folder, or still `~/.claude.json`).
- Check that the two logins stay separate in Keychain: list entry names only, then check that both folders still show logged in.
- Run SDK `query()` with `env.CLAUDE_CONFIG_DIR` for each folder and a tiny prompt. Record where the transcript lands and what `accountInfo()` returns (email, organization).
- Find how `listSessions()` and `getSessionMessages()` pick the config folder: an option, `process.env` read at call time, or read once at import. If none of these is safe when two accounts run at once, name a fallback.
- Log out of `~/.claude-test` and check that `~/.claude` stays logged in.

## Non-Functional Requirements

- **Security:** never print, save or send tokens. Keychain checks list names and attributes only and never use `-w` or `-g`. Never read credential files in a config folder. Script output is filtered so that no value that looks like a token is printed.
- **Scope:** no change under `apps/` or `packages/`. Nothing gets committed.

## Files in Scope

- Scratchpad (not committed): `/private/tmp/claude-501/-Users-ngmthaq-Documents-Repositories-claude-office/9be5a24b-699d-4cff-8469-d3a2de2b12ae/scratchpad/spike-s1/` holds the auth, sdk, history and keychain scripts.
- New folder `~/.claude-test`, created by the login.
- New report: `plans/2026-11-28-spike-multi-account-findings.md`
- Update: `plans/2026-11-28-multi-account-overview.md`, to set the S1 status and the re-estimate note.

## Risks & Assumptions

- Assumption: `~/.claude-test` stays on disk after the spike, so you can reuse it while building S3 and S4. The report says how to remove it.
- Assumption: the two `query()` runs cost a few tokens on each account.
- Risk: scripts in the scratchpad can't find the SDK with a normal import, so they import it by absolute path from `apps/server/node_modules`.
- Risk: if the SDK reads `CLAUDE_CONFIG_DIR` from `process.env` only once, S5 needs a fallback that reads the files, and its estimate goes up.
- I write the report myself from the sub-agents' results. It's a doc, not code.

## Open Questions / Blockers

- None.

## Status

- [x] Ready to execute
- [ ] Blocked

## Task List

| #   | Status | Task | Responsible Role | Dependencies | Acceptance Criteria | Skills |
| --- | ------ | ---- | ---------------- | ------------ | ------------------- | ------ |
| 1 | TODO | Write `auth-child.mjs` in the scratchpad. It runs `claude auth login/status/logout` as a child process with `CLAUDE_CONFIG_DIR`, a timeout and a kill. Then run `claude auth status` for `~/.claude` | developer | none | The script exists and prints the exit code and filtered output. The status of `~/.claude` is recorded | `guides/CLEAN_CODE/KISS.md`, `guides/SECURITY_SCANNER/` |
| 2 | TODO | **You:** run the login for `~/.claude-test` with `!`. Run it once and cancel it, to test cancel, then once to the end | user | task 1 | `claude auth status` shows your other account for `~/.claude-test`. The cancel result is recorded |  |
| 3 | TODO | Write and run `sdk-query.mjs`: `query()` with `env.CLAUDE_CONFIG_DIR` for each folder. Record the transcript path, `accountInfo()` and where `.claude.json` lives | developer | task 2 | Each transcript is in its own folder's `projects/`, and each email matches its account |  |
| 4 | TODO | Write and run `history.mjs`, and read the SDK source, to find how `listSessions()` / `getSessionMessages()` pick the config folder | developer | task 3 | The supported way is named, with proof, or a fallback is named |  |
| 5 | TODO | List Keychain entry names only, for both logins. Then log out of `~/.claude-test` and check that `~/.claude` stays logged in | developer | task 3 | Two separate entries, or the way they are told apart, are recorded. `~/.claude` is still logged in after the logout | `guides/SECURITY_SCANNER/` |
| 6 | TODO | Write the findings report and update the overview | Root Agent | tasks 1–5 | The report answers S1.1–S1.3, lists the risks and the S3/S5 re-estimate | — |

Testing workflow is Skip-Testing, and this is a spike, so there are no tester tasks.
