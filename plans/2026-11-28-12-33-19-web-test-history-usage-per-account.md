# Title: Web Test Plan — S5 History per account and S6 Usage limit per account

- Classification: feature
- Description: Checks that History lists and resumes only the active account's sessions and reloads after a switch, and that the usage meter shows only the active account's limit.
- Target URL: http://localhost:5173
- Environment: local
- Browser Tool: Claude in Chrome
- Screen Sizes: desktop only

---

## Goal

- Prove the S5 criteria: History is per account, resume uses the active account, and the list reloads on a switch.
- Prove the S6 criteria: the meter follows the active account, shows "No data" when an account has none, and isn't changed by a background account.

## Scope

- In scope:
  - the History dialog list per account
  - resume from History on each account
  - reload on a switch made from a second tab
  - the usage meter on a switch
  - "No data"
  - a rate-limit event from a background session
- Out of scope:
  - the S1–S4 behaviour (done)
  - two accounts that both have real usage (Test is logged out, so it never has usage)
  - mobile

## Preconditions

- The app runs (restarted in S4, so no limits are in memory yet).
- Personal is active and logged in. Test is logged out.

## Risks & Assumptions

- TC-04 and TC-05 resume old sessions, which adds one room on each account. A resume only reads old messages and sends nothing, so it uses no tokens.
- TC-07 sends one prompt on Personal, which uses a few tokens.
- TC-07: the first rate-limit event may arrive before I can switch. The last one comes at the end of the reply, while Test is active, so the check still holds. If the meter changes on Test at any point, that's a FAIL.
- AC1 ("two accounts with different usage") can only be checked as Personal-with-data vs Test-with-"No data".
- I pick the sessions to resume from the list itself and never read the session files.

## Open Questions / Blockers

- None.

## Status

- [x] Ready to run
- [ ] Blocked

## Test Cases

| ID | Status | Title | Priority | Preconditions | Steps | Test Data | Expected Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TC-01 | PASS | History on Personal lists Personal sessions | high | Personal active | 1. Click **History** | none | The list shows sessions grouped by folder (e.g. claude-office, claude-office-test-a). I note the count |
| TC-02 | PASS | History reloads after a switch | high | TC-01 dialog open in tab A | 1. In tab B, switch to **Test**. 2. Look at tab A | none | Tab A's list changes, with no reopen, to Test's sessions. The count differs from TC-01 |
| TC-03 | PASS | Test's History has no Personal sessions | high | TC-02 | 1. Read Test's list | none | No session from TC-01's list shows (none of the TC-01 entries) |
| TC-04 | PASS | Resume on Test opens a Test room with old messages | high | Test active, a resumable Test entry | 1. Click **Resume** on a Test entry | none | A new room is under Test with its old messages, and the header still shows "Test" |
| TC-05 | PASS | Resume on Personal opens a Personal room | high | Personal active | 1. Switch to Personal. 2. Open **History**. 3. Click **Resume** on a resumable entry | none | A new room is in Personal's list with its old messages, and the header still shows "Personal" |
| TC-06 | PASS | The meter shows "No data" for Test | high | Test active | 1. Switch to Test. 2. Read the meter | none | The meter shows the hourglass and "No data" |
| TC-07 | PASS | A background account's rate-limit event doesn't change the meter | high | Personal meter shows "No data" after the restart | 1. In the Personal "Ok reply" room, send the prompt. 2. Switch to Test right away. 3. Watch the meter for 20 s | `Count from 1 to 300, one number per line, no other text.` | The meter shows "No data" the whole time |
| TC-08 | PASS | Switching to Personal shows Personal's limit | high | TC-07 | 1. Switch to Personal | none | The meter shows "resets in … · N% used" |
| TC-09 | PASS | Switching back doesn't carry Personal's value to Test | high | TC-08 | 1. Switch to Test | none | The meter shows "No data". Then I switch back to Personal |
