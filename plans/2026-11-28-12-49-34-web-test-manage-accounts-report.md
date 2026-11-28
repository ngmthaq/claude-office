# Title: Web Test Report — S2 Manage accounts

- Classification: feature
- Description: All 12 S2 test cases pass. Add, input checks, rename and remove (with its blocks) work as the story asks.
- Target URL: http://localhost:5173
- Environment: local
- Browser Tool: Claude in Chrome
- Plan File: plans/2026-11-28-12-49-34-web-test-manage-accounts.md

---

## Result Summary

| Total | Pass | Fail | Blocked | Skipped |
| ----- | ---- | ---- | ------- | ------- |
| 12    | 12   | 0    | 0       | 0       |

## Test Results

| ID | Title | Result | Notes |
| --- | --- | --- | --- |
| TC-01 | Add an account with a new folder | PASS | A "QA" row shows `~/.claude-qa` and "Logged out", the form cleared, and `~/.claude-qa` was created |
| TC-02 | A folder without a leading dot is rejected | PASS | "Folder name must start with "." and use only letters, digits, ".", "-" or "_".", and there are still 3 rows |
| TC-03 | A folder with `/` is rejected | PASS | The same error, still 3 rows, and no `~/.claude-qa/x` |
| TC-04 | A folder with `..` is rejected | PASS | The same error, still 3 rows, and no `~/.claude..qa` |
| TC-05 | A name already in use is rejected | PASS | "Another account already uses this name.", still 3 rows, and no `~/.claude-qa3` |
| TC-06 | A folder already in use is rejected | PASS | "Another account already uses this folder.", and there are still 3 rows |
| TC-07 | The default folder is rejected | PASS | "This folder is for the default account.", and there are still 3 rows |
| TC-08 | A rename shows everywhere and keeps the folder | PASS | The row and the switcher item show "QA Renamed", and the folder is still `~/.claude-qa` |
| TC-09 | A rename to a used name is rejected | PASS | "Another account already uses this name.", and the name stays "QA Renamed" |
| TC-10 | Remove a non-active account and keep its folder | PASS | After confirming (with the user's OK), the row and the switcher item are gone, and `~/.claude-qa` still exists |
| TC-11 | The default account can't be removed | PASS | Personal has only Rename and Log out, with no Remove |
| TC-12 | An account with rooms can't be removed | PASS | After confirming (with the user's OK), the dialog shows "Close or remove its rooms first.", and Test is still listed |

## Covered Earlier Today

- First start adds `~/.claude` and asks for a name, and existing rooms belong to it. This was seen in the S3 run setup (named "Personal", and the 10 existing rooms are listed under it).
- Adding an existing folder reuses it. `~/.claude-test` was added in the S3 run setup with no error. Whether its files stayed unchanged was not checked, because the agent doesn't read inside `~/.claude*` folders.

## Failures

None.

## Blocked / Skipped

- None.

## Console and Network Problems

- No console errors.
- Observation: TC-02 to TC-07 reuse one alert. TC-02, TC-03 and TC-04 have the same text, so each was also checked by the row count and the folder check, not only by the alert.

## Next Steps

- No FAIL cases.
- Optional cleanup: `~/.claude-qa` is an empty test folder that was left on purpose. You can delete it by hand.
