# Title: Web Test Report — S4 Switch account and run sessions on it

- Classification: feature
- Description: All 14 S4 test cases pass. The switcher, room filtering, per-account sessions, background sessions, commands, MCP, the remove guard and restart all work.
- Target URL: http://localhost:5173
- Environment: local
- Browser Tool: Claude in Chrome
- Plan File: plans/2026-11-28-12-23-30-web-test-switch-account-run-sessions.md

---

## Result Summary

| Total | Pass | Fail | Blocked | Skipped |
| ----- | ---- | ---- | ------- | ------- |
| 14    | 14   | 0    | 0       | 0       |

## Test Results

| ID | Title | Result | Notes |
| --- | --- | --- | --- |
| TC-01 | The switcher lists the accounts | PASS | Personal with its email and a check mark, Test with "Logged out", and "Manage accounts…" |
| TC-02 | Esc closes only the switcher | PASS | The dropdown closed, and the "Smoke test ok" room and its chat stayed open |
| TC-03 | Switching to Test shows only Test rooms | PASS | A JS marker set before the switch was still there after it, so the page did not reload. The header shows "Test", only "hi" is listed, and no room is selected |
| TC-04 | Switching back shows only Personal rooms | PASS | All 10 Personal rooms are back, and "hi" isn't listed |
| TC-05 | The New session dialog names the active account | PASS | "Account: Test", and "Account: Personal" after switching |
| TC-06 | A new session on Test runs with Test's folder | PASS | The new "hi" room is under Test, and the chat shows "Not logged in: Test" |
| TC-07 | A new session on Personal runs with Personal's login | PASS | Claude replied "ok" in the new room "Ok reply". That room wasn't listed while Test was active |
| TC-08 | A session keeps running after a switch | PASS | I sent the count prompt and switched to Test right away. After 20 s I switched back, and the room showed 1–150 in full |
| TC-09 | A switch clears the selection and closes the room panels | PASS | The Session info panel was open on "Ok reply". After the switch to Test, no panel is open and no room is selected |
| TC-10 | The slash-command list follows the room's account | PASS | Personal's list has `/ccs-*`, `/engineering:*`, `/cowork-plugin-management:*`, the claude.ai MCP prompts, `/docs` and `/docx`. Test's list has none of them. Shared project and built-in items show in both |
| TC-11 | The MCP panel follows the room's account | PASS | Personal: claude-in-chrome and the claude.ai servers (Docs, Figma, Gmail, Calendar, Drive, Notion, …). Test: "This session has no MCP servers." Caveat: Test is logged out, so the claude.ai servers couldn't load on it in any case |
| TC-12 | The active account can't be removed | PASS | After confirming (with the user's OK), the dialog shows "Switch to another account first.", and Test is still listed |
| TC-13 | The active account survives a restart | PASS | After stopping and restarting `pnpm dev` and reloading the page, the header shows "Test", and only the two "hi" rooms are listed |
| TC-14 | A restored room runs on its own account | PASS | `hi` in the restored "hi" room gives "Not logged in: Test". After the run, the active account is back on Personal |

## Failures

None.

## Blocked / Skipped

- None.
- Limit (AC3): the case "resume a room of account A while B is active" can't be reached in the UI, because only the active account's rooms are listed. TC-14 covers the restored-room part. The other part was checked by the server script during the build.

## Console and Network Problems

- No console errors. There are 0 error-level lines and 0 token-like lines in both server logs.
- Observation: a Personal room's command list showed 50 items, so the list may be capped at 50. It is not part of S4.
- Observation: in TC-11, pressing Esc to close the slash list also closed the open room. It is not part of S4.
- Observation: after the restart, the old auth error in the "hi" history shows as plain text ("Not logged in · Please run /login") instead of the card. Only the new error shows the card. The "success" card with an "error" badge (seen in S3) shows up again. Neither is part of S4.

## Next Steps

- No FAIL cases.
- The observations above are optional fixes. To fix any of them, run `/party-mode` with this report file: plans/2026-11-28-12-23-30-web-test-switch-account-run-sessions-report.md
- S5 and S6 still need their own `/web-test` runs.
