# Title: Web Test Plan — S4 Switch account and run sessions on it

- Classification: feature
- Description: Checks that the header switcher changes the active account, that the office shows only that account's rooms, and that sessions, commands and MCP servers use the room's own account.
- Target URL: http://localhost:5173
- Environment: local
- Browser Tool: Claude in Chrome
- Screen Sizes: desktop only (current Chrome window)

---

## Goal

- Prove the S4 acceptance criteria with Personal (`~/.claude`, logged in) and Test (`~/.claude-test`, logged out).
- Show that a switch changes the room list with no reload, and that sessions run on their room's account.
- Show that a running session keeps going in the background, and that the active account survives a restart.

## Scope

- In scope:
  - the switcher dropdown and Esc
  - room filtering
  - clearing the selection and closing per-room panels on a switch
  - "Account: …" in the New session dialog
  - new sessions on each account
  - a background session
  - restored rooms after a restart
  - the slash-command list and the MCP panel per account
  - the "remove active account" guard
  - the active account after a restart
- Out of scope:
  - History per account (S5)
  - the usage meter (S6)
  - login and logout (S3, done)
  - mobile

## Preconditions

- The app runs at the target URL (`pnpm dev`, started by me).
- Personal is active and logged in. Test is logged out and has one room, "hi".

## Risks & Assumptions

- TC-07 and TC-08 send short prompts on Personal, which uses a few tokens. You allowed short sessions.
- TC-06 makes one more room on Test, and TC-07 and TC-08 make two rooms on Personal. I won't delete any of them.
- TC-12 clicks **Remove** on the active account. If the guard is broken, Test would be removed from the app (its folder is never deleted). It is marked ⚠️, and I'll ask before that click.
- TC-13 stops and restarts `pnpm dev`, which I started.
- AC3, "resume always runs on the room's account even when it isn't active": the UI only shows the active account's rooms, and opening a closed or archived room switches to its account. So TC-14 checks the part the UI can reach: a room restored after a restart runs on its own account. The case "resume while another account is active" was checked by the server script during the build.
- TC-10 and TC-11: Test may simply have fewer commands or MCP servers. I don't read anything inside the `~/.claude*` folders. I only compare what the app shows.

## Open Questions / Blockers

- None.

## Status

- [x] Ready to run
- [ ] Blocked

## Test Cases

| ID | Status | Title | Priority | Preconditions | Steps | Test Data | Expected Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TC-01 | PASS | The switcher lists the accounts | high | Personal active | 1. Click the account button in the header | none | The dropdown shows "Personal" with its email and a check mark, "Test" with "Logged out", and "Manage accounts…" |
| TC-02 | PASS | Esc closes only the switcher | medium | A Personal room is selected | 1. Open the switcher. 2. Press Esc | none | The dropdown closes, and the selected room and its chat stay open |
| TC-03 | PASS | Switching to Test shows only Test rooms | high | Personal active | 1. Open the switcher. 2. Click **Test** | none | With no page reload: the header shows "Test", the room list and office show only "hi", and no room is selected |
| TC-04 | PASS | Switching back shows only Personal rooms | high | TC-03 | 1. Open the switcher. 2. Click **Personal** | none | The header shows "Personal", the Personal rooms come back, and "hi" isn't listed |
| TC-05 | PASS | The New session dialog names the active account | medium | Test active | 1. Switch to Test. 2. Click **New session** | none | The dialog shows "Account: Test" |
| TC-06 | PASS | A new session on Test runs with Test's folder | high | TC-05 | 1. Open the claude-office folder. 2. Click **Start session here**. 3. Send `hi` | prompt `hi` | The new room is listed under Test, and the chat shows "Not logged in: Test" |
| TC-07 | PASS | A new session on Personal runs with Personal's login | high | Personal active | 1. Switch to Personal. 2. Start a new session in claude-office. 3. Send `Reply with ok` | prompt `Reply with ok` | Claude replies (e.g. "ok") with no auth error. The room is in Personal's list and isn't shown when Test is active |
| TC-08 | PASS | A session keeps running after a switch | high | Personal active, TC-07 room open | 1. In the TC-07 room, send the prompt. 2. Right away, switch to Test. 3. Wait 20 s. 4. Switch to Personal. 5. Open the TC-07 room | `Count from 1 to 150, one number per line, no other text.` | The room shows the full answer up to 150, including the part that arrived while Test was active |
| TC-09 | PASS | A switch clears the selection and closes the room panels | medium | A Personal room open | 1. Open the room's session info panel. 2. Switch to Test | none | The session info panel is closed, and no room is selected |
| TC-10 | PASS | The slash-command list follows the room's account | medium | Rooms on both accounts | 1. In a Personal room, type `/` and note the list. 2. Switch to Test, open "hi", and type `/` | none | Test's list has no user-level items that only Personal has. If both lists are the same, the result is noted as inconclusive |
| TC-11 | PASS | The MCP panel follows the room's account | medium | Rooms on both accounts | 1. Open the MCP panel in a Personal room and note the servers. 2. Do the same in the Test "hi" room | none | Test's panel doesn't list user-level servers that only Personal has. If both are the same, the result is noted as inconclusive |
| TC-12 | PASS | The active account can't be removed | high | Test active | 1. Open **Manage accounts…**. 2. ⚠️ Click **Remove** on Test and confirm | none | The dialog shows "Switch to another account first.", and Test is still listed |
| TC-13 | PASS | The active account survives a restart | high | Test active | 1. Stop and restart `pnpm dev`. 2. Reload the page | none | The header still shows "Test", and only Test rooms are listed |
| TC-14 | PASS | A restored room runs on its own account | high | TC-13 | 1. Open the "hi" room. 2. Send `hi` | prompt `hi` | The chat shows "Not logged in: Test". This shows the restored room uses Test's folder. Then switch back to Personal |
