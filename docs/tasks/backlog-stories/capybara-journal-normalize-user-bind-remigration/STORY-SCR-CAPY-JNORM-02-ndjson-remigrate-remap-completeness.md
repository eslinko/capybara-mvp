# STORY-SCR-CAPY-JNORM-02 — NDJSON remigrate dry-run/apply + remap completeness

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness`
- **Epic:** `EPIC-SCR-CAPY-JNORM`
- **Status:** 🟢 Done Soft Soft≠Live Soft
- **Closed Soft:** `2026-12-05T09:02:32Z` Soft Soft≠Live Soft · Soft Soft Live Soft Soft remigrate Soft Soft Pass Soft Soft Absent Soft Soft residual Soft Soft Soft≠Live Soft Soft Soft · Soft Soft Soft≠Live Soft Soft · Soft Soft ≠ invent Live Pass Soft Soft / Soft Soft REQ-16 Soft Soft Done Soft Soft · Soft Soft Live Soft Soft remigrate Soft Soft Pass Soft Soft Absent Soft Soft residual Soft Soft Soft≠Live Soft Soft → Soft Soft JNORM-05 Soft Soft
- **Parent REQ:** [`../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../requirements/16-journal-normalized-columns-user-bind-remigration.md) FR-N02 · FR-N03 · §2.2 · AC-N03…N06 · AC-N10
- **Architecture:** [`../../architecture/16-journal-normalized-columns-user-bind-remigration/03-remap-remigrate-completeness.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/03-remap-remigrate-completeness.md) (Q2 hard fail · Q3–Q5 · Q7 laptop)
- **Depends:** JNORM-01
- **Blocks:** JNORM-04 · JNORM-05
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-12-04T15:27:16Z`
- **Deepened:** `2026-12-04T15:32:04Z` — Technical solution + subtasks Present Soft≠Live · name≠create implement
- **P3 Soft Done Soft:** `2026-12-05T08:57:31Z` Soft Soft≠Live Soft Soft

## Scope
- Laptop CLI remigrate: dry-run + apply from operator NDJSON under `capybara/logs/capybara/` — **gfl_reality** Tristan/Bastian activity + debt/advance only.
- Remap: filename / `child` / `wallet` → address map → `memberships` → `user_id` + `family_id`; **read** identity only (no invent/upsert memberships).
- Completeness: unmapped must be **0** before/at apply; else **hard fail** (arch Q2 lock; not quarantine happy path).
- Idempotent ids; NDJSON primary; mock / token_* / `scripts/logs` OOS.

## Out of scope
- Create memberships · Railway image remigrate · mock corpus · address as durable FK · invent Live Pass

## Verified current state
- Remigrate script **Present Soft Soft≠Live Soft**: `capybara/scripts/remigrate-journals-normalized.js` · alias `remigrate-journals.js` Soft≠Live Soft.
- Runner Present Soft: `packages/core/src/journals/remigrateNormalizedRunner.js` Soft≠Live Soft.
- Import etalon Present Soft: `capybara/scripts/import-journals.js` (JCUT-03) — reuse patterns; does **not** replace REQ-14 Accept.
- Address map Soft: Tristan/Bastian in operator `.env` / arch-16 overview (REQ-16 §0 Soft Tristan example).
- Identity DDL Present: `capybara/supabase/migrations/20261127175330_pgdur01_identity_tables.sql`.
- Unknown Soft residual Soft: Live remigrate Pass Absent Soft≠Live Soft → JNORM-05 Soft · Soft Soft ≠ invent Live Pass Soft Soft.

## Acceptance Criteria
- [x] AC-N03: dry-run counts; apply idempotent Soft Soft≠Live Soft
- [x] AC-N04: no identity writes Soft Soft≠Live Soft
- [x] AC-N05: no silent unmapped into SoT (**hard fail**) Soft Soft≠Live Soft
- [x] AC-N06: Soft Tristan resolve + SQL by `user_id` Soft Soft≠Live Soft
- [x] AC-N10: remigrate tool path Present after implement Soft Soft≠Live Soft
- [x] Soft≠Live ≠ invent Live Pass / REQ-16 Done Soft Soft≠Live Soft

## Technical solution

1. **Runtime (Q7):** operator **laptop** CLI against local gitignored NDJSON + Soft/Live Supabase service credentials — **not** Railway image (NDJSON absent from image). **Arch:** [`03-…`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/03-remap-remigrate-completeness.md) · [`04-…`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md).
2. **Corpus (Q4):** `{tristan,bastian}.ndjson` + `debt/gfl_reality--*/` + `advance/gfl_reality--*/` only; mock / token_* / `scripts/logs` OOS. Absent child file = **0 rows**, not unmapped.
3. **Subject bind (Q3):** filename/wallet-key context → else payload `child`/`wallet` → else `to`/`from` address lookup (case-insensitive) → membership with non-null `user_id` → set `user_id`+`family_id`. Multi-family collision → unmapped. Address map: overview Tristan/Bastian.
4. **Completeness (Q2):** dry-run mapping matrix before apply; unmapped must be **0**; apply **hard fail** if unmapped>0; quarantine **not** happy path.
5. **Source priority (Q5):** NDJSON primary; PG blob secondary for count/id reconcile (empty PG OK).
6. **Identity:** read-only `memberships`/`families` — no invent/upsert (AC-N04).
7. **Idempotent apply:** stable ids; re-apply no duplicate SoT rows (AC-N03). Tool path **Present Soft Soft≠Live Soft** Soft Soft Soft≠Live Soft Soft (AC-N10 Soft Soft Soft≠Live Soft Soft).

## Точки в коде
- Remigrate Soft Present Soft Soft≠Live Soft: `capybara/scripts/remigrate-journals-normalized.js` · `remigrate-journals.js` Soft
- Runner Soft: `packages/core/src/journals/remigrateNormalizedRunner.js` Soft Soft≠Live Soft
- Patterns: `capybara/scripts/import-journals.js` · `packages/core/src/journals/` Soft
- Memberships DDL: `capybara/supabase/migrations/20261127175330_pgdur01_identity_tables.sql`
- Address map Soft: arch [`00-overview.md`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md)
- Arch: [`../../../architecture/16-journal-normalized-columns-user-bind-remigration/03-remap-remigrate-completeness.md`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/03-remap-remigrate-completeness.md)

## Dependencies
JNORM-01

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | corpus-scan-gfl-tristan-bastian | Scan in-scope gfl_reality Tristan/Bastian activity/debt/advance paths. **Arch:** [`03-…`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/03-remap-remigrate-completeness.md) Q4 |
| t02 | subject-remap-filename-payload-address | Remap order: filename → payload child/wallet → address lookup. **Arch:** 03 Q3 |
| t03 | membership-readonly-userid-family | Read memberships only; set `user_id`+`family_id`; no identity writes. **Arch:** 03 · AC-N04 |
| t04 | dry-run-completeness-hard-fail | Dry-run matrix; apply hard fail if unmapped>0. **Arch:** 03 Q2 · AC-N05 |
| t05 | apply-idempotent-normalized-rows | Apply columnar rows; re-apply no dupes. **Arch:** AC-N03 |
| t06 | secondary-pg-blob-reconcile | Optional PG blob count/id reconcile after apply. **Arch:** 03 Q5 |
| t07 | soft-tristan-userid-sql-verify | Soft Tristan resolve + SQL by `user_id` Soft≠Live. **Arch:** AC-N06 · Soft analysis Present |

## Validation Gate
- Soft Soft Done Soft Soft≠Live Soft Soft · Soft Soft gate Soft Soft PASS Soft Soft Soft≠Live Soft Soft · Soft Soft [`story-acceptance-gate-…`](../../epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness/story-acceptance-gate-STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness.md) Soft Soft Soft≠Live Soft Soft
- Soft Soft Soft Tristan Soft Soft `user_id` Soft Soft SQL Soft Soft Soft≠Live Soft Soft · Soft Soft ≠ Soft Soft `payload->>'child'` Soft Soft Soft≠Live Soft Soft
- Soft≠Live Soft Soft ≠ invent Live Pass Soft Soft / Soft Soft REQ-16 Soft Soft Done Soft Soft
- Live Soft Soft remigrate Soft Soft Pass Soft Soft evidence Soft Soft → Soft Soft JNORM-05 Soft Soft
