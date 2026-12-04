# STORY-SCR-CAPY-JCUT-03 — Operator NDJSON import idempotent

## Meta
- **Key:** `STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent`
- **Epic:** `EPIC-SCR-CAPY-JCUT`
- **Status:** 🟢 Done Soft (P3 `2026-11-28T10:01:45Z`) · gate PASS Soft · Soft≠Live · Soft residual · await OP P4
- **Parent REQ:** [`../../../../../requirements/14-live-journals-supabase-cutover.md`](../../../../../requirements/14-live-journals-supabase-cutover.md) FR-J01 · AC-J01 · §6
- **Architecture:** [`../../../../../architecture/14-live-journals-supabase-cutover/02-import-contracts-and-idempotency.md`](../../../../../architecture/14-live-journals-supabase-cutover/02-import-contracts-and-idempotency.md) (Q2 · Q3 · Q5 · Q8 · U1 · U3)
- **Depends:** Soft PGDUR-01 schema Present
- **Blocks:** JCUT-05
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md`
- **Package:** `pkg-000115-20261128-capy-jcut-03-operator-ndjson-import-idempotent`
- **Scaffolded:** `2026-11-28T09:57:11Z`
- **Lock:** Soft≠Live · idempotent import · dry-run/apply · Soft harness Soft≠Live · ≠ invent REQ-14 Done / Live Pass / Phase 3 Done · Live apply → JCUT-05

## Scope
- Operator script target: `capybara/scripts/import-journals.js` (name ≠ create until implement).
- Dry-run + apply from workstation → Live/local Supabase service-role.
- Sources: wallet NDJSON full typed ledger → `activity_journal_entries`; debt/advance scope dirs → own tables; `mode` preserved.
- Idempotent ids: `event_id` or key-field hash by type (+ wallet + mode); re-apply no duplicates.

## Out of scope
- MCP bulk import · bake NDJSON into image · volume · membership/proof import · REQ-15

## Verified current state (Code Facts)
- Import tool: **Present Soft** `scripts/import-journals.js` Soft≠Live
- Soft `importJournalId` · `importJournalsRunner` · jcut03 Soft≠Live
- Soft `PostgresJournalStore.append*` Present Soft≠Live (+ EJOURNAL_DUPLICATE Soft)
- Local NDJSON Present gitignored under `logs/capybara/` Soft
- Live apply / Live Pass: **Absent** → JCUT-05

## Acceptance Criteria
- [ ] AC-J01: idempotent import into three journal tables with mode
- [ ] Dry-run reports counts without write; apply then second apply no dup SoT rows
- [ ] Soft harness and/or documented dry-run; Soft≠Live ≠ invent Live Pass alone

## Точки в коде
- Target: `capybara/scripts/import-journals.js` — **Absent**
- `packages/core/src/journals/PostgresJournalStore.js` append*
- Sources: `logs/capybara/**` (operator disk)

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-import-script-scaffold | 🔵 Todo |
| t02 | task-scr-capybara-t02-source-map-three-tables | 🔵 Todo |
| t03 | task-scr-capybara-t03-idempotent-id-hash | 🔵 Todo |
| t04 | task-scr-capybara-t04-dry-run-apply-loop | 🔵 Todo |
| t05 | task-scr-capybara-t05-soft-idempotency-check | 🔵 Todo |

## Validation Gate
- [ ] t01–t05 Done · Soft AC PASS Soft≠Live · ≠ invent REQ-14 Done
- Dry-run/apply Soft or documented operator path
- Idempotent re-apply Soft check
- Live apply evidence → JCUT-05
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md`](./story-acceptance-gate-STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md) **PENDING**

## Handoff
P1.3 PLAN_APPLY `2026-11-28T09:57:11Z` · tip pkg-000115 · gate PENDING · Soft≠Live · await OP P2. No invent Live Pass this fence.
