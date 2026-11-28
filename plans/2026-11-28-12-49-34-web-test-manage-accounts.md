# Title: Web Test Plan — S2 Manage accounts

- Classification: feature
- Description: Checks the remaining S2 criteria: adding an account with a new folder, input errors, rename, and remove with its blocks.
- Target URL: http://localhost:5173
- Environment: local
- Browser Tool: Claude in Chrome
- Screen Sizes: desktop only

---

## Goal

- Prove the S2 criteria that today's runs didn't cover: creating a new folder, rejecting bad input, rename, and remove.
- Show that a removed account's folder stays on disk.

## Scope

- In scope: the Add form, error messages, rename (dialog and switcher), and remove with its blocks.
- Already covered earlier today (recorded in the report as covered, not re-run):
  - first start adds `~/.claude` and asks for a name, and existing rooms belong to it (S3 run setup)
  - adding an existing folder (`~/.claude-test`) reuses it (S3 run setup)
- Out of scope:
  - whether an existing folder's files are left unchanged (I don't read inside `~/.claude*` folders)
  - login and logout (S3)

## Preconditions

- The app runs, and Personal is active.
- Test exists (`~/.claude-test`) and has rooms.
- `~/.claude-qa` doesn't exist yet.

## Risks & Assumptions

- TC-01 creates an empty folder `~/.claude-qa`. TC-10 removes its account, and the folder stays on purpose. You delete it by hand afterwards if you want.
- To check a folder exists, I only run `ls -d` on its name. I never read inside it.
- TC-10 and TC-12 are removes, marked ⚠️. TC-12 should be blocked, but if the guard is broken, Test would leave the app while its rooms stay in the DB.
- TC-05 also checks that a rejected add creates no folder (`~/.claude-qa3` must not exist).

## Open Questions / Blockers

- None.

## Status

- [x] Ready to run
- [ ] Blocked

## Test Cases

| ID | Status | Title | Priority | Preconditions | Steps | Test Data | Expected Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TC-01 | PASS | Add an account with a new folder | high | `~/.claude-qa` doesn't exist | 1. Open **Manage accounts…**. 2. Type the name and folder. 3. Click **Add** | name `QA`, folder `.claude-qa` | A "QA" row shows `~/.claude-qa`, the form clears, and `~/.claude-qa` now exists |
| TC-02 | PASS | A folder without a leading dot is rejected | high | Dialog open | 1. Type the name and folder. 2. Click **Add** | `QA2`, `claude-qa2` | The error says the folder name must start with "." and use only letters, digits, ".", "-" or "_". No row is added |
| TC-03 | PASS | A folder with `/` is rejected | high | Dialog open | Same as TC-02 | `QA3`, `.claude-qa/x` | The same folder error, and no row is added |
| TC-04 | PASS | A folder with `..` is rejected | high | Dialog open | Same as TC-02 | `QA4`, `.claude..qa` | The same folder error, and no row is added |
| TC-05 | PASS | A name already in use is rejected | high | Dialog open | Same as TC-02 | `Test`, `.claude-qa3` | "Another account already uses this name.", no row is added, and `~/.claude-qa3` doesn't exist |
| TC-06 | PASS | A folder already in use is rejected | medium | Dialog open | Same as TC-02 | `Dup`, `.claude-test` | "Another account already uses this folder.", and no row is added |
| TC-07 | PASS | The default folder is rejected | medium | Dialog open | Same as TC-02 | `Dup2`, `.claude` | "This folder is for the default account.", and no row is added |
| TC-08 | PASS | A rename shows everywhere and keeps the folder | high | TC-01 | 1. Click **Rename** on QA. 2. Type the new name. 3. Press Enter. 4. Open the switcher | `QA Renamed` | The row shows "QA Renamed" with `~/.claude-qa`, and the switcher lists "QA Renamed" |
| TC-09 | PASS | A rename to a used name is rejected | medium | TC-08 | 1. Click **Rename** on "QA Renamed". 2. Type the name. 3. Press Enter | `Personal` | "Another account already uses this name.", and the row still shows "QA Renamed" |
| TC-10 | PASS | Remove a non-active account and keep its folder | high | TC-08 | 1. ⚠️ Click **Remove** on "QA Renamed" and confirm. 2. Check that the folder exists | none | The row and the switcher item are gone, and `~/.claude-qa` still exists |
| TC-11 | PASS | The default account can't be removed | high | Dialog open | 1. Look at the Personal row | none | Personal has no **Remove** button |
| TC-12 | PASS | An account with rooms can't be removed | medium | Personal active, Test has rooms | 1. ⚠️ Click **Remove** on Test and confirm | none | "Close or remove its rooms first.", and Test is still listed |
