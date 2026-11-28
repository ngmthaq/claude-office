# Title: Plan — S5 History per account

- Classification: feature
- Description: The History list and resume-from-History use the active account through the S4 env helper. The open History dialog reloads after a switch.

---

## Approach Summary / Goal

- `SessionService.listHistory` and `doResume` use the active account instead of the default account. Both go through `AccountSdkReadUtil`, as they already do.
- The resumed room saves the active account's id. The auto-switch to the default account in `doResume` is removed.
- The web asks for `history_list` again whenever the active account changes while the History dialog is open.
- Goal: each account's History shows only its own old sessions and resumes them on the right account.

## Functional Requirements

- `history_list` returns only the sessions in the active account's folder.
- Resume from History:
  - It reads `getSessionInfo` and the old messages with the active account.
  - The new room row and the `Session` get the active account's id.
  - The active account does not change.
- If the session isn't in the active account's folder (for example, another tab switched accounts in the meantime), the resume fails with the existing `resume_failed` error.
- These paths stay as they are: resume of an already-open room or an archived room switches to that room's account, as S4 built.
- The web: when the active account changes and the History dialog is open, it shows loading and sends `history_list` again.

## Non-Functional Requirements

- **Correctness:**
  - The account is read once at the start of each list or resume call, and the same account is used for every read in that call.
  - One account's sessions never show in another account's history.
- **Performance:** the History list costs one SDK call, the same as today.
- **Conventions:** no new events, and no explanatory comments.

## Files in Scope

- **Server:** `apps/server/src/services/session.service.ts` (`listHistory`, `doResume`; remove the default switch), `apps/server/src/repositories/history.repository.ts` (only if a signature needs it)
- **Web:** `apps/web/src/services/ws-client.service.ts` (the `accounts` case: reload the history if it's open), and `apps/web/src/hooks/store/useHistoryStore.ts` (only if a loading setter is needed)

## Risks & Assumptions

- **Assumption (my choice):** resume uses the account that is active on the server at the moment you click. Because the dialog reloads on every switch, the list and the active account always match. The `session_resume` event stays unchanged.
- **Assumption:** `listSessions` through the helper lists only that account's sessions. S1 and the S4 check confirmed this: 3 sessions for `.claude-test`, a different set for `~/.claude`.
- **Risk:** none beyond S4's env helper risk.
- **Testing:** Skip-Testing, so there are no tester tasks.

## Open Questions / Blockers

- None.

## Status

- [x] Ready to execute
- [ ] Blocked

## Task List

| # | Status | Task | Responsible Role | Dependencies | Acceptance Criteria | Skills |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | DONE | Server:<br>• `listHistory` and `doResume` use the active account through `AccountSdkReadUtil`<br>• the resumed room saves the active account id<br>• remove the switch to the default account in `doResume` | developer | none | The server typecheck passes.<br>A scratch script: with `.claude-test` active, `listHistory` returns only its sessions (the count differs from the default account's, and no ids are shared).<br>A resume of one `.claude-test` session gives a room with `accountId` = test, loads its old messages, and leaves the active account unchanged | `guides/CLEAN_CODE/KISS.md` |
| 2 | DONE | Web: in the `accounts` case, when the active id changes and the History dialog is open, set loading and send `history_list` | developer | none | `pnpm -r typecheck`, lint and format pass | `guides/CLEAN_CODE/KISS.md` |
| 3 | DONE | Review: typecheck, lint, format, build, `graphify update .`, and a check against this plan | Root Agent | tasks 1, 2 | Everything passes, and there are no review issues | — |
| 4 | TODO | **You:** check the S5 acceptance criteria by hand | user | task 3 | Every S5 criterion passes | — |

Tasks 1 and 2 run at the same time.
