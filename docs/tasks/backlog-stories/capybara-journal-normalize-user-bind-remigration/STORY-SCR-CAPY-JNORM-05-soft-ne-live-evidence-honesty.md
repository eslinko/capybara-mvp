# STORY-SCR-CAPY-JNORM-05 — Soft≠Live remigrate/normalize evidence honesty

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-05-soft-ne-live-evidence-honesty`
- **Epic:** `EPIC-SCR-CAPY-JNORM`
- **Status:** 🔵 Todo
- **Parent REQ:** [`../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../requirements/16-journal-normalized-columns-user-bind-remigration.md) AC-N09 · §6 evidence path
- **Architecture:** [`../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md)
- **Depends:** JNORM-01…04
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-12-04T15:27:16Z`
- **Deepened:** `2026-12-04T15:32:04Z` — Technical solution + subtasks Present Soft≠Live · name≠create implement

## Scope
- Soft evidence / residual honesty file path under `docs/manuals/evidence/` (name ≠ create until Pass / Soft residual doc wave).
- Explicit Soft≠Live: Soft units / REQ text ≠ REQ-16 Done / Phase 3 Done / invent Live Pass.

## Out of scope
- Claiming JCUT-05 / REQ-14 Accept · MCP Live Pass · invent Phase 3 Done

## Verified current state
- REQ-16 / arch-16 Present Soft; implement Pass evidence **Absent**.
- Soft analysis Present: `docs/analysis/tristan-statement-2026-11-ndjson-soft-2026-12-04.md` · `docs/analysis/sql-tristan-ledger-queries-2026-12-04.md` — not Live Pass.

## Acceptance Criteria
- [ ] AC-N09: honesty Present Soft
- [ ] Evidence path Present only after operator Pass wave (or Soft residual doc)
- [ ] Soft≠Live explicit in evidence / residual note

## Technical solution

1. **Verify surfaces (arch-04):** remigrate dry-run counts Soft≠Live · Soft unit store/column helpers ≠ Done alone · operator SQL by `user_id` (AC-N06) · Live Pass / MCP confirm **OOS** → REQ-14/15. **Arch:** [`04-…`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md).
2. **Honesty checklist (AC-N09):** Soft units / this story / REQ text alone ≠ REQ-16 Done / Phase 3 Done / invent Live Pass.
3. **Evidence path:** `docs/manuals/evidence/` named target — **Absent** until operator Pass wave or Soft residual doc (REQ §6 · name ≠ create).
4. **Packaging coexistence:** remigrate stays laptop CLI; NDJSON not in image — unchanged vs arch-14.

## Точки в коде
- Target evidence under `capybara/docs/manuals/evidence/` — **Absent** (name ≠ create)
- Soft analysis Present: `docs/analysis/tristan-statement-2026-11-ndjson-soft-2026-12-04.md` · `docs/analysis/sql-tristan-ledger-queries-2026-12-04.md`
- Arch: [`../../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md)

## Dependencies
JNORM-01…04

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | verify-surface-matrix-dryrun-unit-sql | Matrix: dry-run · Soft unit · SQL by `user_id` · Live OOS. **Arch:** [`04-…`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/04-runtime-packaging-verify-coexistence.md) verify |
| t02 | soft-ne-live-honesty-checklist | Explicit Soft≠Live checklist AC-N09 (Soft ≠ Done / Phase 3 / Live Pass) |
| t03 | evidence-path-residual-or-pass-gate | Evidence under `docs/manuals/evidence/` only after Pass or Soft residual — name≠create. **Arch:** 04 · REQ §6 |

## Validation Gate
- Soft honesty note / residual Present Soft after wave
- Soft≠Live explicit · ≠ invent Live Pass / REQ-14 Accept / REQ-16 Done / Phase 3 Done
- Live Pass remains OP wave (not Soft unit alone)
