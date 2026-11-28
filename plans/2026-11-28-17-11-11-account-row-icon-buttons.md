# Title: Plan — Account row icon buttons

- Classification: feature
- Description: Swap the text buttons in the account row for the existing `IconButton` atom, each with a tooltip.

---

## Approach Summary / Goal

- Every action button in `AccountRow` becomes an `IconButton`: Rename, Log in, Log out, Remove, the login Cancel, and the rename Save and Cancel.
- `IconButton` already exists. It gives each button a tooltip and an `aria-label` with the old text, so the buttons stay clear and accessible.
- The colours, the rules for when a button shows, and the disabled states all stay the same. Only the look of the buttons changes.

## Functional Requirements

- Rename → `pencil`, outline-secondary, label "Rename"
- Log in → `box-arrow-in-right`, outline-primary, label "Log in"
- Log out → `box-arrow-right`, outline-secondary, label "Log out"
- Remove → `trash`, outline-danger, label "Remove"
- The Cancel that stops a login → `x-lg`, outline-secondary, label "Cancel login"
- Save during a rename → `check-lg`, primary, label "Save"
- Cancel during a rename → `x-lg`, outline-secondary, label "Cancel"
- Each button shows and is disabled under the same conditions as it does today, and calls the same handler.
- Hovering a button shows its label as a tooltip.

## Non-Functional Requirements

- Use the existing `IconButton` atom. Add no new libraries.
- Follow the code style. Add no explanatory comments.
- `pnpm lint` and `pnpm typecheck` (or the repo's equivalents) pass.

## Files in Scope

- `apps/web/src/components/molecules/AccountRow.tsx`

## Risks & Assumptions

- The web app has no tests (Testing Workflow is `Skip-Testing`), so there's no tester task. I'll check the change in review, and you can run `/web-test` afterwards if you want.
- The old S2–S4 web test plans name the buttons by their text. Each new button keeps that text as its `aria-label`, so a `find` by name still works. The labels change only for "Cancel login".
- `IconButton` wraps a disabled button in a `<span>`, so its tooltip still shows. This adds no change in behaviour.

## Open Questions / Blockers

- None.

## Status

- [x] Ready to execute
- [ ] Blocked

## Task List

| #   | Status | Task | Responsible Role | Dependencies | Acceptance Criteria | Skills |
| --- | ------ | ---- | ---------------- | ------------ | ------------------- | ------ |
| 1   | DONE   | In `AccountRow.tsx`, replace the 7 `Button`s with `IconButton` using the icons, variants and labels above. Keep every show/disabled condition and handler. Remove the `Button` import if it's no longer used. | developer | none | All 7 buttons render as `IconButton`s with the listed icon, variant and label. Conditions and handlers are unchanged. Lint and typecheck pass. | `.claude/guides/CLEAN_CODE/ENTRY_POINT.md` |
