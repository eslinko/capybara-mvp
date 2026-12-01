# STORY-SCR-CAPY-JCUT-06 — Postgres journal list pagination (PostgREST cap)

## Meta
- **Key:** `STORY-SCR-CAPY-JCUT-06-postgres-list-pagination`
- **Epic:** `EPIC-SCR-CAPY-JCUT`
- **Status:** 🟢 Done Soft (P3 `2026-12-01T14:55:46Z` · Soft≠Live · Soft residual Live redeploy/Pass → incident plan · ≠ invent REQ-14 Done / Live Pass Done)
- **Parent REQ:** [`../../requirements/14-live-journals-supabase-cutover.md`](../../requirements/14-live-journals-supabase-cutover.md) FR-J03 · AC-J04 (store-first list completeness)
- **Architecture:** [`../../architecture/14-live-journals-supabase-cutover/01-components-inject-and-read-path.md`](../../architecture/14-live-journals-supabase-cutover/01-components-inject-and-read-path.md) (Q1 · U2 residual: not download-all forever / not silent truncate)
- **Incident evidence (input):** Tristan Live `payout.daily` `period_from=2026-07-19` while local NDJSON last day = `2026-11-11` — root cause Soft residual of JCUT-01 `_listPayloads` `select('*')` without page loop (PostgREST ~1000)
- **Depends:** Soft JCUT-01 Present (`PostgresJournalStore` + `journalListFilter`)
- **Blocks:** Correct Live `readLastLogDate` / daily period when activity rows > ~1000 · incident Tristan re-payout gate
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-12-01T14:35:05Z`
- **Pipeline:** [`../../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination/`](../../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination/) · pkg-000122
- **Scaffolded (PLAN_APPLY):** `2026-12-01T14:35:05Z`
- **Deepened:** `2026-12-01T14:35:05Z` — Technical solution + t01–t04 Soft Todo honesty

## Scope
- Paginate `PostgresJournalStore._listPayloads` so `listDebtPayloads` / `listAdvancePayloads` / `listActivityPayloads` return **all** matching rows Soft (page size ≤1000 via `.range`).
- Keep in-process `matchJournalListFilter` Soft coexistence (server-side `.eq` pushdown **OOS** this story).
- Soft unit: mock client >1000 rows → full list; filter mode+child still works.
- Soft≠Live: Soft unit ≠ invent Live Pass / REQ-14 Accept; Live redeploy proof consumed by incident plan / JCUT-05 residual.

## Out of scope
- Server-side Postgres filter pushdown (`.eq` on mode/child) — arch U2 follow-up
- Rewriting `actualByDayFromJournal` / `payment.days` split
- NDJSON re-import / deleting erroneous Live runtime pay/day rows (incident ops plan)
- Host/CLI/MCP inject changes (JCUT-02 Done Soft)
- Invent Live Pass Done / REQ-14 Accept from Soft alone

## Verified current state
- Soft `_listPayloads`: [`PostgresJournalStore.js`](../../../../packages/core/src/journals/PostgresJournalStore.js) `select('*')` **без** `.range` / loop — PostgREST default page ~1000 truncates silently
- Soft filter after fetch: [`journalListFilter.js`](../../../../packages/core/src/journals/journalListFilter.js) — JCUT-01 Soft residual documented
- Soft daily last date: [`ndjsonLogReader.js`](../../../../packages/core/src/daily-payments/ndjsonLogReader.js) `readLastLogDate` → max `type===day'` from `listActivityPayloads({mode,child})`
- Soft local files Tristan/Bastian last day **2026-11-11** Present (`logs/capybara/*.ndjson`) — incomplete import **не** причина Live Jul-19 period
- Soft unit pagination for `_listPayloads`: **Absent**

## Acceptance Criteria
- [x] `_listPayloads` pages with `.range` until short page Soft; debt/advance/activity lists complete Soft
- [x] Soft unit: >1000 mock rows → full return Soft; filtered child/mode Soft coexistence
- [x] Soft unit documents / asserts truncated single-page baseline ≠ paged result Soft (honesty for JCUT-01 residual close)
- [x] Soft≠Live · Soft unit green Soft · ≠ invent Live Pass / REQ-14 Done · Live redeploy evidence → incident plan / JCUT-05 Soft residual

## Technical solution

1. **Page loop (U2 residual close):** in `_listPayloads`, fetch pages of size `PAGE` (≤1000) via `.select('*').range(offset, offset+PAGE-1)`; append rows; stop when `data.length < PAGE`; then apply existing `matchJournalListFilter`.
2. **API surface unchanged:** `listDebtPayloads` / `listAdvancePayloads` / `listActivityPayloads` keep signatures Soft.
3. **Soft unit:** fake supabase client returns chunked pages; assert length and filter; assert single-`select('*')` without range would truncate Soft (document residual closed by loop).
4. **Live:** Soft≠Live — redeploy + Tristan `readLastLogDate` proof **not** Soft AC invent; gate residual pointer to incident remediation plan.

## Точки в коде
- [`../../../../packages/core/src/journals/PostgresJournalStore.js`](../../../../packages/core/src/journals/PostgresJournalStore.js) — `_listPayloads`
- [`../../../../packages/core/src/journals/journalListFilter.js`](../../../../packages/core/src/journals/journalListFilter.js) — unchanged contract
- [`../../../../packages/core/src/daily-payments/ndjsonLogReader.js`](../../../../packages/core/src/daily-payments/ndjsonLogReader.js) — consumer (no rewrite required Soft)
- Soft unit: `tests/unit/jcut06-postgres-list-pagination.test.js` (Absent → create in Execute)

## Dependencies
Soft: JCUT-01. Hard: —

## Technical subtasks

| ID | Название | Кратко | Status |
|----|----------|--------|--------|
| t01 | page-range-list-payloads | `_listPayloads` `.range` loop Soft. **Arch:** [`01-…`](../../../architecture/14-live-journals-supabase-cutover/01-components-inject-and-read-path.md) Q1/U2 | 🟢 Done Soft |
| t02 | soft-unit-pagination-gt-1000 | Unit >1000 pages + filter Soft≠Live | 🟢 Done Soft |
| t03 | soft-truncate-baseline-honesty | Soft assert single-page truncate ≠ paged Soft (JCUT-01 residual) | 🟢 Done Soft |
| t04 | soft-ne-live-redeploy-pointer | Soft gate residual: Live redeploy/Pass → incident plan · JCUT-05 · ≠ invent | 🟢 Done Soft |

## Validation Gate
- Soft unit jcut06 Present · Soft AC pagination complete Soft≠Live · npm **686** Soft (`2026-12-01T14:55:46Z`)
- Live Pass / Tristan period proof → incident ops plan after Soft Done + redeploy · Soft≠Live · ≠ invent REQ-14 Done
- Soft residual: Live redeploy + Tristan re-payout Soft≠Live · Soft Done ≠ invent Live Pass


- **Closed (P3 Soft):** `2026-12-01T14:55:46Z` · Soft≠Live · Soft residual Live→incident/JCUT-05
