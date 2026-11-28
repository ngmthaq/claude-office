# Graph Report - claude-office  (2026-11-28)

## Corpus Check
- 516 files · ~192,290 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 18 file(s) not represented in the graph (top: .css 13, (none) 5)

## Summary
- 3597 nodes · 7088 edges · 242 communities (230 shown, 12 thin omitted)
- Extraction: 89% EXTRACTED · 11% INFERRED · 0% AMBIGUOUS · INFERRED: 795 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6532cff6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- attachment.service.ts
- Execution Workflow
- MessageList.tsx
- package.json
- main.ts
- react
- SessionList.tsx
- events/index.ts
- Tester
- agile-planning/SKILL.md
- server/package.json
- pull-request/SKILL.md
- compilerOptions
- cli/package.json
- shared/package.json
- onboarding/SKILL.md
- ChatPanel.tsx
- Developer
- AAA — Arrange, Act, Assert
- SessionService
- server-event.ts
- HeaderActions.tsx
- IconButton
- pull-request-template.md
- Pull Request
- S2 — App foundation
- models/index.ts
- AccountRepository
- useChatResize.ts
- S3 — Start a session and chat
- S7 — Stop and close
- S9 — Sub-agents join and leave the room
- compilerOptions
- Atomic Design
- Additional Information
- Code Review Checklist
- Researcher
- SOLID
- scan-secrets.sh
- Title: Plan — Connect all rooms with a lobby
- SessionInfoService
- src/index.ts
- OfficeScene
- Step 1 — Brainstorming (Root Agent)
- Step 6 — Reply to and Resolve Threads
- server/tsconfig.json
- Files in Scope
- version.js
- Step 6 — Review (Root Agent)
- Step 1 — Choose the Access Method
- S4 — Office map, rooms, and root agents
- S5 — Permission prompts in the UI
- Step 2 — Planning (Root Agent)
- Party-Mode
- Step 4 — Triage and Group Comments
- S1 — Spike: check the Agent SDK
- S10 — Sub-agent details
- Language & Framework Patterns
- Credits
- Clean Code
- S8 — Rename and archive rooms
- Step 4 — Delegation to Sub-Agents
- Step 6 — Create the PR
- Step 3 — Fetch Reviewer Comments
- Step 5 — Resolve via Party-Mode
- useSessionsStore
- Step 3 — Fetch the Code Diff
- Step 2 — Find the Target PR
- Title: Plan — Live result card title from the sub-agent description
- settings.json
- ui.config.ts
- Title: Plan — Draw empty slots as vacant offices
- Title: Plan: close other panels when sub-agent details open
- CameraController
- S6 — Resume an old session
- shared/tsconfig.json
- cli.config.ts
- Title: Plan — Stack Send, Stop, and mode buttons in one column
- .switch
- account-auth.service.ts
- Title: Plan — Full-width chat messages when "Show floor" is off
- Title: Plan — Clean up files not needed by the app
- AgentSprite
- Title: Plan: change usage badge text order and add spacing
- Title: Web Test Plan — Re-run sub-agent result card fixes
- dependencies
- Claude Office: a pixel 2D office UI for Claude Code — Overview
- Title: Plan — Muted text for closed rooms in the sidebar
- resume-result.dto.ts
- commands.ts
- Task List
- session.service.ts
- RoomSummary
- .loadClosedRooms
- Title: Plan — Header uses the Claude Code orange as its accent
- chat-item.dto.ts
- party-mode/SKILL.md
- PermissionService
- RoomView
- Title: Web Test Plan — Sort rooms by creation date by default
- Vulnerable Package Watchlist
- AI / LLM Security
- AskUserQuestionCard.tsx
- ServerEvent
- Title: Web Test Report — Sort rooms by creation date by default
- .build
- Secret Patterns
- Title: Web Test Plan — Sub-agent details in the MCP panel style
- Title: Web Test Plan — Live result card (after ws-client fix)
- Title: Plan — Keep submitted question answers after a room switch
- Title: Plan — Bigger code viewer modal with a fixed-width sidebar
- Title: Web Test Report — AskUserQuestion card
- Title: Plan — Replace Kenney art with 2dpig Pixel Office
- Title: Plan — Resizable chat panel
- ws-client.service.ts
- Title: Plan — S1 Spike: check the Agent SDK
- ChatPanel
- EventBusService
- Title: Web Test Report — Sub-agent details in the MCP panel style
- CodeEditorView.tsx
- autocomplete-token.dto.ts
- RoomEvent
- BackgroundTasksPill.tsx
- history.repository.ts
- Title: Plan — Attach files to a chat message (no history)
- SECURITY_SCANNER/ENTRY_POINT.md
- .mapPeerText
- Title: Web Test Report — Keep the chat draft and question answers for each room
- useSessionsStore.ts
- web-test/SKILL.md
- OfficePage.tsx
- SessionInfoPanel.tsx
- web/package.json
- Title: Web Test Report — Live result card (after ws-client fix)
- Title: Plan — Fix the squeezed prompt box in sub-agent details
- AskUserQuestionCard.tsx
- Authentication & Access Control
- Title: Plan — Fix code viewer diff layout and diff editor unmount error
- Graphify Setup
- S1 — Spike findings: multi-account check
- Title: Plan — Add space between the Prompt box and "Tool calls"
- .doResume
- AccountsDialog
- Title: Plan — S2 App foundation
- Title: Plan — S1 Spike: multi-account check
- Title: Plan — Add a switch to show or hide the office floor
- GitRepository
- Title: Plan — Remove right corridor, fill room gaps, speed up sub-agents
- SdkEventContentUtil
- S5 — History per account
- Step 1 — Project Overview
- Title: Web Test Plan — Live result card title (debug log run)
- ClientEvent
- Title: Web Test Report — Live result card title (debug log run)
- ChatInput
- .mapUser
- Title: Web Test Report — Web app after the layered refactor
- Title: Plan — Sub-agent name labels on the top layer, and shorter labels
- Title: Plan — Sort rooms by creation date by default
- Title: Web Test Report — Sub-agent result card
- .history
- Title: Web Test Report — Re-run sub-agent result card fixes
- S3 — Log in and log out per account
- Title: Web Test Plan — Re-run live sub-agent result card
- HistoryRepository
- Title: Web Test Plan — Sub-agent label size, bubble layer, and stacked Send/Stop
- Title: Plan — Smaller sub-agent name and message bubbles on top
- S2 — Manage accounts
- Title: Plan — Agent text messages disappear from the chat panel when "Show floor" is off
- Title: Web Test Report — Sub-agent label size, bubble layer, and stacked Send/Stop
- Report Format
- Title: Web Test Plan — Read-only code viewer
- Title: Web Test Plan — Re-check sub-agent labels on the top layer
- NewSessionDialog.tsx
- Title: Web Test Report — Read-only code viewer
- ChatInput.tsx
- Title: Web Test Report — Re-check sub-agent labels on the top layer
- Title: Web Test Report — AskUserQuestion stepper card
- Title: Web Test Plan — Header orange accent and text CTAs in modals and cards
- Title: Web Test Report — Header orange accent and text CTAs in modals and cards
- S1 — Spike: multi-account check
- Security Scanner
- cli/tsconfig.json
- Title: Plan — Move the attach button below Send and Stop
- @ngmthaq20/claude-office
- useChatStore.ts
- Title: Plan — AskUserQuestion UI
- Title: Plan — Fallback card history fix (read cards from the transcript file)
- S4 — Switch account and run sessions on it
- Title: Plan — S3 Log in and log out per account
- Step 10 — Offer to Post Review (File + Line Comments)
- catalog.service.ts
- S6 — Usage limit per account
- Step 7 — Summary Report to User
- MessageList.tsx
- Title: Plan — Show the app version in the web UI
- permission-answer.ts
- Title: Web Test Report — Stop chat auto-scroll from pulling the user down
- Title: Plan — Fallback card for events the chat does not show yet
- Spike S1: Claude Agent SDK findings
- AttachmentService
- Title: Web Test Plan — Keep the chat draft and question answers for each room
- Title: Web Test Plan — Attach files to a chat message
- Title: Web Test Report — Attach files to a chat message
- Files in Scope
- AttachmentUtil
- Title: Web Test Report — Keep the chat draft and question answers for each room (re-run)
- Title: Web Test Plan — Full-width chat when "Show floor" is off (issue #7)
- Title: Plan — Remove Rename from the chat header menu
- Multiple Claude Accounts — Overview
- Title: Web Test Plan — Agent text shows in the chat when "Show floor" is off (issue #10)
- Title: Web Test Report — Full-width chat when "Show floor" is off (issue #7)
- session-notice.ts
- Coding Conventions
- Account
- Title: Web Test Plan — AskUserQuestion stepper card
- .errorName
- Title: Web Test Report — Agent text shows in the chat when "Show floor" is off (issue #10)
- Phase 6 — Create Tickets
- Data Handling
- Phase 3 — Break Down Work
- Task List
- Title: Web Test Plan — Web app after the layered refactor
- Vulnerability Categories
- Title: Web Test Plan — Stop chat auto-scroll from pulling the user down
- Phase 5 — Generate Docs
- subagent-finished.ts
- Title: Plan — Stop chat auto-scroll from pulling the user down
- devDependencies
- history.ts
- folders.ts
- account.ts
- scripts
- events/usage-limit.ts
- step-6-test-report.md
- EventContentUtil
- Title: Plan — Codebase cleanup
- events/account-status.ts
- archived.ts

## God Nodes (most connected - your core abstractions)
1. `SessionService` - 53 edges
2. `Session` - 49 edges
3. `main()` - 43 edges
4. `RoomEvent` - 43 edges
5. `ClientEvent` - 42 edges
6. `ChatPanel()` - 41 edges
7. `RoomView` - 40 edges
8. `SdkEventMapperService` - 37 edges
9. `EventBusService` - 36 edges
10. `react` - 36 edges

## Surprising Connections (you probably didn't know these)
- `Task List` --references--> `FileListing`  [INFERRED]
  plans/2026-11-13-09-29-40-codebase-cleanup.md → apps/server/src/repositories/file.repository.ts
- `Task List` --references--> `TextResult`  [INFERRED]
  plans/2026-11-13-09-29-40-codebase-cleanup.md → apps/server/src/repositories/file.repository.ts
- `Task List` --references--> `PrInfo`  [INFERRED]
  plans/2026-11-13-09-29-40-codebase-cleanup.md → apps/server/src/repositories/git.repository.ts
- `Task List` --references--> `HeadContent`  [INFERRED]
  plans/2026-11-13-09-29-40-codebase-cleanup.md → apps/server/src/repositories/git.repository.ts
- `Server layers` --references--> `Session`  [INFERRED]
  .claude/references/CODING_CONVENTIONS.md → apps/server/src/repositories/session-store.repository.ts

## Import Cycles
- None detected.

## Communities (242 total, 12 thin omitted)

### Community 0 - "attachment.service.ts"
Cohesion: 0.10
Nodes (17): ATTACHED_FILE_TAG, Checked, ContentBlock, PrepareResult, ATTACHMENT_RESIZE, ResizedImage, SessionSendEvent, SessionSendEventSchema (+9 more)

### Community 1 - "Execution Workflow"
Cohesion: 0.18
Nodes (11): Execution Workflow, Step 10 — Propose Patches, Step 1 — Find the Scope and Look Around, Step 2 — Dependency Audit (SCA), Step 3 — Secrets & Exposure Scan, Step 4 — Static Analysis (SAST), Step 5 — Vulnerability Deep Scan, Step 6 — AI / LLM Security (+3 more)

### Community 3 - "MessageList.tsx"
Cohesion: 0.10
Nodes (21): peerDetail(), PeerMessageCard(), SubagentCard(), Task List, Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions (+13 more)

### Community 4 - "package.json"
Cohesion: 0.05
Nodes (40): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, globals, husky, prettier, typescript (+32 more)

### Community 5 - "main.ts"
Cohesion: 0.07
Nodes (30): ALLOWED_ORIGINS, DATA_DIR, findServerRoot(), HOME_DIR, HOST, IS_PRODUCTION, LOG_LEVEL, LOG_LEVELS (+22 more)

### Community 6 - "react"
Cohesion: 0.15
Nodes (12): AccountRow(), AccountRowProps, StatusLine(), AccountSwitcher(), statusLine(), AutocompletePopupProps, CloseConfirmDialogProps, AccountsState (+4 more)

### Community 7 - "SessionList.tsx"
Cohesion: 0.07
Nodes (34): BackgroundTasksBadge(), BackgroundTasksBadgeProps, CloseConfirmDialog(), Confirming, RoomAction, RoomActionsMenu(), request(), send() (+26 more)

### Community 8 - "events/index.ts"
Cohesion: 0.05
Nodes (46): AccountListEvent, AccountListEventSchema, AccountLoginEvent, AccountLoginEventSchema, AccountLoginCancelEvent, AccountLoginCancelEventSchema, AccountLogoutEvent, AccountLogoutEventSchema (+38 more)

### Community 9 - "Tester"
Cohesion: 0.12
Nodes (16): Additional Skill References, Code-First, Constraints, Delegation Prompt Template, Failure Modes, Inputs, Note for Code-First and Test-First, Outputs (+8 more)

### Community 10 - "agile-planning/SKILL.md"
Cohesion: 0.11
Nodes (15): 1a. Find the input source, 1b. Find the input type, 1c. Show what you got, Phase 1 — Take Input, 2a. Ask clarifying questions first, 2b. Look at the codebase (read-only), 2c. Write the analysis, Phase 2 — Brainstorm (+7 more)

### Community 11 - "server/package.json"
Cohesion: 0.06
Nodes (35): dependencies, @anthropic-ai/claude-agent-sdk, better-sqlite3, @claude-office/shared, fastify, @fastify/static, @fastify/websocket, zod (+27 more)

### Community 12 - "pull-request/SKILL.md"
Cohesion: 0.13
Nodes (7): Step 3 — Choose the Target Branch, Step 4 — Collect Context, Step 5 — Fill the Template, Step 7 — Summary Report, Suggested format, Step 4 — Check That the Code Matches the Requirements, Step 9 — Write the Review Report

### Community 13 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, module, moduleResolution, noEmit, noUncheckedIndexedAccess (+5 more)

### Community 14 - "cli/package.json"
Cohesion: 0.05
Nodes (36): bin, claude-office, dependencies, @anthropic-ai/claude-agent-sdk, better-sqlite3, fastify, @fastify/static, @fastify/websocket (+28 more)

### Community 15 - "shared/package.json"
Cohesion: 0.15
Nodes (12): dependencies, zod, exports, zod, main, name, private, scripts (+4 more)

### Community 16 - "onboarding/SKILL.md"
Cohesion: 0.07
Nodes (22): AGENT RULES, CLAUDE, CODING CONVENTIONS, graphify, graphify, PROJECT OVERVIEW, AGENT RULES, DO (+14 more)

### Community 17 - "ChatPanel.tsx"
Cohesion: 0.22
Nodes (12): McpRow(), McpStatusPanel(), McpStatusPanelProps, PanelBody(), McpRoomStatus, McpRoomStatusSchema, McpStatus, useMcpStatus() (+4 more)

### Community 18 - "Developer"
Cohesion: 0.18
Nodes (11): Additional Skill References, Constraints, Delegation Prompt Template, Developer, Failure Modes, Inputs, Outputs, Position in the Workflow (+3 more)

### Community 19 - "AAA — Arrange, Act, Assert"
Cohesion: 0.18
Nodes (8): AAA — Arrange, Act, Assert, Common Violations, Rules, Shared Arrange, Test Naming, The Pattern, Step 5 — Load Guides, Step 8 — Apply AAA Testing Review

### Community 20 - "SessionService"
Cohesion: 0.22
Nodes (4): Session, SessionService, Files in Scope, Task List

### Community 21 - "server-event.ts"
Cohesion: 0.06
Nodes (38): AssistantTextEvent, AssistantTextEventSchema, AuthErrorEvent, AuthErrorEventSchema, CodeFileEventSchema, CodeTreeEventSchema, FilesEventSchema, HelloEventSchema (+30 more)

### Community 22 - "HeaderActions.tsx"
Cohesion: 0.11
Nodes (19): UsageLimitBadge(), UsageLimitBadgeProps, ArchivedDialog(), HeaderActions(), USAGE_LIMIT_TEXT, useNow(), ArchivedState, useArchivedStore (+11 more)

### Community 23 - "IconButton"
Cohesion: 0.08
Nodes (25): IconButton(), Approach Summary / Goal, Files in Scope, Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Task List, Title: Plan — Session info panel: center rows, remove copy and progress bar (+17 more)

### Community 24 - "pull-request-template.md"
Cohesion: 0.20
Nodes (8): Changes Made, Checklist, Description, How to Test, Related Issues, Screenshots, Type of Change, Step 2 — Find the PR Template

### Community 25 - "Pull Request"
Cohesion: 0.20
Nodes (10): `create`, Pull Request, `resolve`, `review`, Rules for All Modes, Rules for `create`, Rules for `resolve`, Rules for `review` (+2 more)

### Community 26 - "S2 — App foundation"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Estimate, Functional Requirements, Goal, Non-Functional Requirements, Out of Scope, Requirements, S2 — App foundation (+2 more)

### Community 27 - "models/index.ts"
Cohesion: 0.09
Nodes (20): McpStatusEvent, McpStatusEventSchema, RoomPermissionModeEvent, RoomPermissionModeEventSchema, SessionStartedEvent, SessionStartedEventSchema, SessionStateEvent, SessionStateEventSchema (+12 more)

### Community 28 - "AccountRepository"
Cohesion: 0.14
Nodes (4): parseAccountRow(), AccountRepository, AccountService, Approach Summary / Goal

### Community 29 - "useChatResize.ts"
Cohesion: 0.19
Nodes (16): CHAT_WIDTH_STORAGE_KEY, DRAGGING_CLASS, MAX_REM, MIN_CANVAS_REM, MIN_REM, WidthBounds, WidthBoundsSchema, ChatResize (+8 more)

### Community 30 - "S3 — Start a session and chat"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Estimate, Functional Requirements, Goal, Non-Functional Requirements, Out of Scope, Requirements, S3 — Start a session and chat (+2 more)

### Community 31 - "S7 — Stop and close"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Estimate, Functional Requirements, Goal, Non-Functional Requirements, Out of Scope, Requirements, S7 — Stop and close (+2 more)

### Community 32 - "S9 — Sub-agents join and leave the room"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Estimate, Functional Requirements, Goal, Non-Functional Requirements, Out of Scope, Requirements, S9 — Sub-agents join and leave the room (+2 more)

### Community 33 - "compilerOptions"
Cohesion: 0.20
Nodes (9): compilerOptions, jsx, lib, paths, types, extends, include, ../../tsconfig.base.json (+1 more)

### Community 34 - "Atomic Design"
Cohesion: 0.22
Nodes (8): Atomic Design, Atomic Design Rules, Atoms, Folder Structure, Molecules, Organisms, Pages, Templates

### Community 35 - "Additional Information"
Cohesion: 0.29
Nodes (7): Additional Information, How it works (planned), Main features, PROJECT OVERVIEW, Safety notes, Status, Tools

### Community 36 - "Code Review Checklist"
Cohesion: 0.22
Nodes (7): Atomic Design _(UI only)_, Code Review Checklist, DRY _(All)_, KISS _(All)_, Separation of Concerns _(All)_, SOLID _(OOP)_, Step 6 — Apply Clean Code Review

### Community 37 - "Researcher"
Cohesion: 0.25
Nodes (8): Constraints, Failure Modes, Inputs, Outputs, Position in the Workflow, Purpose, Researcher, Workflow Steps

### Community 38 - "SOLID"
Cohesion: 0.25
Nodes (7): D — Dependency Inversion Principle, I — Interface Segregation Principle, L — Liskov Substitution Principle, O — Open/Closed Principle, S — Single Responsibility Principle, SOLID, SOLID Rules

### Community 39 - "scan-secrets.sh"
Cohesion: 0.50
Nodes (7): main(), report(), scan_diff(), scan_files(), scan_line(), severity_color(), scan-secrets.sh script

### Community 40 - "Title: Plan — Connect all rooms with a lobby"
Cohesion: 0.16
Nodes (10): LobbyView, Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status (+2 more)

### Community 41 - "SessionInfoService"
Cohesion: 0.09
Nodes (21): SessionInfoService, SessionInfo, Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions (+13 more)

### Community 42 - "src/index.ts"
Cohesion: 0.22
Nodes (9): HeadResult, FileController, FolderController, HistoryController, PermissionController, SystemController, FolderRepository, ErrorUtil (+1 more)

### Community 44 - "Step 1 — Brainstorming (Root Agent)"
Cohesion: 0.25
Nodes (8): Brainstorming Dialogue, Bug, Check Task Complexity, Classify the Intent, Feature, Step 1 — Brainstorming (Root Agent), Unclear Cases, Usage Notes

### Community 45 - "Step 6 — Reply to and Resolve Threads"
Cohesion: 0.25
Nodes (7): Do not resolve when, Push the changes first, Reply, then resolve — per accepted thread, Step 6 — Reply to and Resolve Threads, Using MCP, Using the browser, Using the CLI

### Community 46 - "server/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, paths, types, extends, include, ../../tsconfig.base.json

### Community 47 - "Files in Scope"
Cohesion: 0.35
Nodes (11): parseClientEvent(), ParseFailure, ParseResult, parseWith(), readEventType(), safeJsonParse(), parseServerEvent(), Functional Requirements (+3 more)

### Community 48 - "version.js"
Cohesion: 0.11
Nodes (32): Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Title: Plan — Session info strip: small fixes + GitLab MR support, Approach Summary / Goal, Files in Scope (+24 more)

### Community 49 - "Step 6 — Review (Root Agent)"
Cohesion: 0.29
Nodes (7): Checklist, Minimum Skill References, Review Feedback (when not qualified), Review Workflow, Routing, Rules, Step 6 — Review (Root Agent)

### Community 50 - "Step 1 — Choose the Access Method"
Cohesion: 0.29
Nodes (7): Find the platform, None available, Step 1 — Choose the Access Method, Tier 1 — Platform MCP (best), Tier 2 — Platform CLI (backup), Tier 3 — Claude browser control, What each mode needs

### Community 51 - "S4 — Office map, rooms, and root agents"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Estimate, Functional Requirements, Goal, Non-Functional Requirements, Out of Scope, Requirements, S4 — Office map, rooms, and root agents (+2 more)

### Community 52 - "S5 — Permission prompts in the UI"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Estimate, Functional Requirements, Goal, Non-Functional Requirements, Out of Scope, Requirements, S5 — Permission prompts in the UI (+2 more)

### Community 53 - "Step 2 — Planning (Root Agent)"
Cohesion: 0.33
Nodes (6): Additional rules for `bug` plans, Minimum Skill References, Plan Template, Planning Rules, Step 2 — Planning (Root Agent), Usage Notes

### Community 54 - "Party-Mode"
Cohesion: 0.33
Nodes (6): Common Rules, Constraints, Loop Guard, Party-Mode, Step-by-Step Instructions, Sub-Agent Roles

### Community 55 - "Step 4 — Triage and Group Comments"
Cohesion: 0.33
Nodes (5): Classify each comment that needs work, Group related comments, Remove comments that need no work, Step 4 — Triage and Group Comments, Write the triage table

### Community 56 - "S1 — Spike: check the Agent SDK"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Estimate, Functional Requirements, Goal, Non-Functional Requirements, Out of Scope, Requirements, S1 — Spike: check the Agent SDK (+2 more)

### Community 57 - "S10 — Sub-agent details"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Estimate, Functional Requirements, Goal, Non-Functional Requirements, Out of Scope, Requirements, S10 — Sub-agent details (+2 more)

### Community 58 - "Language & Framework Patterns"
Cohesion: 0.22
Nodes (9): Go, Java, JavaScript / TypeScript, Language & Framework Patterns, .NET / C#, PHP, Python, Ruby (+1 more)

### Community 60 - "Clean Code"
Cohesion: 0.40
Nodes (5): Clean Code, Four contexts and their load order, How to Use This Guide, Reference Index, Universal Rules

### Community 61 - "S8 — Rename and archive rooms"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Estimate, Functional Requirements, Goal, Non-Functional Requirements, Out of Scope, Requirements, S8 — Rename and archive rooms (+2 more)

### Community 62 - "Step 4 — Delegation to Sub-Agents"
Cohesion: 0.40
Nodes (5): Re-delegation, Running in parallel, Start the developer sub-agent, Start the tester sub-agent, Step 4 — Delegation to Sub-Agents

### Community 63 - "Step 6 — Create the PR"
Cohesion: 0.40
Nodes (5): Copy-paste, Step 6 — Create the PR, Using MCP, Using the browser, Using the CLI

### Community 64 - "Step 3 — Fetch Reviewer Comments"
Cohesion: 0.40
Nodes (4): Step 3 — Fetch Reviewer Comments, Using MCP, Using the browser, Using the CLI

### Community 65 - "Step 5 — Resolve via Party-Mode"
Cohesion: 0.40
Nodes (4): Check out the PR branch first, Hand the triage list to party-mode, Pass-through rules, Step 5 — Resolve via Party-Mode

### Community 66 - "useSessionsStore"
Cohesion: 0.14
Nodes (17): buildTree(), FileTree(), FileTreeProps, TreeNode, CodeEditorView, CodeViewerDialog(), Placeholder(), UNAVAILABLE_TEXT (+9 more)

### Community 67 - "Step 3 — Fetch the Code Diff"
Cohesion: 0.40
Nodes (4): Step 3 — Fetch the Code Diff, Using MCP, Using the browser, Using the CLI

### Community 68 - "Step 2 — Find the Target PR"
Cohesion: 0.40
Nodes (5): Step 2 — Find the Target PR, Using MCP, Using the browser, Using the CLI, What to get from the PR

### Community 69 - "Title: Plan — Live result card title from the sub-agent description"
Cohesion: 0.21
Nodes (9): SubagentState, Approach Summary / Goal, Files in Scope, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 70 - "settings.json"
Cohesion: 0.50
Nodes (3): hooks, PreToolUse, $schema

### Community 71 - "ui.config.ts"
Cohesion: 0.11
Nodes (19): PeerMessageCardProps, SubagentCardProps, AUTO_SCROLL_AT_END_TOLERANCE_PX, AUTO_SCROLL_BOTTOM_THRESHOLD_PX, FLOOR_TEXT, INTERNAL_ITEMS_KEEP_MAX, MCP_STATUS_BG, MCP_STATUS_LABEL (+11 more)

### Community 72 - "Title: Plan — Draw empty slots as vacant offices"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 73 - "Title: Plan: close other panels when sub-agent details open"
Cohesion: 0.25
Nodes (7): Approach Summary / Goal, Files in Scope, Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Task List, Title: Plan: close other panels when sub-agent details open

### Community 74 - "CameraController"
Cohesion: 0.15
Nodes (10): CameraController, Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status (+2 more)

### Community 75 - "S6 — Resume an old session"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Estimate, Functional Requirements, Goal, Non-Functional Requirements, Out of Scope, Requirements, S6 — Resume an old session (+2 more)

### Community 76 - "shared/tsconfig.json"
Cohesion: 0.50
Nodes (3): extends, include, ../../tsconfig.base.json

### Community 77 - "cli.config.ts"
Cohesion: 0.08
Nodes (31): [command, ...args], run(), installCommand(), openCommand(), shouldDeleteData(), uninstallCommand(), readVersion(), upgradeCommand() (+23 more)

### Community 78 - "Title: Plan — Stack Send, Stop, and mode buttons in one column"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 79 - ".switch"
Cohesion: 0.11
Nodes (10): fail(), Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status (+2 more)

### Community 80 - "account-auth.service.ts"
Cohesion: 0.13
Nodes (13): AUTH_KILL_GRACE_MS, AUTH_LOGIN_TIMEOUT_MS, AUTH_LOGOUT_TIMEOUT_MS, AUTH_STATUS_TIMEOUT_MS, AccountResult, ClaudeCliHandle, ClaudeCliOptions, ClaudeCliResult (+5 more)

### Community 81 - "Title: Plan — Full-width chat messages when "Show floor" is off"
Cohesion: 0.17
Nodes (11): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Plan update — Full-width chat when "Show floor" is off (round 2), Plan update — Space below tables (round 3), Risks & Assumptions (+3 more)

### Community 82 - "Title: Plan — Clean up files not needed by the app"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 83 - "AgentSprite"
Cohesion: 0.14
Nodes (3): AgentSprite, SubagentSprite, Approach Summary / Goal

### Community 84 - "Title: Plan: change usage badge text order and add spacing"
Cohesion: 0.40
Nodes (4): Changes, Files in Scope, Task List, Title: Plan: change usage badge text order and add spacing

### Community 85 - "Title: Web Test Plan — Re-run sub-agent result card fixes"
Cohesion: 0.22
Nodes (8): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Scope, Status, Test Cases, Title: Web Test Plan — Re-run sub-agent result card fixes

### Community 86 - "dependencies"
Cohesion: 0.14
Nodes (14): dependencies, bootstrap, bootstrap-icons, @claude-office/shared, monaco-editor, @monaco-editor/react, pixi.js, react (+6 more)

### Community 87 - "Claude Office: a pixel 2D office UI for Claude Code — Overview"
Cohesion: 0.33
Nodes (6): Claude Office: a pixel 2D office UI for Claude Code — Overview, Deferred to Later, Delivery Order, Open Questions, Stories, Summary

### Community 88 - "Title: Plan — Muted text for closed rooms in the sidebar"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 89 - "resume-result.dto.ts"
Cohesion: 0.27
Nodes (6): FolderErrorCode, FolderErrorCodeSchema, ResumeErrorCodeSchema, ResumeResultSchema, StartResult, StartResultSchema

### Community 90 - "commands.ts"
Cohesion: 0.15
Nodes (12): CodeFileEvent, CommandsEvent, CommandsEventSchema, CommandsListEvent, CommandsListEventSchema, FilesEvent, FilesListEvent, FilesListEventSchema (+4 more)

### Community 91 - "Task List"
Cohesion: 0.08
Nodes (23): TaskNotificationUtil, ReportStatus, ReportStatusUtil, ReportStatusValue, Task List, Blocked / Skipped, Console and Network Problems, Failures (+15 more)

### Community 92 - "session.service.ts"
Cohesion: 0.11
Nodes (15): ROOM_EVENT_BUFFER_MAX, ASK_IN_CHAT_MESSAGE, ASK_IN_CHAT_TOOLS, PERMISSION_DENY_MESSAGE, QUESTION_SKIPPED_MESSAGE, SDK_EXTRA_ARGS, SETTING_SOURCES, AccountRowSchema (+7 more)

### Community 93 - "RoomSummary"
Cohesion: 0.07
Nodes (28): RoomSummary, Approach Summary / Goal, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+20 more)

### Community 94 - ".loadClosedRooms"
Cohesion: 0.11
Nodes (16): Approach Summary / Goal, Files in Scope, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List, Title: Plan — S7 Stop and close (+8 more)

### Community 95 - "Title: Plan — Header uses the Claude Code orange as its accent"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 96 - "chat-item.dto.ts"
Cohesion: 0.12
Nodes (13): ToolCardProps, ToolStatus, TOOL_STATUS_BG, ChatItem, ChatItemSchema, SubagentItemSchema, SubagentTool, SubagentToolSchema (+5 more)

### Community 97 - "party-mode/SKILL.md"
Cohesion: 0.11
Nodes (13): DRY — Don't Repeat Yourself, DRY Rules, KISS — Keep It Simple, Stupid, KISS Rules, Separation of Concerns, SoC Rules, Approved, Cancels / Aborts (+5 more)

### Community 100 - "Title: Web Test Plan — Sort rooms by creation date by default"
Cohesion: 0.22
Nodes (8): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Scope, Status, Test Cases, Title: Web Test Plan — Sort rooms by creation date by default

### Community 101 - "Vulnerable Package Watchlist"
Cohesion: 0.22
Nodes (9): Cargo, Go Modules, Maven / Gradle, npm, pip, Reporting Format, RubyGems, Triage Rules (+1 more)

### Community 102 - "AI / LLM Security"
Cohesion: 0.33
Nodes (6): AI / LLM Security, Data Leakage via Prompts, Indirect Prompt Injection (RAG / Agentic), Insecure Tool Use, Model & Infrastructure Basics, Prompt Injection (CWE-1336)

### Community 103 - "AskUserQuestionCard.tsx"
Cohesion: 0.09
Nodes (25): AskUserQuestionCard(), goTo(), renderStepper(), selectionAt(), update(), AskUserQuestion, AskUserQuestionSelection, AskUserQuestionUtil (+17 more)

### Community 104 - "ServerEvent"
Cohesion: 0.24
Nodes (10): ServerEvent, Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status (+2 more)

### Community 105 - "Title: Web Test Report — Sort rooms by creation date by default"
Cohesion: 0.22
Nodes (8): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Notes, Result Summary, Test Results, Title: Web Test Report — Sort rooms by creation date by default

### Community 106 - ".build"
Cohesion: 0.05
Nodes (36): Approach Summary / Goal, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List, Title: Plan — Autocomplete for `/` commands and `@` files in the chat box (+28 more)

### Community 107 - "Secret Patterns"
Cohesion: 0.40
Nodes (5): Detected Patterns, How to Fix, Running the Scanner, Secret Patterns, What the Script Cannot Find — Check by Hand

### Community 108 - "Title: Web Test Plan — Sub-agent details in the MCP panel style"
Cohesion: 0.22
Nodes (8): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Scope, Status, Test Cases, Title: Web Test Plan — Sub-agent details in the MCP panel style

### Community 109 - "Title: Web Test Plan — Live result card (after ws-client fix)"
Cohesion: 0.22
Nodes (8): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Scope, Status, Test Cases, Title: Web Test Plan — Live result card (after ws-client fix)

### Community 110 - "Title: Plan — Keep submitted question answers after a room switch"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 111 - "Title: Plan — Bigger code viewer modal with a fixed-width sidebar"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 112 - "Title: Web Test Report — AskUserQuestion card"
Cohesion: 0.25
Nodes (7): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Result Summary, Test Results, Title: Web Test Report — AskUserQuestion card

### Community 113 - "Title: Plan — Replace Kenney art with 2dpig Pixel Office"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 114 - "Title: Plan — Resizable chat panel"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 115 - "ws-client.service.ts"
Cohesion: 0.14
Nodes (13): HistoryDialog(), buildWsUrl(), INITIAL_BACKOFF_MS, MAX_BACKOFF_MS, HistoryState, useHistoryStore, activeAccountChanged(), wsClientService (+5 more)

### Community 116 - "Title: Plan — S1 Spike: check the Agent SDK"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 117 - "ChatPanel"
Cohesion: 0.08
Nodes (30): ChatPanel(), hasFiles(), onDragEnter(), onDragLeave(), onDragOver(), onDrop(), SessionInfoPanel(), useEscapeClose() (+22 more)

### Community 118 - "EventBusService"
Cohesion: 0.13
Nodes (5): SubagentTranscriptRepository, EventBusService, UsageLimitService, UsageLimit, Files in Scope

### Community 119 - "Title: Web Test Report — Sub-agent details in the MCP panel style"
Cohesion: 0.25
Nodes (7): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Result Summary, Test Results, Title: Web Test Report — Sub-agent details in the MCP panel style

### Community 120 - "CodeEditorView.tsx"
Cohesion: 0.18
Nodes (11): CodeEditorView(), DiffEditorInstance, ReadOnlyDiff(), ReadOnlyDiffProps, setupMonaco(), CodeLanguageUtil, LANGUAGE_BY_EXTENSION, Non-Functional Requirements (+3 more)

### Community 121 - "autocomplete-token.dto.ts"
Cohesion: 0.06
Nodes (38): CommandRepository, AUTOCOMPLETE_MAX_ROWS, AUTOCOMPLETE_POPUP_ID, AUTOCOMPLETE_STALE_MS, AutocompleteRows, AutocompleteRowsSchema, AutocompleteToken, AutocompleteTokenSchema (+30 more)

### Community 122 - "RoomEvent"
Cohesion: 0.18
Nodes (4): MapperState, SdkEventMapperService, RoomEvent, BackgroundTask

### Community 123 - "BackgroundTasksPill.tsx"
Cohesion: 0.32
Nodes (5): BackgroundTasksPill(), BackgroundTasksPillProps, KIND_ICON, KIND_LABEL, ElapsedUtil

### Community 124 - "history.repository.ts"
Cohesion: 0.10
Nodes (24): ATTACHED_FILE_TAG_PREFIX, CODE_VIEWER_MAX_FILE_BYTES, HISTORY_TEXT_MAX, INTERNAL_DETAIL_MAX, INTERNAL_EVENTS_KEEP_MAX, STOP_TIMEOUT_MS, SUBAGENT_TOOL_EVENTS_MAX, TASK_TITLE_MAX (+16 more)

### Community 125 - "Title: Plan — Attach files to a chat message (no history)"
Cohesion: 0.22
Nodes (8): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Title: Plan — Attach files to a chat message (no history)

### Community 127 - ".mapPeerText"
Cohesion: 0.10
Nodes (17): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+9 more)

### Community 128 - "Title: Web Test Report — Keep the chat draft and question answers for each room"
Cohesion: 0.22
Nodes (8): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Result Summary, TC-09 — Answered question shows its answers, Test Results, Title: Web Test Report — Keep the chat draft and question answers for each room

### Community 129 - "useSessionsStore.ts"
Cohesion: 0.12
Nodes (19): GameCanvas(), RenamePlaceSchema, RenameTarget, RenameTargetSchema, ScreenRect, ScreenRectSchema, FRAMES, getSprite() (+11 more)

### Community 130 - "web-test/SKILL.md"
Cohesion: 0.08
Nodes (24): 1. Check that the user allows the browser, 2. Check that a browser tool is available, 3. Get the target, Step 1 — Check Browser Permission, Brainstorming Dialogue, Check the Test Scope, Classify the Intent, Step 2 — Brainstorming (+16 more)

### Community 131 - "OfficePage.tsx"
Cohesion: 0.06
Nodes (24): ChatResizeHandle(), ChatResizeHandleProps, ConnectionBadge(), ConnectionBadgeProps, ErrorBoundary, ErrorBoundaryProps, ErrorBoundaryState, AccountNamePrompt() (+16 more)

### Community 132 - "SessionInfoPanel.tsx"
Cohesion: 0.15
Nodes (11): Row(), RowProps, SessionInfoPanelProps, PR_LABEL_BY_PROVIDER, PR_TITLE_BY_PROVIDER, SESSION_INFO_TEXT, SessionInfoState, useSessionInfoStore (+3 more)

### Community 133 - "web/package.json"
Cohesion: 0.12
Nodes (15): @claude-office/shared, @types/node, zod, name, private, type, version, { version } (+7 more)

### Community 134 - "Title: Web Test Report — Live result card (after ws-client fix)"
Cohesion: 0.22
Nodes (8): Blocked / Skipped, Console and Network Problems, Evidence, Failures, Next Steps, Result Summary, Test Results, Title: Web Test Report — Live result card (after ws-client fix)

### Community 135 - "Title: Plan — Fix the squeezed prompt box in sub-agent details"
Cohesion: 0.33
Nodes (5): Approach Summary / Goal, Files in Scope, Risks & Assumptions, Task List, Title: Plan — Fix the squeezed prompt box in sub-agent details

### Community 136 - "AskUserQuestionCard.tsx"
Cohesion: 0.13
Nodes (16): AskUserQuestionCardProps, EMPTY_SELECTION, PermissionCardProps, PERMISSION_STATUS_BG, PERMISSION_STATUS_LABELS, AskUserQuestionInputSchema, AskUserQuestionSchema, AskUserQuestionSelectionSchema (+8 more)

### Community 137 - "Authentication & Access Control"
Cohesion: 0.33
Nodes (6): Authentication & Access Control, Broken Authorization / IDOR / BOLA (CWE-284, CWE-639), CSRF (CWE-352), JWT Weaknesses, Mass Assignment (CWE-915), Session & Privilege

### Community 138 - "Title: Plan — Fix code viewer diff layout and diff editor unmount error"
Cohesion: 0.25
Nodes (7): Approach Summary / Goal, Files in Scope, Functional Requirements, Open Questions / Blockers, Status, Task List, Title: Plan — Fix code viewer diff layout and diff editor unmount error

### Community 139 - "Graphify Setup"
Cohesion: 0.25
Nodes (7): Add to Claude Code, Build the graph, Graphify Setup, Install, Keep it up to date (optional), Search the graph, What you need

### Community 140 - "S1 — Spike findings: multi-account check"
Cohesion: 0.18
Nodes (11): 1. The default account needs the env var unset, 2. `claude auth` as a child process (S1.1), 3. Keychain (S1.1), 4. SDK `query()` with `env` (S1.2), 5. `listSessions()` / `getSessionMessages()` (S1.3), Clean up, Re-estimate, Risks (+3 more)

### Community 141 - "Title: Plan — Add space between the Prompt box and "Tool calls""
Cohesion: 0.40
Nodes (4): Approach Summary / Goal, Files in Scope, Task List, Title: Plan — Add space between the Prompt box and "Tool calls"

### Community 143 - "AccountsDialog"
Cohesion: 0.12
Nodes (11): AccountsDialog(), changeName(), suggestAccountFolder(), Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions (+3 more)

### Community 144 - "Title: Plan — S2 App foundation"
Cohesion: 0.25
Nodes (7): Approach Summary / Goal, Files in Scope, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Title: Plan — S2 App foundation

### Community 145 - "Title: Plan — S1 Spike: multi-account check"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 146 - "Title: Plan — Add a switch to show or hide the office floor"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 147 - "GitRepository"
Cohesion: 0.07
Nodes (23): GH_TIMEOUT_MS, GIT_HOST_PROVIDERS, GIT_TIMEOUT_MS, GLAB_TIMEOUT_MS, FileRepository, FileUnavailable, GitRepository, GitStatusEntry (+15 more)

### Community 148 - "Title: Plan — Remove right corridor, fill room gaps, speed up sub-agents"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 150 - "S5 — History per account"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Estimate, Functional Requirements, Goal, Non-Functional Requirements, Out of Scope, Requirements, S5 — History per account (+2 more)

### Community 151 - "Step 1 — Project Overview"
Cohesion: 0.20
Nodes (10): 1.1 — Project Name and Description, 1.2 — Programming Languages and Frameworks, 1.3 — Package Manager, 1.4 — Key Libraries, 1.5 — Database, 1.6 — Doc Directory, 1.7 — Testing Workflow, 1.8 — Playwright Check (+2 more)

### Community 152 - "Title: Web Test Plan — Live result card title (debug log run)"
Cohesion: 0.22
Nodes (8): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Scope, Status, Test Cases, Title: Web Test Plan — Live result card title (debug log run)

### Community 153 - "ClientEvent"
Cohesion: 0.13
Nodes (7): AccountController, CodeViewerController, SessionController, dispatch(), registerWsRoute(), ClientEvent, ErrorEvent

### Community 154 - "Title: Web Test Report — Live result card title (debug log run)"
Cohesion: 0.22
Nodes (8): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Result Summary, TC-07 — Live result shows a card with the right title, Test Results, Title: Web Test Report — Live result card title (debug log run)

### Community 155 - "ChatInput"
Cohesion: 0.12
Nodes (13): AutocompletePopup(), ChatInput(), onKeyDown(), setText(), submit(), Approach Summary / Goal, Files in Scope, Functional Requirements (+5 more)

### Community 156 - ".mapUser"
Cohesion: 0.22
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 157 - "Title: Web Test Report — Web app after the layered refactor"
Cohesion: 0.25
Nodes (7): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Result Summary, Test Results, Title: Web Test Report — Web app after the layered refactor

### Community 158 - "Title: Plan — Sub-agent name labels on the top layer, and shorter labels"
Cohesion: 0.20
Nodes (8): Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List, Title: Plan — Sub-agent name labels on the top layer, and shorter labels

### Community 159 - "Title: Plan — Sort rooms by creation date by default"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 160 - "Title: Web Test Report — Sub-agent result card"
Cohesion: 0.20
Nodes (9): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Result Summary, TC-03 — Status badge matches the report, TC-07 — Live hand-back shows a card, Test Results (+1 more)

### Community 161 - ".history"
Cohesion: 0.25
Nodes (7): Approach Summary / Goal, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Title: Plan — S6 Resume an old session

### Community 162 - "Title: Web Test Report — Re-run sub-agent result card fixes"
Cohesion: 0.22
Nodes (8): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Result Summary, TC-07 — Live result shows a card, Test Results, Title: Web Test Report — Re-run sub-agent result card fixes

### Community 163 - "S3 — Log in and log out per account"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Estimate, Functional Requirements, Goal, Non-Functional Requirements, Out of Scope, Requirements, S3 — Log in and log out per account (+2 more)

### Community 164 - "Title: Web Test Plan — Re-run live sub-agent result card"
Cohesion: 0.22
Nodes (8): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Scope, Status, Test Cases, Title: Web Test Plan — Re-run live sub-agent result card

### Community 165 - "HistoryRepository"
Cohesion: 0.18
Nodes (4): HistoryRepository, TranscriptSystemRow, InternalEventsEvent, Task List

### Community 166 - "Title: Web Test Plan — Sub-agent label size, bubble layer, and stacked Send/Stop"
Cohesion: 0.22
Nodes (8): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Scope, Status, Test Cases, Title: Web Test Plan — Sub-agent label size, bubble layer, and stacked Send/Stop

### Community 167 - "Title: Plan — Smaller sub-agent name and message bubbles on top"
Cohesion: 0.22
Nodes (8): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Title: Plan — Smaller sub-agent name and message bubbles on top

### Community 168 - "S2 — Manage accounts"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Estimate, Functional Requirements, Goal, Non-Functional Requirements, Out of Scope, Requirements, S2 — Manage accounts (+2 more)

### Community 169 - "Title: Plan — Agent text messages disappear from the chat panel when "Show floor" is off"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 170 - "Title: Web Test Report — Sub-agent label size, bubble layer, and stacked Send/Stop"
Cohesion: 0.22
Nodes (8): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Result Summary, TC-04 — Sub-agent bubbles and labels above furniture, Test Results, Title: Web Test Report — Sub-agent label size, bubble layer, and stacked Send/Stop

### Community 171 - "Report Format"
Cohesion: 0.33
Nodes (6): 1. Scan Summary, 2. Finding Cards, 3. Dependency Audit, 4. Secrets Scan, 5. Proposed Patches, Report Format

### Community 172 - "Title: Web Test Plan — Read-only code viewer"
Cohesion: 0.22
Nodes (8): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Scope, Status, Test Cases, Title: Web Test Plan — Read-only code viewer

### Community 173 - "Title: Web Test Plan — Re-check sub-agent labels on the top layer"
Cohesion: 0.22
Nodes (8): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Scope, Status, Test Cases, Title: Web Test Plan — Re-check sub-agent labels on the top layer

### Community 174 - "NewSessionDialog.tsx"
Cohesion: 0.13
Nodes (13): FolderPicker(), FolderPickerProps, NewSessionDialog(), useRequestOnOpen(), Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements (+5 more)

### Community 175 - "Title: Web Test Report — Read-only code viewer"
Cohesion: 0.22
Nodes (8): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Result Summary, TC-03 — Modified file opens as a diff, Test Results, Title: Web Test Report — Read-only code viewer

### Community 176 - "ChatInput.tsx"
Cohesion: 0.15
Nodes (15): ChatInputProps, ATTACHMENT_ACCEPT, ATTACHMENT_SEND_TIMEOUT_MS, ATTACHMENT_TEXT, PERMISSION_MODE_BY_VALUE, PERMISSION_MODE_OPTIONS, AttachmentDraft, AttachmentDraftSchema (+7 more)

### Community 177 - "Title: Web Test Report — Re-check sub-agent labels on the top layer"
Cohesion: 0.22
Nodes (8): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Notes, Result Summary, Test Results, Title: Web Test Report — Re-check sub-agent labels on the top layer

### Community 178 - "Title: Web Test Report — AskUserQuestion stepper card"
Cohesion: 0.25
Nodes (7): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Result Summary, Test Results, Title: Web Test Report — AskUserQuestion stepper card

### Community 179 - "Title: Web Test Plan — Header orange accent and text CTAs in modals and cards"
Cohesion: 0.22
Nodes (8): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Scope, Status, Test Cases, Title: Web Test Plan — Header orange accent and text CTAs in modals and cards

### Community 180 - "Title: Web Test Report — Header orange accent and text CTAs in modals and cards"
Cohesion: 0.22
Nodes (8): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Notes, Result Summary, Test Results, Title: Web Test Report — Header orange accent and text CTAs in modals and cards

### Community 181 - "S1 — Spike: multi-account check"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Estimate, Functional Requirements, Goal, Non-Functional Requirements, Out of Scope, Requirements, S1 — Spike: multi-account check (+2 more)

### Community 182 - "Security Scanner"
Cohesion: 0.40
Nodes (5): Reference Files, Rules, Security Scanner, Severity Guide, When to Use

### Community 183 - "cli/tsconfig.json"
Cohesion: 0.29
Nodes (6): compilerOptions, paths, types, extends, include, ../../tsconfig.base.json

### Community 184 - "Title: Plan — Move the attach button below Send and Stop"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 185 - "@ngmthaq20/claude-office"
Cohesion: 0.33
Nodes (5): Data folder, @ngmthaq20/claude-office, Publish, Requirements, Usage

### Community 186 - "useChatStore.ts"
Cohesion: 0.18
Nodes (14): InternalEventsRowProps, INTERNAL_EVENTS_TEXT, appendAssistantText(), appendInternalEvents(), applyRoomEvent(), ChatState, EMPTY_ITEMS, keepPermissionAnswers() (+6 more)

### Community 187 - "Title: Plan — AskUserQuestion UI"
Cohesion: 0.10
Nodes (19): PermissionCard(), Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status (+11 more)

### Community 188 - "Title: Plan — Fallback card history fix (read cards from the transcript file)"
Cohesion: 0.22
Nodes (8): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Title: Plan — Fallback card history fix (read cards from the transcript file)

### Community 189 - "S4 — Switch account and run sessions on it"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Estimate, Functional Requirements, Goal, Non-Functional Requirements, Out of Scope, Requirements, S4 — Switch account and run sessions on it (+2 more)

### Community 190 - "Title: Plan — S3 Log in and log out per account"
Cohesion: 0.20
Nodes (10): accountName(), Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status (+2 more)

### Community 191 - "Step 10 — Offer to Post Review (File + Line Comments)"
Cohesion: 0.40
Nodes (4): Posting via browser, Posting via CLI, Posting via MCP, Step 10 — Offer to Post Review (File + Line Comments)

### Community 192 - "catalog.service.ts"
Cohesion: 0.22
Nodes (6): COMMANDS_TIMEOUT_MS, MCP_STATUS_TIMEOUT_MS, CommandList, CommandListSchema, McpStatusList, McpStatusListSchema

### Community 193 - "S6 — Usage limit per account"
Cohesion: 0.20
Nodes (10): Acceptance Criteria, Estimate, Functional Requirements, Goal, Non-Functional Requirements, Out of Scope, Requirements, S6 — Usage limit per account (+2 more)

### Community 194 - "Step 7 — Summary Report to User"
Cohesion: 0.50
Nodes (3): Step 7 — Summary Report to User, Summary Report Template, Usage Notes

### Community 195 - "MessageList.tsx"
Cohesion: 0.11
Nodes (31): AuthErrorNotice(), AuthErrorNoticeProps, ExternalLink(), ExternalLinkProps, InternalEventsRow(), SystemEventCard(), SystemEventCardProps, ToolCard() (+23 more)

### Community 196 - "Title: Plan — Show the app version in the web UI"
Cohesion: 0.20
Nodes (9): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Task List (+1 more)

### Community 197 - "permission-answer.ts"
Cohesion: 0.50
Nodes (3): PermissionAnswerEvent, PermissionAnswerEventSchema, PermissionDecisionSchema

### Community 198 - "Title: Web Test Report — Stop chat auto-scroll from pulling the user down"
Cohesion: 0.22
Nodes (8): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Result Summary, Run Notes, Test Results, Title: Web Test Report — Stop chat auto-scroll from pulling the user down

### Community 199 - "Title: Plan — Fallback card for events the chat does not show yet"
Cohesion: 0.22
Nodes (8): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Title: Plan — Fallback card for events the chat does not show yet

### Community 200 - "Spike S1: Claude Agent SDK findings"
Cohesion: 0.22
Nodes (8): How to re-run, Impact on S3 / S5 / S9, Q1 Login, Q2 Sub-agent messages, Q3 Permission callback, Setup used, Spike S1: Claude Agent SDK findings, Summary

### Community 203 - "Title: Web Test Plan — Keep the chat draft and question answers for each room"
Cohesion: 0.22
Nodes (8): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Scope, Status, Test Cases, Title: Web Test Plan — Keep the chat draft and question answers for each room

### Community 204 - "Title: Web Test Plan — Attach files to a chat message"
Cohesion: 0.22
Nodes (8): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Scope, Status, Test Cases, Title: Web Test Plan — Attach files to a chat message

### Community 205 - "Title: Web Test Report — Attach files to a chat message"
Cohesion: 0.22
Nodes (8): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Result Summary, Run Notes, Test Results, Title: Web Test Report — Attach files to a chat message

### Community 206 - "Files in Scope"
Cohesion: 0.10
Nodes (16): parseRoomRow(), RawRoomRow, RoomRow, RoomRowSchema, InputQueue, ArchivedRoom, Files in Scope, Approach Summary / Goal (+8 more)

### Community 207 - "AttachmentUtil"
Cohesion: 0.17
Nodes (11): AttachmentChip(), AttachmentChipProps, ICON_BY_KIND, AttachmentList(), AttachmentListItem, AttachmentListProps, useChatAttachments(), AttachmentUtil (+3 more)

### Community 208 - "Title: Web Test Report — Keep the chat draft and question answers for each room (re-run)"
Cohesion: 0.25
Nodes (7): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Result Summary, Test Results, Title: Web Test Report — Keep the chat draft and question answers for each room (re-run)

### Community 209 - "Title: Web Test Plan — Full-width chat when "Show floor" is off (issue #7)"
Cohesion: 0.22
Nodes (8): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Scope, Status, Test Cases, Title: Web Test Plan — Full-width chat when "Show floor" is off (issue #7)

### Community 210 - "Title: Plan — Remove Rename from the chat header menu"
Cohesion: 0.25
Nodes (8): RenamePlace, Approach Summary / Goal, Files in Scope, Functional Requirements, Risks & Assumptions, Status, Task List, Title: Plan — Remove Rename from the chat header menu

### Community 211 - "Multiple Claude Accounts — Overview"
Cohesion: 0.29
Nodes (7): Decisions, Deferred to Later, Delivery Order, Multiple Claude Accounts — Overview, Open Questions, Stories, Summary

### Community 212 - "Title: Web Test Plan — Agent text shows in the chat when "Show floor" is off (issue #10)"
Cohesion: 0.22
Nodes (8): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Scope, Status, Test Cases, Title: Web Test Plan — Agent text shows in the chat when "Show floor" is off (issue #10)

### Community 213 - "Title: Web Test Report — Full-width chat when "Show floor" is off (issue #7)"
Cohesion: 0.20
Nodes (9): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Re-check after fix (round 2), Result Summary, TC-04 — Floor off: code blocks and tables use the width, Test Results (+1 more)

### Community 214 - "session-notice.ts"
Cohesion: 0.40
Nodes (4): SessionNoticeEvent, SessionNoticeEventSchema, SessionNoticeKind, SessionNoticeKindSchema

### Community 215 - "Coding Conventions"
Cohesion: 0.22
Nodes (9): Code order in a file, Coding Conventions, Folder structure, Imports, Naming, Other rules, Server layers, Style (Prettier + ESLint) (+1 more)

### Community 216 - "Account"
Cohesion: 0.14
Nodes (10): TRANSCRIPT_READ_DELAY_MS, TRANSCRIPT_READ_RETRIES, Frontmatter, TextBlock, TranscriptSystemRowsRepository, AccountEnvUtil, AccountSdkReadUtil, AsyncUtil (+2 more)

### Community 217 - "Title: Web Test Plan — AskUserQuestion stepper card"
Cohesion: 0.22
Nodes (8): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Scope, Status, Test Cases, Title: Web Test Plan — AskUserQuestion stepper card

### Community 218 - ".errorName"
Cohesion: 0.14
Nodes (4): LoadSkipped, Files in Scope, Functional Requirements, Files in Scope

### Community 219 - "Title: Web Test Report — Agent text shows in the chat when "Show floor" is off (issue #10)"
Cohesion: 0.25
Nodes (7): Blocked / Skipped, Console and Network Problems, Failures, Next Steps, Result Summary, Test Results, Title: Web Test Report — Agent text shows in the chat when "Show floor" is off (issue #10)

### Community 220 - "Phase 6 — Create Tickets"
Cohesion: 0.22
Nodes (8): 6a. Choose where to create the tickets, 6b. Create story tickets, 6c. Create task tickets, 6d. Update the overview, 6e. Show a summary, MCP Reference, No MCP — use the browser, Phase 6 — Create Tickets

### Community 221 - "Data Handling"
Cohesion: 0.29
Nodes (7): Data Handling, Insecure Deserialization (CWE-502), Path Traversal (CWE-22), Sensitive Data Exposure (CWE-200, CWE-312, CWE-798), SSRF (CWE-918), Transport & Storage, XXE (CWE-611)

### Community 222 - "Phase 3 — Break Down Work"
Cohesion: 0.25
Nodes (8): 3a. Epic → User Stories, 3b. User Story → Tasks, Dependencies, How to split a big story, Output format, Phase 3 — Break Down Work, What counts as a user story, What is NOT a user story

### Community 223 - "Task List"
Cohesion: 0.11
Nodes (22): FolderListing, FolderResult, OpenRoomLookup, PendingPermission, TranscriptSystemRows, WsRouteOptions, RoomEventListener, SessionStateListener (+14 more)

### Community 224 - "Title: Web Test Plan — Web app after the layered refactor"
Cohesion: 0.22
Nodes (8): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Scope, Status, Test Cases, Title: Web Test Plan — Web app after the layered refactor

### Community 225 - "Vulnerability Categories"
Cohesion: 0.20
Nodes (9): Business Logic, Command Injection (CWE-78), Cross-Site Scripting — XSS (CWE-79), Cryptography, Injection, Input Validation, Other Injection Sinks, SQL Injection (CWE-89) (+1 more)

### Community 226 - "Title: Web Test Plan — Stop chat auto-scroll from pulling the user down"
Cohesion: 0.07
Nodes (23): Goal, Open Questions / Blockers, Preconditions, Risks & Assumptions, Status, Test Cases, Title: Web Test Plan — Stop chat auto-scroll from pulling the user down, Goal (+15 more)

### Community 227 - "Phase 5 — Generate Docs"
Cohesion: 0.25
Nodes (7): After writing, File path, Overview file, Overview template, Phase 5 — Generate Docs, Rules, Story doc template

### Community 228 - "subagent-finished.ts"
Cohesion: 0.40
Nodes (4): SubagentFinishedEvent, SubagentFinishedEventSchema, SubagentStatus, SubagentStatusSchema

### Community 229 - "Title: Plan — Stop chat auto-scroll from pulling the user down"
Cohesion: 0.22
Nodes (8): Approach Summary / Goal, Files in Scope, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Title: Plan — Stop chat auto-scroll from pulling the user down

### Community 230 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @types/node, @types/react, @types/react-dom, vite, @vitejs/plugin-react

### Community 231 - "history.ts"
Cohesion: 0.50
Nodes (3): HistoryEvent, HistoryEventSchema, HistoryEntrySchema

### Community 232 - "folders.ts"
Cohesion: 0.40
Nodes (4): FoldersEvent, FoldersEventSchema, FolderEntry, FolderEntrySchema

### Community 233 - "account.ts"
Cohesion: 0.20
Nodes (7): AccountAddEvent, AccountAddEventSchema, AccountRenameEvent, AccountRenameEventSchema, AccountsEvent, AccountsEventSchema, AccountSchema

### Community 234 - "scripts"
Cohesion: 0.50
Nodes (4): scripts, build, dev, typecheck

### Community 235 - "events/usage-limit.ts"
Cohesion: 0.50
Nodes (3): UsageLimitEvent, UsageLimitEventSchema, UsageLimitSchema

### Community 236 - "step-6-test-report.md"
Cohesion: 0.50
Nodes (3): Step 6 — Test Report, Test Report Template, Usage Notes

### Community 238 - "Title: Plan — Codebase cleanup"
Cohesion: 0.25
Nodes (7): Approach Summary / Goal, Functional Requirements, Non-Functional Requirements, Open Questions / Blockers, Risks & Assumptions, Status, Title: Plan — Codebase cleanup

### Community 242 - "events/account-status.ts"
Cohesion: 0.33
Nodes (5): AccountStatusEvent, AccountStatusEventSchema, AccountLoginState, AccountLoginStateSchema, AccountStatusSchema

### Community 246 - "archived.ts"
Cohesion: 0.50
Nodes (3): ArchivedEvent, ArchivedEventSchema, ArchivedRoomSchema

## Knowledge Gaps
- **36 isolated node(s):** `@anthropic-ai/claude-agent-sdk`, `@fastify/static`, `@fastify/websocket`, `better-sqlite3`, `fastify` (+31 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1697 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Coding Conventions` connect `Coding Conventions` to `onboarding/SKILL.md`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `SessionService` (e.g. with `Task List` and `Files in Scope`) actually correct?**
  _`SessionService` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@anthropic-ai/claude-agent-sdk`, `@fastify/static`, `@fastify/websocket` to the rest of the system?**
  _36 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `attachment.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10114942528735632 - nodes in this community are weakly interconnected._
- **Why does `Session` connect `SessionService` to `PermissionService`, `SessionInfoService`, `src/index.ts`, `.doResume`, `.switch`, `Files in Scope`, `Coding Conventions`, `.errorName`, `session.service.ts`, `RoomSummary`, `.loadClosedRooms`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Are the 12 inferred relationships involving `Session` (e.g. with `Server layers` and `Files in Scope`) actually correct?**
  _`Session` has 12 INFERRED edges - model-reasoned connections that need verification._
- **Should `MessageList.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10276679841897234 - nodes in this community are weakly interconnected._