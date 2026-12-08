# STORY-SCR-CAPY-JNORM-13 — Child ledger view + payload DROP gate

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-13-child-ledger-view-and-payload-drop-gate`
- **Epic:** `EPIC-SCR-CAPY-JNORM` (backlog only — **name≠create** Nested T until OP P1.3)
- **Status:** 🔵 Todo
- **Parent REQ:** [`../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../requirements/16-journal-normalized-columns-user-bind-remigration.md) AC-N08 · dual-read retire
- **Architecture:** [`../../architecture/16-journal-normalized-columns-user-bind-remigration/05-dual-read-retire-end-condition.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/05-dual-read-retire-end-condition.md)
- **Gap:** [`../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md`](../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md) **G-PROC-01** · draft view §2
- **Depends:** soft JNORM-08…12 · soft JNORM-05 (honesty residual / Pass evidence path)
- **Blocks:** (none Soft — terminal view/DROP gate Soft≠Live)
- **Execution skill:** `javascript-pro` (+ SQL migration Soft≠Live)
- **Materialized:** `2026-12-08T11:14:34Z`
- **Soft≠Live:** Soft migration draft ≠ invent Live Pass / REQ-16 Done / DROP Done without OP go

## Scope
- **G-PROC-01:** Migration Soft Present Soft: `CREATE VIEW public.v_child_ledger_columns` from draft in gap analysis §2 (column-only · children · no `payload`).
- Soft verify Soft≠Live: view money/time/attrs fidelity after JNORM-08/09 Soft≠Live.
- OP gate Soft≠Live for: Live apply view · optional `DROP`/`deprecate` payload · dual-read retire Live Soft≠Live.
- Honesty Soft: Soft≠Live · Soft≠ invent REQ-16 Done / Live Pass; residual evidence via soft JNORM-05.

## Out of scope
- Implementing DROP without OP go · invent Nested T this backlog wave · tip flip
- Re-opening G-MAP/ATTR without soft 08/09 Done Soft

## Verified current state
- Draft SQL Present Soft in gap analysis §2 — **not** Live-applied Soft≠Live.
- Arch-05: DROP timing Unknown until OP Soft≠Live.
- Blockers G-MAP…G-RES listed Soft — must Soft-close before claiming view “full” Soft≠Live.

## Acceptance Criteria
- [ ] AC-VIEW-01: Soft migration Soft Present Soft creating `v_child_ledger_columns` (column-only Soft≠Live)
- [ ] AC-VIEW-02: Soft SQL Soft≠Live: child ledger rows show non-null amount/time for remapped debt/advance Soft≠Live (post 08)
- [ ] AC-VIEW-03: Soft SQL Soft≠Live: attrs Present Soft for residual types Soft≠Live (post 09) **or** documented Accept Soft≠Live
- [ ] AC-PROC-01: OP checklist Soft≠Live for Live view apply + optional DROP payload / dual-read retire Soft≠Live
- [ ] Soft≠Live · ≠ invent Live Pass / REQ-16 Done / DROP Done Soft alone

## Technical solution
1. Add Supabase migration Soft with `CREATE OR REPLACE VIEW` from gap draft Soft≠Live.
2. Soft verify gates AC-VIEW-02/03 Soft≠Live.
3. Docs/ops OP gate Soft≠Live (arch-05 + JNORM-05 honesty).

## Точки в коде
- Gap draft: [`../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md`](../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md) §2
- `capybara/supabase/migrations/` (name≠create until implement)
- Evidence honesty: soft JNORM-05 · [`../../manuals/evidence/jnorm-soft-ne-live-evidence-honesty-residual.md`](../../manuals/evidence/jnorm-soft-ne-live-evidence-honesty-residual.md)

## Dependencies
soft JNORM-08…12 · soft JNORM-05

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | migration-v-child-ledger-columns | CREATE VIEW Soft≠Live from gap draft |
| t02 | soft-sql-fidelity-gate | Soft SQL AC-VIEW-02/03 Soft≠Live |
| t03 | op-drop-retire-checklist | OP gate DROP/dual-read retire Soft≠Live · soft JNORM-05 |

## Validation Gate
- Soft migration + Soft SQL verify Present Soft after implement · Soft≠Live · name≠create Nested T · ≠ invent Live Pass / REQ-16 Done / DROP Done Soft alone
