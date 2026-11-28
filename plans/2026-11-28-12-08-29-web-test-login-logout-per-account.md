# Title: Web Test Plan — S3 Log in and log out per account

- Classification: feature
- Description: Checks that the Accounts dialog shows each account's login state, and can log in, cancel, time out and log out on one account without touching the other. Also checks that the `auth_error` card names the account.
- Target URL: http://localhost:5173
- Environment: local
- Browser Tool: Claude in Chrome
- Screen Sizes: desktop only (current Chrome window)

---

## Goal

- Prove every S3 acceptance criterion with the default account (`~/.claude`) and the test account (`~/.claude-test`).
- Show that login, cancel, timeout and logout change only the test account, and that the default account stays logged in the whole time.

## Scope

- In scope:
  - the Accounts dialog status lines and the Log in, Cancel and Log out buttons
  - the "Open login page" link
  - the 5-minute timeout
  - the `auth_error` card and its Log in button
  - a check that no tokens show up in the server log
- Out of scope:
  - S4–S6 behaviour (I only use the switcher to reach the test account)
  - logging out the default account
  - starting two logins at once (the button is hidden while a login runs, so the UI can't do it)
  - mobile sizes

## Preconditions

- I start `pnpm dev` in the background and keep its output in a scratchpad log file.
- The default account is logged in.
- `~/.claude-test` is in the Accounts dialog as "Test". If it isn't there, I add it with name `Test` and folder `.claude-test`.
- At the start, the test account is logged out.
- You can finish a real Claude login in the browser for the test account when I ask (TC-06).

## Risks & Assumptions

- Each Log in makes the CLI open a Claude login tab by itself. In TC-04 and TC-05, **do not** finish that login. Only finish it in TC-06.
- TC-03 creates one room on the test account. No tokens are used, because that account is logged out. I won't delete the room.
- TC-02 opens the default account's Log out confirm and then clicks **Cancel**. I never confirm a logout of the default account.
- TC-08 logs out the test account. You allowed this, and it touches only `~/.claude-test`.
- TC-10 only counts token-like matches in the log. It never prints them.
- At the end, I switch the active account back to the default account.

## Open Questions / Blockers

- None.

## Status

- [x] Ready to run
- [ ] Blocked

## Test Cases

| ID | Status | Title | Priority | Preconditions | Steps | Test Data | Expected Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TC-01 | PASS | The dialog shows each account's state | high | App open | 1. Open the account switcher in the header. 2. Click **Manage accounts…**. 3. Wait for the "Checking…" lines to finish | none | The default row shows "Logged in as `<email>`" (plus " · `<org>`" if there is one) and a **Log out** button. The Test row shows "Logged out" and a **Log in** button |
| TC-02 | PASS | The default account's Log out confirm warns about the terminal | medium | TC-01 | 1. Click **Log out** on the default row. 2. Read the confirm. 3. Click **Cancel** | none | The confirm says "This also logs out the claude command in your terminal." After Cancel, the default row still shows "Logged in as …" |
| TC-03 | PASS | The `auth_error` card names the account | high | Test is logged out | 1. Close the dialog. 2. Pick **Test** in the switcher. 3. Start a new session in this repo. 4. Send `hi` | prompt `hi` | A card shows "Not logged in: Test" with a **Log in** button |
| TC-04 | PASS | Cancel a login | high | Test is logged out | 1. Open **Manage accounts…**. 2. Click **Log in** on Test. 3. Check the row. 4. Click **Cancel** on Test | none | Step 3: "Waiting for login…", an **Open login page** link, a **Cancel** button, and **Remove** is disabled. Step 4: "Logged out" and "Login cancelled". The default row is unchanged |
| TC-05 | PASS | The login times out | medium | TC-04 | 1. Click **Log in** on Test. 2. Wait 5 minutes without finishing the login. 3. Check the row | none | The row shows "Logged out" and "Login timed out" |
| TC-06 | PASS | Log in from the `auth_error` card | high | TC-03 room, Test logged out | 1. Close the dialog, then open the Test room. 2. Click **Log in** on the card. 3. **You** finish the login on the Claude page. 4. Check the Test row | your second Claude account | Step 2: the Accounts dialog opens, and the Test row shows "Waiting for login…". Step 4: the Test row shows "Logged in as `<test email>`" (plus the org if there is one) and a **Log out** button |
| TC-07 | PASS | The default account stays logged in after the Test login | high | TC-06 | 1. Look at the default row | none | It still shows "Logged in as `<default email>`" |
| TC-08 | PASS | Log out only the test account | high | TC-06 | 1. Click **Log out** on Test. 2. Read the confirm. 3. ⚠️ Click **Log out** | none | The confirm has no terminal warning. Test then shows "Logged out" with **Log in**. The default row still shows "Logged in as …" |
| TC-09 | PASS | The state is right after a reload | low | TC-08 | 1. Reload the page. 2. Open **Manage accounts…** | none | After "Checking…", the default row shows logged in and Test shows "Logged out" |
| TC-10 | PASS | No tokens are logged | high | All cases above done | 1. Count the lines in the server log that match `sk-ant-`, `accessToken` or `refreshToken` | the dev log file | The count is 0 |
