# S1 — Spike findings: multi-account check

- **Story:** [S1 — Spike: multi-account check](./2026-11-28-spike-multi-account-check-story.md)
- **Plan:** [2026-11-28-08-02-18-spike-multi-account-check](./2026-11-28-08-02-18-spike-multi-account-check.md)
- **Date:** 2026-11-28
- **Setup:** macOS, `claude` 2.1.311, Agent SDK 0.3.318. Account A = `~/.claude`. Account B = `~/.claude-test`.
- **Limit:** both folders were logged in to the **same** personal account (the work account can't log in on this device). Folder paths, Keychain names and logout prove the accounts are kept apart. The email check with two different accounts is still to do (see [Still to check](#still-to-check)).

## Short answer

`CLAUDE_CONFIG_DIR` keeps accounts fully apart: login, Keychain entry, `.claude.json`, transcripts, history and logout. There is one important rule. **The default account (`~/.claude`) must run with `CLAUDE_CONFIG_DIR` unset, not set to `~/.claude`.**

## 1. The default account needs the env var unset

| `CLAUDE_CONFIG_DIR` | Config file used | Keychain entry used | Result for A |
| --- | --- | --- | --- |
| unset | `~/.claude.json` | `Claude Code-credentials` | logged in |
| `/Users/<me>/.claude` | `~/.claude/.claude.json` (does not exist) | `Claude Code-credentials-fdcbe5ae` | **logged out** |

From the SDK source (`sdk.mjs`, function `Y3`): when `CLAUDE_CONFIG_DIR` is set, the Keychain service name gets a suffix: `-` plus the first 8 hex characters of the sha256 of the config folder path.

**Impact:**
- **S2:** the `~/.claude` account needs a flag such as `is_default`, or no folder name. It must be stored so the app knows to leave the env var unset. No other account may use the folder name `.claude`.
- **S3, S4:** when the app builds the env for the default account, it must **delete** `CLAUDE_CONFIG_DIR` from a copy of `process.env`. It must not set it. This also covers the case where the server itself was started with `CLAUDE_CONFIG_DIR` set.

## 2. `claude auth` as a child process (S1.1)

| Command | Exit code | Output |
| --- | --- | --- |
| `auth status` | 0 = logged in, 1 = logged out | JSON on stdout by default (`--text` for text). Fields: `loggedIn`, `authMethod`, `apiProvider`, `email`, `orgId`, `orgName`, `subscriptionType`, `projectsDirectory`, `configDirectory` |
| `auth login` | 0 on success | stdout: `Opening browser to sign in…`, then `If the browser didn't open, visit: <url>`, then `Paste code here if prompted >`, then `Login successful.` |
| `auth logout` | 0 | `Successfully logged out from your Anthropic account.` |

- `login` opens the browser by itself. The login finished without pasting a code, in about 12 s.
- The fallback URL redirects to `platform.claude.com/oauth/code/callback`, which shows a code. The CLI waits for that code on stdin (`Paste code here if prompted >`). This is only needed when the browser does not open.
- Login flags: `--claudeai` (default), `--console`, `--email <email>`, `--sso`.
- Timeout or cancel: SIGTERM stops the child cleanly, with exit code 143 and no SIGKILL needed. The account stays logged out.
- stderr can show noise (for example "Claude configuration file not found") even when stdout is valid JSON. **Parse stdout only.**
- A new folder gets `.claude.json` and `backups/` on first login. No credentials file is written; the token goes to Keychain.

**Impact on S3:**
- Spawn `claude auth login` with the account env and a timeout, and kill it on cancel.
- Parse the `visit:` line and show the URL as a "Open login page" link, in case the browser did not open.
- Optional: a "Paste code" box that writes to the child's stdin.
- Read the status with `claude auth status` (JSON on stdout plus the exit code).

## 3. Keychain (S1.1)

| Account | Keychain service name | `acct` |
| --- | --- | --- |
| A (env unset) | `Claude Code-credentials` | OS user |
| B (`~/.claude-test`) | `Claude Code-credentials-71ff3403` | OS user |

- The two entries are separate, so one login never overwrites the other.
- `logout` of B deleted only the `-71ff3403` entry. A stayed logged in.
- After the logout, B's folder, `.claude.json` and transcripts stayed on disk. This matches the S2 rule "removing an account never deletes its folder".
- No Keychain prompt appeared. The spike listed names only and read no password.

## 4. SDK `query()` with `env` (S1.2)

- `query({ options: { env } })` works **per query**. Two queries at the same time in one Node process (A and B) each wrote to their own folder.
- Transcript path: `<configDir>/projects/<encoded cwd>/<sessionId>.jsonl`. `<encoded cwd>` is the cwd with `/` replaced by `-`.
- Each run changed only its own `.claude.json`.
- `accountInfo()` returned `email`, `organization`, `subscriptionType` (`Claude Pro`) and `apiProvider`. **`tokenSource` and `apiKeySource` were not returned**, so the app must not depend on them.
- The SDK uses `env.CLAUDE_CONFIG_DIR` from the options before `process.env` when it starts the CLI.

**Impact on S4:**
- In `SessionService.ensureQuery()`, pass `env` built from the room's account. The plan stays the same, plus the rule in section 1.
- For the S3 account card, use `claude auth status`, not `accountInfo()`. It works without a running session.

## 5. `listSessions()` / `getSessionMessages()` (S1.3)

- They have **no option** for the config folder. Their `dir` is the project cwd.
- They read `process.env.CLAUDE_CONFIG_DIR` **at call time**. The value is memoized against the current env value, so it is not fixed at import. Proof:

| Call | Env | Result |
| --- | --- | --- |
| `listSessions({includeProgrammatic:true})` | unset | 70 sessions (A) |
| same | B | 2 sessions (B only) |
| same | unset | 70 sessions (A) |
| `getSessionMessages(B id, {dir})` | unset / B / unset | 0 / 2 / 0 messages |

- Two calls started back to back with different env values both returned the right sessions. The value is read before the first `await`. The test can't prove it is never read again later, so a close race is still a small risk.

**Choice for S5:**
- **Option 1 (simple):** a small helper sets or deletes `process.env.CLAUDE_CONFIG_DIR`, calls the SDK in the same synchronous step, then restores the old value. History calls come from user clicks, so overlap is rare.
- **Option 2 (safest):** read `<configDir>/projects/<encoded cwd>/<id>.jsonl` directly. The app already does this in `transcript-system-rows.repository.ts`. Paths with `.` or spaces were not tested for the encoding.
- **Recommendation:** use option 1 behind one helper, and run history calls one at a time, so that two calls never overlap.

## Risks

| Risk | Story | How to handle it |
| --- | --- | --- |
| The default account gets `CLAUDE_CONFIG_DIR` set by mistake and shows "logged out" | S2, S3, S4 | One `buildAccountEnv(account)` helper that deletes the key for the default account. Every caller uses it |
| `process.env` switching for history overlaps with another call | S5 | Run history calls one at a time in one helper, or read the files directly |
| The browser does not open (headless or remote) | S3 | Show the `visit:` URL, and optionally a paste-code box |
| Two different real accounts are not tested yet | S3, S4 | See [Still to check](#still-to-check) |
| Linux and Windows store credentials in a different way | all | Out of scope (macOS only) |

## Re-estimate

| Story | Was | Suggested | Why |
| --- | --- | --- | --- |
| S3 | 8 | **5** | Child-process login, status JSON, cancel and Keychain isolation all work as expected. The only extra is showing the URL and an optional paste-code box |
| S5 | 3 | **3** | The env var is read at call time. A small helper is enough |
| S2 | 5 | 5 | Plus the `is_default` rule. No size change |
| S4 | 8 | 8 | No change |

## Still to check

- On a device where both accounts can log in, run `claude auth status` for each folder. Check that each shows its own email and organization. It takes about 2 minutes.

## Clean up

- `~/.claude-test` is logged out, and its Keychain entry is already gone. To remove it, run `rm -rf ~/.claude-test`. You can also keep it for testing S3 and S4.
- The spike scripts are in the session scratchpad and were not committed.
