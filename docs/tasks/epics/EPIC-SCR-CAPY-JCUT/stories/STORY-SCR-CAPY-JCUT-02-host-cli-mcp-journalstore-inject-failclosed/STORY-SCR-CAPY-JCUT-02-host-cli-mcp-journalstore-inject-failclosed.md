# STORY-SCR-CAPY-JCUT-02 — Host/CLI/MCP journalStore inject + FailClosed

## Meta
- **Key:** `STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed`
- **Epic:** `EPIC-SCR-CAPY-JCUT`
- **Status:** 🟢 Done Soft (P3 2026-11-28T09:52:46Z) · gate PASS Soft · Soft≠Live · Soft residual · await OP P4
- **Parent REQ:** [`../../../../../requirements/14-live-journals-supabase-cutover.md`](../../../../../requirements/14-live-journals-supabase-cutover.md) FR-J02 · FR-J04 · AC-J02 · AC-J03
- **Architecture:** [`../../../../../architecture/14-live-journals-supabase-cutover/01-components-inject-and-read-path.md`](../../../../../architecture/14-live-journals-supabase-cutover/01-components-inject-and-read-path.md) (Q4 · Q6)
- **Depends:** soft JCUT-01
- **Blocks:** JCUT-05
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md`
- **Package:** `pkg-000114-20261128-capy-jcut-02-host-cli-mcp-journalstore-inject-failclosed`
- **Scaffolded:** `2026-11-28T09:46:38Z`
- **Closed:** 2026-11-28T09:52:46Z
- **Lock:** Soft≠Live · host/CLI/MCP inject · FailClosed · AC-J03 · ≠ invent REQ-14 Done / Live Pass · Live → JCUT-05

## Scope
- Compose `PostgresJournalStore` with same Auth `createClient` on host; pass into CLI Actions 2/6/7 and MCP `executeFamilyAction` / Action ctors.
- Production journal R/W without store → FailClosed (no silent empty `/app/logs` SoT).
- When store Present: writers do not establish NDJSON primary SoT (Soft writer branch already; wire makes Live true).

## Out of scope
- Import script · RLS policy bodies · REQ-15 confirm wire · invent Bearer durable

## Verified current state (Code Facts)
- Soft Present: `createAuthRuntime` → `resolveJournalStore` → `PostgresJournalStore` / `FailClosedJournalStore`
- Soft Present: `CapybaraRouter` + `CapybaraActionsManager` Actions 2/6/7 inject Soft
- Soft Present: `actionInvoker` / `mcpHttp` pass `journalStore` Soft
- Soft Present: `FailClosedJournalStore` · `appendDailyPaymentsLog` store-first Soft
- Soft unit Present: `tests/unit/jcut02-host-cli-mcp-journalstore-inject-failclosed.test.js` · npm 655
- Live Pass: **Absent** → JCUT-05 Soft residual

## Acceptance Criteria
- [x] AC-J02: host + CLI + MCP inject when client Present; FailClosed when Absent on prod journal path Soft
- [x] AC-J03: store Present → NDJSON not primary for new writes Soft
- [x] Soft unit compose/inject; Soft≠Live ≠ Live Pass Soft

## Точки в коде
- `host/authHttp.js` · `host/mcp/actionInvoker.js` · `host/mcp/mcpHttp.js`
- `packages/core/src/CapybaraRouter.js` · `packages/core/src/actions/index.js`
- `packages/core/src/journals/{composeJournalStore,FailClosedJournalStore}.js`
- `packages/core/src/daily-payments/ndjsonLogWriter.js` · `DailyPaymentsAction.js`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-host-compose-journalstore | 🟢 Done Soft |
| t02 | task-scr-capybara-t02-cli-action-bootstrap-inject | 🟢 Done Soft |
| t03 | task-scr-capybara-t03-mcp-actioninvoker-inject | 🟢 Done Soft |
| t04 | task-scr-capybara-t04-failclosed-prod-no-store | 🟢 Done Soft |
| t05 | task-scr-capybara-t05-soft-unit-inject-failclosed | 🟢 Done Soft |

## Validation Gate
- [x] t01–t05 Done Soft · Soft AC PASS Soft≠Live
- Soft unit Present · npm **655** Soft
- Live Pass → JCUT-05
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md`](./story-acceptance-gate-STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md) **PASS Soft** `2026-11-28T09:52:46Z`

## Handoff
P3 Execute Done Soft `2026-11-28T09:52:46Z` · tip pkg-000114 · gate PASS Soft · npm 655 · Soft≠Live · Soft residual (Live Pass Absent) · await OP P4. No invent Live Pass / REQ-14 Done.
