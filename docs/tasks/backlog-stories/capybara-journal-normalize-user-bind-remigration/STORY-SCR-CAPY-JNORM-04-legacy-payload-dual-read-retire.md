# STORY-SCR-CAPY-JNORM-04 — Legacy payload dual-read retire gate

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire`
- **Epic:** `EPIC-SCR-CAPY-JNORM`
- **Status:** 🟢 Done Soft≠Live
- **Done Soft≠Live:** `2026-12-05T09:48:26Z`
- **pkg:** `pkg-000126-20261205-capy-jnorm-04-legacy-payload-dual-read-retire`
- **Parent REQ:** [`../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../requirements/16-journal-normalized-columns-user-bind-remigration.md) FR-N06 · AC-N08
- **Architecture:** [`../../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md)
- **Depends:** JNORM-02 · JNORM-03
- **Blocks:** JNORM-05 (soft)
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-12-04T15:27:16Z`
- **Deepened:** `2026-12-04T15:32:04Z` — Technical solution + subtasks Present Soft≠Live · name≠create implement

## Scope
- Document/implement end condition: dual-read OK during transition; readers prefer normalized columns.
- Forbid dual-write blob+columns forever.
- Gate residual or drop full-blob-as-only-SoT after verify (exact DROP timing may stay residual honesty / Unknown until OP).

## Out of scope
- Remigrate rewrite · invent new tables · Live Pass claim · invent DROP SQL body until OP lock

## Verified current state
- Store still payload-centric: `_append` / `upsertNormalized` require `input.payload` object ([`PostgresJournalStore.js`](../../../../packages/core/src/journals/PostgresJournalStore.js) L221–224 · L328–331); DDL `payload jsonb NOT NULL`.
- Dual-read helper [`dualReadPreferColumns.js`](../../../../packages/core/src/journals/dualReadPreferColumns.js) `payloadPreferNormalizedColumns`: starts from `payloadFromRow` (blob clone); overlay only `user_id` | `family_id` | `entry_type` | `recorded_at` | `amount` | `currency`.
- **Code-fact money gap:** DDL has `amount_raw` (not `amount` / `currency`); overlay never maps `amount_raw` → nested `amounts.amount`. Done Soft≠Live **≠** columns-primary money path — follow-up **JNORM-11** (G-READ-01).
- Arch Open / Unknown: DROP timing (arch-16 overview Open Unknown #3).

## Acceptance Criteria
- [x] AC-N08: dual-read end condition documented + enforced (no dual-write forever)
- [ ] Soft≠Live ≠ invent REQ-16 Done from alone

## Technical solution

1. **Transition:** dual-**read** of legacy `payload` allowed while columns incomplete; readers **prefer** normalized columns when Present. **Arch:** [`02-…`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md) legacy · FR-N06.
2. **Forbid dual-write:** writers must not forever write blob+columns in parallel (AC-N08 · overview lock).
3. **Retire gate:** after remigrate verify (JNORM-02) + store bind (JNORM-03), document end condition — deprecate/drop full-blob-as-only-SoT **or** explicit residual. Exact DROP timing = **Unknown** — do not invent DROP migration here.
4. **Honesty:** Soft≠Live — residual doc ≠ invent REQ-16 Done / Live Pass.

## Точки в коде
- `packages/core/src/journals/PostgresJournalStore.js` (append L150–154 blob as-is)
- `packages/core/src/journals/journalListFilter.js`
- Arch: [`../../../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md)
- Overview Unknown #3: [`../../../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md)

## Dependencies
JNORM-02 · JNORM-03

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | dual-read-prefer-columns | Readers prefer columns; payload fallback during transition. **Arch:** [`02-…`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md) · AC-N08 |
| t02 | assert-no-dual-write-forever | Writers: no forever blob+columns dual-write. **Arch:** 02 · FR-N06 |
| t03 | retire-gate-end-condition-doc | Document end condition; DROP timing Unknown until OP. **Arch:** overview Unknown #3 |
| t04 | soft-honesty-blob-not-only-sot | honesty: blob not only SoT after gate Soft≠Live. **Arch:** AC-N08 |

## Validation Gate
-: dual-read prefer columns documented · dual-write forever Absent in write path design
- Soft≠Live ≠ invent DROP Live / REQ-16 Done from alone
- Evidence residual → JNORM-05
