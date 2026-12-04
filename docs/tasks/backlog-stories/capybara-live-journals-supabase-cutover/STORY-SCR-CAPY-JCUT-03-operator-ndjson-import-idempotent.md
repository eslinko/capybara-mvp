# STORY-SCR-CAPY-JCUT-03 — Operator NDJSON import idempotent

## Meta
- **Key:** `STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent`
- **Epic:** `EPIC-SCR-CAPY-JCUT`
- **Status:** 🟢 Done Soft (P3 `2026-11-28T10:01:45Z`) · gate PASS Soft · Soft≠Live · Soft residual · await OP P4
- **Parent REQ:** [`../../requirements/14-live-journals-supabase-cutover.md`](../../requirements/14-live-journals-supabase-cutover.md) FR-J01 · AC-J01 · §6
- **Architecture:** [`../../architecture/14-live-journals-supabase-cutover/02-import-contracts-and-idempotency.md`](../../architecture/14-live-journals-supabase-cutover/02-import-contracts-and-idempotency.md) (Q2 · Q3 · Q5 · Q8 · U1 · U3)
- **Depends:** Soft PGDUR-01 schema Present
- **Blocks:** JCUT-05
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-11-28T09:05:35Z`
- **Deepened:** `2026-11-28T09:30:26Z` — Technical solution + subtasks Present; script Absent (name ≠ create)
- **Pipeline:** [`../../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent/`](../../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent/) · pkg-000115
- **Scaffolded (PLAN_APPLY):** `2026-11-28T09:57:11Z`
- **P3 Done Soft:** `2026-11-28T10:01:45Z` · npm 660 · Soft residual Live→JCUT-05

## Scope
- Operator script target: `capybara/scripts/import-journals.js` Soft Present.
- Dry-run + apply from workstation → Live/local Supabase service-role.
- Sources: wallet NDJSON full typed ledger → `activity_journal_entries`; debt/advance scope dirs → own tables; `mode` preserved.
- Idempotent ids: `event_id` or key-field hash by type (+ wallet + mode); re-apply no duplicates.

## Out of scope
- MCP bulk import · bake NDJSON into image · volume · membership/proof import · REQ-15

## Verified current state
- Import tool: **Present Soft** `scripts/import-journals.js` Soft≠Live
- Tables Present Soft; Live journal rows / Live Pass **Absent** → JCUT-05
- Local NDJSON Present gitignored under `logs/capybara/`

## Acceptance Criteria
- [x] AC-J01: idempotent import into three journal tables with mode — **PASS Soft** Soft≠Live
- [x] Dry-run reports counts without write; apply then second apply no dup SoT rows — **PASS Soft** Soft≠Live
- [x] Soft harness and/or documented dry-run; Soft≠Live ≠ invent Live Pass alone — **PASS Soft** · Live → JCUT-05

## Technical solution

1. **Script surface (Q2·Q8·U3):** create `capybara/scripts/import-journals.js` — workstation → Live/local PG; not MCP; no volume.
2. **Source map (Q5):** wallet NDJSON full typed → `activity_journal_entries`; debt/advance dirs → own tables; preserve `mode`.
3. **Idempotent id (Q3·U1):** `event_id` if Present; else key-field hash by type + wallet + mode; JSON-hash fallback.
4. **Dry-run / apply:** dry-run counts only; apply upsert/skip; second apply no duplicate SoT rows.
5. Soft harness or documented re-apply Soft≠Live; Live apply evidence → JCUT-05.

## Точки в коде
- Target: `capybara/scripts/import-journals.js` — **Absent**
- [`../../../../packages/core/src/journals/PostgresJournalStore.js`](../../../../packages/core/src/journals/PostgresJournalStore.js) append*
- Sources: `logs/capybara/**` (operator disk)
- Arch: [`../../../architecture/14-live-journals-supabase-cutover/02-import-contracts-and-idempotency.md`](../../../architecture/14-live-journals-supabase-cutover/02-import-contracts-and-idempotency.md)

## Dependencies
Soft: PGDUR-01

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | import-script-scaffold | Create `scripts/import-journals.js` surface. **Arch:** [`02-…`](../../../architecture/14-live-journals-supabase-cutover/02-import-contracts-and-idempotency.md) U3 |
| t02 | source-map-three-tables | Map wallet/debt/advance NDJSON → tables + mode. **Arch:** 02 Q5 |
| t03 | idempotent-id-hash | event_id / type key-hash / JSON fallback. **Arch:** 02 Q3·U1 |
| t04 | dry-run-apply-loop | Dry-run counts; apply; second apply skip. **Arch:** 02 Q2·Q8 |
| t05 | soft-idempotency-check | Soft harness or documented re-apply Soft≠Live. **Arch:** 00 Q9 |

## Validation Gate
- Dry-run/apply Soft or documented operator path
- Idempotent re-apply Soft check
- Live apply evidence → JCUT-05
