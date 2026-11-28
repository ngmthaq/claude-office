# Title: Web Test Report — S5 History per account and S6 Usage limit per account

- Classification: feature
- Description: All 9 test cases pass. History and the usage meter both follow the active account only.
- Target URL: http://localhost:5173
- Environment: local
- Browser Tool: Claude in Chrome
- Plan File: plans/2026-11-28-12-33-19-web-test-history-usage-per-account.md

---

## Result Summary

| Total | Pass | Fail | Blocked | Skipped |
| ----- | ---- | ---- | ------- | ------- |
| 9     | 9    | 0    | 0       | 0       |

## Test Results

| ID | Title | Result | Notes |
| --- | --- | --- | --- |
| TC-01 | History on Personal lists Personal sessions | PASS | 71 sessions in 14 folders (claude-office, spike-s1, voice-clone, …). Open rooms show "Open", and the others show "Resume" |
| TC-02 | History reloads after a switch | PASS | Tab A's History stayed open. After the switch to Test in tab B, it showed 5 Test sessions, with no reopen |
| TC-03 | Test's History has no Personal sessions | PASS | Test's list holds 3 "hi" sessions, "Single word OK reply" and "Single word reply" (folders claude-office, server, spike-s1). None of them is in the Personal list |
| TC-04 | Resume on Test opens a Test room with old messages | PASS | The "hi" entry in the server folder opened as a third room under Test, with its old "hi" and "Not logged in · Please run /login". The header still shows "Test" |
| TC-05 | Resume on Personal opens a Personal room | PASS | "Application authentication methods" opened as a Personal room with its old messages. The header still shows "Personal" |
| TC-06 | The meter shows "No data" for Test | PASS | The hourglass and "No data" |
| TC-07 | A background account's rate-limit event doesn't change the meter | PASS | I sent the 1–300 prompt on Personal, then switched to Test. 40 samples over 20 s were all "No data". The reply finished up to 300 |
| TC-08 | Switching to Personal shows Personal's limit | PASS | "resets in 4h 24m · 19% used" |
| TC-09 | Switching back doesn't carry Personal's value to Test | PASS | Test shows "No data". Back on Personal it shows "resets in 4h 24m · 19% used" again |

## Failures

None.

## Blocked / Skipped

- None.
- Limit (S6 AC1): Test is logged out, so it never has its own usage. "Two accounts with different usage" was checked only as Personal-with-data vs Test-with-"No data".
- Limit (TC-07): I can't tell whether the first rate-limit event came in before or after the switch. At least the end-of-reply event came in while Test was active, and the meter never changed.

## Console and Network Problems

- None. There were no console errors, and 0 token-like or error-level lines in the server log.

## Next Steps

- No FAIL cases.
- S5 and S6 can be marked ✅ Done.
