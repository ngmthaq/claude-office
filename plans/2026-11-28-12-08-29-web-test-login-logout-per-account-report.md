# Title: Web Test Report — S3 Log in and log out per account

- Classification: feature
- Description: All 10 S3 test cases pass. Login, cancel, timeout and logout work per account, and the `auth_error` card names the account.
- Target URL: http://localhost:5173
- Environment: local
- Browser Tool: Claude in Chrome
- Plan File: plans/2026-11-28-12-08-29-web-test-login-logout-per-account.md

---

## Result Summary

| Total | Pass | Fail | Blocked | Skipped |
| ----- | ---- | ---- | ------- | ------- |
| 10    | 10   | 0    | 0       | 0       |

## Test Results

| ID | Title | Result | Notes |
| --- | --- | --- | --- |
| TC-01 | The dialog shows each account's state | PASS | Personal: "Logged in as [REDACTED] · [REDACTED]'s Organization" with Log out. Test (added in this run as `Test` / `.claude-test`): "Logged out" with Log in |
| TC-02 | The default account's Log out confirm warns about the terminal | PASS | The confirm says "This also logs out the claude command in your terminal." Cancel left Personal logged in |
| TC-03 | The `auth_error` card names the account | PASS | After `hi` on Test, the card shows "Not logged in: Test" with a Log in button |
| TC-04 | Cancel a login | PASS | "Waiting for login… Open login page", a Cancel button, and Remove disabled. After Cancel: "Logged out" and "Login cancelled". Afterwards, no stray `claude auth login` process was running |
| TC-05 | The login times out | PASS | After 5 minutes: "Logged out" and "Login timed out". 0 login processes were left |
| TC-06 | Log in from the `auth_error` card | PASS | The card's Log in button opened the dialog with Test on "Waiting for login…". After the user logged in: "Logged in as [REDACTED] · …" with Log out |
| TC-07 | The default account stays logged in after the Test login | PASS | Personal still shows "Logged in as …" |
| TC-08 | Log out only the test account | PASS | The confirm has no terminal warning. Test then shows "Logged out" with Log in, and Personal is still logged in |
| TC-09 | The state is right after a reload | PASS | After the reload, Personal is logged in and Test shows "Logged out" |
| TC-10 | No tokens are logged | PASS | 0 of 49 dev log lines match `sk-ant-`, `accessToken` or `refreshToken` |

## Failures

None.

## Blocked / Skipped

- None.
- Limit: in TC-06, the user logged in to Test with the same personal Claude account as Personal, because the enterprise account could not log in on this device. Both rows showed the same email. The run still shows that each folder keeps its own login (Test logged out while Personal stayed logged in), but not two different emails side by side.

## Console and Network Problems

- No console errors after the reload.
- Observation: in TC-03, under the `auth_error` card, the room also shows a result card labelled "success" with an "error" badge ("Not logged in · Please run /login"). The label is confusing, but it is not part of S3.

## Change Requests From the User

- Change the **Rename**, **Log out** and **Remove** buttons in the account rows to icon buttons. During the run, the "Log out" text on the Test row wrapped onto two lines.

## Next Steps

- No FAIL cases.
- To make the icon-button change, run `/party-mode` and give it this report file: plans/2026-11-28-12-08-29-web-test-login-logout-per-account-report.md
- S4, S5 and S6 still need their own `/web-test` runs.
