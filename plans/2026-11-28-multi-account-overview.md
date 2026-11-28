# Multiple Claude Accounts — Overview

- **Source:** Pasted text
- **Type:** epic
- **Created:** 2026-11-28
- **Stories:** 6 · **Total Points:** 26 · **Done:** 2 · **In progress:** 2 · **Not started:** 2

## Summary

The user has more than one Claude account, for example an enterprise account for company work and a personal account for their own ideas. This epic lets claude-office log in to many accounts, each with its own config folder (`CLAUDE_CONFIG_DIR`). The user switches the active account in the header. The office then shows only that account's rooms, history, commands, MCP servers, and usage limit.

## Decisions

| Topic         | Decision                                                                                                    |
| ------------- | ----------------------------------------------------------------------------------------------------------- |
| Account count | Any number. Add, rename, and remove accounts.                                                               |
| Switching     | One active account at a time. The whole office changes to that account.                                     |
| On switch     | Sessions on the old account keep running in the background.                                                 |
| Login         | The app starts the login flow (`claude auth login`) with a "Log in" button. It also has "Log out".          |
| Config folder | The user picks the folder name in the home folder. The app suggests one. An existing folder is reused.      |
| First account | On first start, the app adds `~/.claude` and asks the user to name it. Existing rooms belong to it.         |
| Settings      | Separate. Each account uses only its own skills, MCP servers, `CLAUDE.md`, and settings.                    |
| Account info  | The switcher shows each account's email and organization.                                                   |
| Usage limit   | The 5-hour usage meter shows the active account's own limit.                                                |

## Stories

| #   | User Story                             | Doc                                                        | Points | Depends On | Ticket | Status         |
| --- | -------------------------------------- | ---------------------------------------------------------- | ------ | ---------- | ------ | -------------- |
| S1  | Spike: multi-account check             | [Doc](./2026-11-28-spike-multi-account-check-story.md)     | 3      | —          | —      | ✅ Done        |
| S2  | Manage accounts                        | [Doc](./2026-11-28-manage-accounts-story.md)               | 5      | —          | —      | ✅ Done        |
| S3  | Log in and log out per account         | [Doc](./2026-11-28-login-logout-per-account-story.md)      | 5      | S1, S2     | —      | 🚧 In progress |
| S4  | Switch account and run sessions on it  | [Doc](./2026-11-28-switch-account-run-sessions-story.md)   | 8      | S1, S2     | —      | 🚧 In progress |
| S5  | History per account                    | [Doc](./2026-11-28-history-per-account-story.md)           | 3      | S4         | —      | ⬜ Not started |
| S6  | Usage limit per account                | [Doc](./2026-11-28-usage-limit-per-account-story.md)       | 2      | S4         | —      | ⬜ Not started |

**Status legend:** ⬜ Not started · 🚧 In progress · ✅ Done

## Delivery Order

1. S1 Spike: multi-account check and S2 Manage accounts _(can run at the same time)_
2. S3 Log in and log out per account and S4 Switch account and run sessions on it _(blocked by S1 and S2; can run at the same time)_
3. S5 History per account and S6 Usage limit per account _(blocked by S4; can run at the same time)_

## Deferred to Later

- Move a session from one account to another.
- View two accounts at the same time.
- API-key, Bedrock, and Vertex accounts.
- Copy or share skills, MCP servers, or `CLAUDE.md` between accounts.
- A config folder outside the home folder.

## Open Questions

- [x] S3 and S5 re-estimate after S1: see [spike findings](./2026-11-28-spike-multi-account-findings.md). S3 changed 8 → 5. S5 stays 3.
- [ ] Check with two different real accounts on a device where both can log in ([findings](./2026-11-28-spike-multi-account-findings.md#still-to-check)).
- [ ] S2 manual check of the acceptance criteria (S2.6) is not done yet. You will check it later ([plan](./2026-11-28-08-22-09-manage-accounts.md)).
