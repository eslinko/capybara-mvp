# STORY-SCR-CAPY-JNORM-05 — Soft≠Live remigrate/normalize evidence honesty

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-05-soft-ne-live-evidence-honesty`
- **Epic:** `EPIC-SCR-CAPY-JNORM`
- **Status:** 🟢 Done Soft≠Live
- **Done Soft≠Live:** `2026-12-05T10:00:43Z`
- **pkg:** `pkg-000127-20261205-capy-jnorm-05-soft-ne-live-evidence-honesty`
- **Parent REQ:** [`../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../requirements/16-journal-normalized-columns-user-bind-remigration.md) AC-N09 · §6 evidence path
- **Architecture:** [`../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md)
- **Depends:** JNORM-01…04
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-12-04T15:27:16Z`
- **Deepened:** `2026-12-04T15:32:04Z` — Technical solution + subtasks Present Soft≠Live · name≠create implement
- **Lock:** Soft≠Live · ≠ invent Live Pass / ≠ invent REQ-16 Done / ≠ invent Phase 3 Done · evidence path name≠create until Pass / residual

## Scope
- Evidence / residual honesty file path under `docs/manuals/evidence/` (name ≠ create until Pass / residual doc wave).
- Explicit Soft≠Live: Soft units / REQ text ≠ REQ-16 Done / Phase 3 Done / invent Live Pass.

## Out of scope
- Claiming JCUT-05 / REQ-14 Accept · MCP Live Pass · invent Phase 3 Done

## Verified current state
- REQ-16 / arch-16 Present; implement Pass evidence **Absent**.
- Analysis Present: `docs/analysis/tristan-statement-2026-11-ndjson-soft-2026-12-04.md` · `docs/analysis/sql-tristan-ledger-queries-2026-12-04.md` — not Live Pass.
- Pipeline Done Soft≠Live (`2026-12-05T10:00:43Z`) · historical tip pkg-000127 · Live Pass / Pass evidence file still Absent Soft≠Live.

## Acceptance Criteria
- [x] AC-N09: honesty checklist Present Soft≠Live (pipeline)
- [x] Soft≠Live explicit in residual / honesty note
- [ ] Evidence path under `docs/manuals/evidence/` Present only after operator Pass wave (or residual doc) — **Absent** Soft≠Live · name≠create

## Technical solution

1. **Verify surfaces (arch-04):** remigrate dry-run counts Soft≠Live · Soft unit store/column helpers ≠ Done alone · operator SQL by `user_id` (AC-N06) · Live Pass / MCP confirm **OOS** → REQ-14/15. **Arch:** [`04-…`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md).
2. **Honesty checklist (AC-N09):** Soft units / this story / REQ text alone ≠ REQ-16 Done / Phase 3 Done / invent Live Pass.
3. **Evidence path:** `docs/manuals/evidence/` named target — **Absent** until operator Pass wave or residual doc (REQ §6 · name ≠ create).
4. **Packaging coexistence:** remigrate stays laptop CLI; NDJSON not in image — unchanged vs arch-14.

## Точки в коде
- Target evidence under `capybara/docs/manuals/evidence/` — **Absent** (name ≠ create)
- Analysis Present: `docs/analysis/tristan-statement-2026-11-ndjson-soft-2026-12-04.md` · `docs/analysis/sql-tristan-ledger-queries-2026-12-04.md`
- Arch: [`../../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md)
- Pipeline: [`../../epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-05-soft-ne-live-evidence-honesty/STORY-SCR-CAPY-JNORM-05-soft-ne-live-evidence-honesty.md`](../../epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-05-soft-ne-live-evidence-honesty/STORY-SCR-CAPY-JNORM-05-soft-ne-live-evidence-honesty.md)

## Dependencies
JNORM-01…04

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | verify-surface-matrix-dryrun-unit-sql | Matrix: dry-run · Soft unit · SQL by `user_id` · Live OOS. **Arch:** [`04-…`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md) verify |
| t02 | soft-ne-live-honesty-checklist | Explicit Soft≠Live checklist AC-N09 (≠ Done / Phase 3 / Live Pass) |
| t03 | evidence-path-residual-or-pass-gate | Evidence under `docs/manuals/evidence/` only after Pass or residual — name≠create. **Arch:** 04 · REQ §6 |

## Validation Gate
- Honesty / residual note Present Soft≠Live after Done Soft≠Live wave
- Soft≠Live explicit · ≠ invent Live Pass / REQ-14 Accept / REQ-16 Done / Phase 3 Done
- Live Pass remains OP wave (not Soft unit alone)
