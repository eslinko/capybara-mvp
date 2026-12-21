## Task workspace — `task-scr-capybara-t01-local-mock-repay-amount-backfill`

- Story: [`../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`](../STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done · P3 `2026-12-21T11:05:42Z`
**Wave:** `pkg-000215-20261221-capy-mhard-15-local-mock-debt-repay-journal-revalidate`
**Skill declared:** javascript-pro
**Decision Ref:** Nested T t01 · AC-H15-01
**Scaffolded:** `2026-12-21T11:00:53Z`
---

## Task: runtime — local mock `55322` repay `amount_raw` backfill

### Purpose
On local `55322`, any mock `kind=repay` rows with `amount_raw NULL` and a live linked `posting.amount_raw` get that posting amount. `gfl_reality` rows are not changed. If no such NULL row remains, record no-op and do not mutate filled amounts (AC-H15-01).

### Code Facts
- Materialize read @ story L38–39: two mock repay ids with `amount_raw=100000000` · no NULL `kind=repay` on that read
- DDL repay requires `posting_id`: [`20261210161530_lpost01_empty_ledger_tables.sql`](../../../../../../../supabase/migrations/20261210161530_lpost01_empty_ledger_tables.sql) L124
- LPOST-15 mapper **Present** post-execute: [`section4JournalRead.js`](../../../../../../../packages/core/src/journals/section4JournalRead.js) L18 `repay: 'repay-settled'`

### AC/DoD
- [x] AC-H15-01: backfill only local mock `55322`, only `repay` with NULL and live posting; `gfl_reality` rows not changed. If no such NULL row remains, record no-op and do not mutate filled amounts

### Where to change (execute)
- Local Postgres `55322` scoped UPDATE or operator SQL log · **≠** prod · **≠** `gfl_reality`

### Verification
```bash
# read-only precheck + postcheck on local 55322 (execute wave)
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
```