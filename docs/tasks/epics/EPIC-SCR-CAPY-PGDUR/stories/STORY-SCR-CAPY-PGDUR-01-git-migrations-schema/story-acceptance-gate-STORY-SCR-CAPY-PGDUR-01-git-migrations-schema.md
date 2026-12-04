# Story acceptance gate — STORY-SCR-CAPY-PGDUR-01-git-migrations-schema

- **Story:** Git-owned Postgres migrations (logical schema)
- **Package:** `pkg-000098-20261127-capy-pgdur-01-git-migrations-schema.yaml`
- **Result:** **PASS**
- **Date:** 2026-11-27T17:55:15Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **576** passing · PGDUR-01 harness **4/4**

Seven locked tables under `capybara/supabase/migrations/`. No challenge/bearer/sign_token tables. Apply seam → existing Auth Supabase project family. Soft≠Live — migrations/npm ≠ invent REQ-12 Done / Live Pass.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-M01: seven locked tables under migrations/ | **PASS** | `20261127175330_*.sql` · `20261127175331_*.sql` · unit AC-M01 |
| AC-M02: Supabase Postgres same Auth project family | **PASS** | `supabase/README.md` apply seam |
| AC-M03: no challenge/bearer/sign_token tables | **PASS** | SQL + unit AC-M03 |
| AC-M04: columns traceable + mode | **PASS** | identity/proof columns · `mode mock\|gfl_reality` · unit AC-M04 |
| AC-M05: npm/docs ≠ REQ-12 Done | **PASS** | Soft≠Live README · harness honesty |

## OPEN

0 TASKED · Soft≠Live residual (Live apply / REQ-12 Done not invented) — not TASKED gap.

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```
