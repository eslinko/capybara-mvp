# STORY-SCR-CAPY-JCUT-06 — Postgres journal list pagination (PostgREST cap)

## Meta
- **Key:** `STORY-SCR-CAPY-JCUT-06-postgres-list-pagination`
- **Epic:** `EPIC-SCR-CAPY-JCUT`
- **Status:** 🔵 Todo Soft≠Live · Execute rolled back Soft≠Live · await OP P3 Soft≠Live · tip pkg-000122 · Live Pass Absent → JCUT-05 · ≠ invent Live Pass / REQ-14 Done
- **Parent REQ:** [`../../requirements/14-live-journals-supabase-cutover.md`](../../requirements/14-live-journals-supabase-cutover.md) FR-J03 · AC-J04 (store-first list completeness)
- **Architecture:** [`../../architecture/14-live-journals-supabase-cutover/01-components-inject-and-read-path.md`](../../architecture/14-live-journals-supabase-cutover/01-components-inject-and-read-path.md) (Q1 · U2 residual: not download-all forever / not silent truncate)
- **Incident evidence (input):** Tristan Live `payout.daily` `period_from=2026-07-19` while local NDJSON last day = `2026-11-11` — root cause residual of JCUT-01 `_listPayloads` `select('*')` without page loop (PostgREST ~1000)
- **Depends:** JCUT-01 Present (`PostgresJournalStore` + `journalListFilter`)
- **Blocks:** Correct Live `readLastLogDate` / daily period when activity rows > ~1000 · soft MCP-11 period completeness
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-12-01T14:35:05Z`
- **Pipeline:** [`../../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination/`](../../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination/) · pkg-000122
- **Scaffolded (PLAN_APPLY):** `2026-12-01T14:35:05Z`
- **Deepened:** `2026-12-01T14:35:05Z` — Technical solution + t01–t04 Todo honesty
- **Execute rollback:** `2026-12-01T15:23:00Z` — await proper Builder Queue Execute Soft≠Live · package INDEX SSOT = Todo Soft≠Live

## Scope
- Paginate `PostgresJournalStore._listPayloads` so `listDebtPayloads` / `listAdvancePayloads` / `listActivityPayloads` return **all** matching rows (page size ≤1000 via `.range`).
- Keep in-process `matchJournalListFilter` coexistence (server-side `.eq` pushdown **OOS** this story).
- Soft unit: mock client >1000 rows → full list; filter mode+child still works.
- Soft≠Live: Soft unit ≠ invent Live Pass / REQ-14 Accept; Live redeploy proof → JCUT-05 residual / OP Live wave.

## Out of scope
- Server-side Postgres filter pushdown (`.eq` on mode/child) — arch U2 follow-up
- Rewriting `actualByDayFromJournal` / `payment.days` split
- NDJSON re-import / deleting erroneous Live runtime pay/day rows (incident ops — separate)
- Host/CLI/MCP inject changes (JCUT-02 Done)
- Invent Live Pass Done / REQ-14 Accept from alone
- Premature Execute outside OP Builder Queue

## Verified current state
- `_listPayloads`: [`PostgresJournalStore.js`](../../../../packages/core/src/journals/PostgresJournalStore.js) pages via `.range` **Present Soft≠Live** (code on disk Soft≠Live; story Status remains Todo Soft≠Live after Execute rollback / await OP).
- filter after fetch: [`journalListFilter.js`](../../../../packages/core/src/journals/journalListFilter.js) — JCUT-01 residual documented
- daily last date: [`ndjsonLogReader.js`](../../../../packages/core/src/daily-payments/ndjsonLogReader.js) `readLastLogDate` → max `type===day'` from `listActivityPayloads({mode,child})`
- local files Tristan/Bastian last day **2026-11-11** Present (`logs/capybara/*.ndjson`) — incomplete import **не** причина Live Jul-19 period
- Soft unit pagination `tests/unit/jcut06-postgres-list-pagination.test.js` **Present Soft≠Live**
- **Data-model honesty:** pagination completeness ≠ G-READ / columns-primary Soft≠Live — list still returns blob-shaped events via `payloadPreferNormalizedColumns`; soft follow-up **JNORM-11**.

## Acceptance Criteria
- [ ] `_listPayloads` pages with `.range` until short page; debt/advance/activity lists complete Soft≠Live (await OP Execute Confirm Soft≠Live)
- [ ] Soft unit: >1000 mock rows → full return; filtered child/mode coexistence Soft≠Live
- [ ] Soft unit documents / asserts truncated single-page baseline ≠ paged result Soft≠Live
- [ ] Soft≠Live · ≠ invent Live Pass / REQ-14 Done · Live redeploy evidence → JCUT-05 / OP Live
- [ ] Soft≠Live honesty: pagination ≠ invent columns-primary list Soft≠Live (→ JNORM-11)

## Technical solution

1. **Page loop (U2 residual close):** in `_listPayloads`, fetch pages of size `PAGE` (≤1000) via `.select('*').range(offset, offset+PAGE-1)`; append rows; stop when `data.length < PAGE`; then apply existing `matchJournalListFilter`.
2. **API surface unchanged:** `listDebtPayloads` / `listAdvancePayloads` / `listActivityPayloads` keep signatures.
3. **Soft unit:** fake supabase client returns chunked pages; assert length and filter; assert single-`select('*')` without range would truncate (document residual closed by loop).
4. **Live:** Soft≠Live — redeploy proof **not** AC invent; gate residual pointer.

## Точки в коде
- [`../../../../packages/core/src/journals/PostgresJournalStore.js`](../../../../packages/core/src/journals/PostgresJournalStore.js) — `_listPayloads`
- [`../../../../packages/core/src/journals/journalListFilter.js`](../../../../packages/core/src/journals/journalListFilter.js) — unchanged contract
- [`../../../../packages/core/src/daily-payments/ndjsonLogReader.js`](../../../../packages/core/src/daily-payments/ndjsonLogReader.js) — consumer (no rewrite required)
- Soft unit: `tests/unit/jcut06-postgres-list-pagination.test.js` (Absent → create in Execute)

## Dependencies
soft JCUT-01 · soft → JNORM-11 (columns-primary list Soft≠Live) · soft MCP-11 (period completeness Soft≠Live)

## Technical subtasks

| ID | Название | Кратко | Status |
|----|----------|--------|--------|
| t01 | page-range-list-payloads | `_listPayloads` `.range` loop. **Arch:** [`01-…`](../../../architecture/14-live-journals-supabase-cutover/01-components-inject-and-read-path.md) Q1/U2 | 🔵 Todo Soft≠Live (code Present Soft≠Live · await OP Confirm) |
| t02 | soft-unit-pagination-gt-1000 | Unit >1000 pages + filter Soft≠Live | 🔵 Todo Soft≠Live (test Present Soft≠Live · await OP Confirm) |
| t03 | soft-truncate-baseline-honesty | assert single-page truncate ≠ paged (JCUT-01 residual) | 🔵 Todo Soft≠Live |
| t04 | soft-ne-live-redeploy-pointer | gate residual: Live redeploy/Pass → JCUT-05 · ≠ invent | 🔵 Todo Soft≠Live |

## Validation Gate
- Soft unit jcut06 Present Soft≠Live · Status Todo Soft≠Live until OP Execute Confirm Soft≠Live
- Live Pass → OP Live / JCUT-05 Soft≠Live · ≠ invent REQ-14 Done · pagination ≠ invent columns-primary Soft≠Live
