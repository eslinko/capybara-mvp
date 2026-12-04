# STORY-SCR-CAPY-JCUT-02 — Host/CLI/MCP journalStore inject + FailClosed

## Meta
- **Key:** `STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed`
- **Epic:** `EPIC-SCR-CAPY-JCUT`
- **Status:** 🟢 Done Soft (P3 `2026-11-28T09:52:46Z` · P4 OPEN=0 Soft≠Live) · gate PASS Soft · Soft residual · audit Present
- **Parent REQ:** [`../../requirements/14-live-journals-supabase-cutover.md`](../../requirements/14-live-journals-supabase-cutover.md) FR-J02 · FR-J04 · AC-J02 · AC-J03
- **Architecture:** [`../../architecture/14-live-journals-supabase-cutover/01-components-inject-and-read-path.md`](../../architecture/14-live-journals-supabase-cutover/01-components-inject-and-read-path.md) (Q4 · Q6)
- **Depends:** soft JCUT-01
- **Blocks:** JCUT-05
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-11-28T09:05:35Z`
- **Deepened:** `2026-11-28T09:30:26Z` — Technical solution + subtasks Present; implement Absent
- **Pipeline:** [`../../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed/`](../../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed/) · pkg-000114
- **Scaffolded (PLAN_APPLY):** `2026-11-28T09:46:38Z`

## Scope
- Compose `PostgresJournalStore` with same Auth `createClient` on host; pass into CLI Actions 2/6/7 and MCP `executeFamilyAction` / Action ctors.
- Production journal R/W without store → FailClosed (no silent empty `/app/logs` SoT).
- When store Present: writers do not establish NDJSON primary SoT (Soft writer branch already; wire makes Live true).

## Out of scope
- Import script · RLS policy bodies · REQ-15 confirm wire · invent Bearer durable

## Verified current state
- `journalStore` in `host/`: **Absent** (grep 0)
- MCP [`actionInvoker.js`](../../../../host/mcp/actionInvoker.js) constructs Debt/Daily/Advance without `journalStore`
- Soft writers accept `journalStore` (PGDUR-04 Soft≠Live)
- [`Dockerfile`](../../../../Dockerfile): no `logs/` COPY

## Acceptance Criteria
- [x] AC-J02: host + CLI + MCP inject when client Present; FailClosed when Absent on prod journal path Soft
- [x] AC-J03: store Present → NDJSON not primary for new writes Soft
- [x] Soft unit compose/inject; Soft≠Live ≠ Live Pass Soft

## Technical solution

1. **One compose (Q4):** same Auth `createClient` → also construct `PostgresJournalStore`; wire from `createAuthRuntime` / `start.js` host bootstrap.
2. **CLI inject:** Actions 2/6/7 bootstrap receive `journalStore` (no silent file-only Live path).
3. **MCP inject:** `actionInvoker` Debt/Daily/Advance Action ctors pass store when Present.
4. **FailClosed (Q6):** prod journal R/W without store → hard fail; no silent empty `/app/logs` SoT.
5. Soft unit inject + FailClosed; Live wire Pass → JCUT-05.

## Точки в коде
- [`../../../../host/authHttp.js`](../../../../host/authHttp.js) `createAuthRuntime` / compose
- [`../../../../host/start.js`](../../../../host/start.js) · [`../../../../host/mcp/actionInvoker.js`](../../../../host/mcp/actionInvoker.js)
- [`../../../../cli/capybara.js`](../../../../cli/capybara.js) (Action bootstrap)
- [`../../../../packages/core/src/debt/debtWriter.js`](../../../../packages/core/src/debt/debtWriter.js) · `advanceWriter.js` · `ndjsonLogWriter.js`
- [`../../../../packages/core/src/journals/PostgresJournalStore.js`](../../../../packages/core/src/journals/PostgresJournalStore.js)

## Dependencies
soft JCUT-01

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | host-compose-journalstore | Wire `PostgresJournalStore` from same Auth client in host compose. **Arch:** [`01-…`](../../../architecture/14-live-journals-supabase-cutover/01-components-inject-and-read-path.md) Q4 |
| t02 | cli-action-bootstrap-inject | CLI Actions 2/6/7 receive `journalStore`. **Arch:** 01 Q4 |
| t03 | mcp-actioninvoker-inject | `actionInvoker` Debt/Daily/Advance + store. **Arch:** 01 Q4 |
| t04 | failclosed-prod-no-store | Absent store on prod journal path → hard fail. **Arch:** 01 Q6 |
| t05 | soft-unit-inject-failclosed | Soft unit inject + FailClosed Soft≠Live. **Arch:** 00 Q9 |

## Validation Gate
- Soft unit inject + FailClosed — Soft Present · npm **655**
- Live Pass → JCUT-05 Soft residual
- Gate PASS Soft `2026-11-28T09:52:46Z` · Soft≠Live · ≠ invent REQ-14 Done / Live Pass
- await OP P4 — do not self-advance
