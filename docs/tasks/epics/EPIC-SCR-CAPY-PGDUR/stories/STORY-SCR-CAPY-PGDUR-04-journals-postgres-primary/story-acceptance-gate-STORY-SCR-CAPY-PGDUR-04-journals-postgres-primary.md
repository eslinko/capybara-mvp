# Story acceptance gate — STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary

- **Story:** Journals Postgres primary (activity/advance/debt)
- **Package:** `pkg-000101-20261127-capy-pgdur-04-journals-postgres-primary.yaml`
- **Result:** **PASS**
- **Date:** 2026-11-27T18:44:04Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **594** passing · PGDUR-04 harness **6/6**

Activity/advance/debt → Postgres primary via `journalStore` inject + `mode` ∈ {`mock`,`gfl_reality`}; NDJSON archive residual when store Present. Soft≠Live — unit/docs ≠ invent Live Pass / REQ-12 Done · live read → PGDUR-05.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-P04: activity, advance, debt history uses Postgres as primary; mock/reality intact via `mode` | **PASS** | `PostgresJournalStore` · `MemoryJournalStore` · writers inject · harness |
| New writes do not treat NDJSON as sole SoT | **PASS** | `journalStore` Present → postgres path · skip NDJSON file |
| Unit for writer seam; live read proof → PGDUR-05 | **PASS** | `pgdur04-*.test.js` · Soft≠Live honesty · live → PGDUR-05 |
| Docs alone ≠ Done | **PASS** | residual manual + harness honesty · ≠ invent Live Pass |

## OPEN

0 TASKED · Soft≠Live residual (Live read / REQ-12 Done → PGDUR-05) — not TASKED gap.

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```
