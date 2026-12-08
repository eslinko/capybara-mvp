# STORY-SCR-CAPY-JNORM-12 — Residual unbound activity bind

## Meta
- **Key:** `STORY-SCR-CAPY-JNORM-12-residual-unbound-activity-bind`
- **Epic:** `EPIC-SCR-CAPY-JNORM` (backlog only — **name≠create** Nested T)
- **Status:** 🔵 Todo
- **Parent REQ:** [`../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../requirements/16-journal-normalized-columns-user-bind-remigration.md)
- **Architecture:** [`../../architecture/16-journal-normalized-columns-user-bind-remigration/03-remap-remigrate-completeness.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/03-remap-remigrate-completeness.md)
- **Gap:** [`../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md`](../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md) **G-RES-01**
- **Depends:** soft JNORM-09 (columnar/attrs SoT enough to bind Soft≠Live)
- **Blocks:** soft JNORM-13
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-12-08T11:14:34Z`
- **Soft≠Live:** Soft remediate ≠ invent Live Pass / REQ-16 Done

## Scope
- **G-RES-01:** Address activity `gfl_reality` rows with `user_id IS NULL` outside NDJSON remigrate corpus (Soft snapshot **743** in run-summary 20261208).
- Produce Soft strategy Soft≠Live: classify residual (mock OOS vs bindable via from/to/membership vs abandon Soft≠Live) + Soft remediate bindable subset Soft≠Live.
- Soft SQL before/after counts Soft≠Live · honesty residual note Soft≠Live.

## Out of scope
- invent Live Pass · invent Nested T · tip flip · DROP payload (→ JNORM-13)
- Mock corpus remigrate (OOS per ops checklist)

## Verified current state
- Remigrate apply Soft 2026-12-08: activity applied 1084 · residual null `user_id` activity gfl **743** ([`run-summary-20261208-remigrate-journals-normalized-soft.md`](../../run-reports/run-summary-20261208-remigrate-journals-normalized-soft.md)).
- Children column-only view joins on `memberships.user_id` — unbound rows Absent from view Soft≠Live.

## Acceptance Criteria
- [ ] AC-RES-01: Soft classification Soft≠Live of residual null-`user_id` activity gfl (counts Soft Present Soft)
- [ ] AC-RES-02: Soft remediate bindable subset Soft≠Live **or** documented Accept residual with honesty Soft≠Live
- [ ] AC-RES-03: Soft SQL post-count Soft≠Live · Soft≠Live · ≠ invent Live Pass / REQ-16 Done

## Technical solution
1. Soft SQL inventory: residual by entry_type / from_addr / to_addr Soft≠Live.
2. Bind strategy Soft: address→membership (reuse JNORM-07 helpers) or operator map Soft≠Live.
3. Soft apply/update Soft≠Live + honesty note Soft≠Live.

## Точки в коде
- Membership bind: [`membershipBindLookup.js`](../../../../packages/core/src/journals/membershipBindLookup.js)
- Remigrate / Soft SQL ops · gap analysis G-RES-01

## Dependencies
soft JNORM-09 · parallel soft JNORM-10 OK · blocks soft JNORM-13

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | residual-classify-sql | Soft inventory Soft≠Live of 743-class residual |
| t02 | bind-or-accept-residual | Soft remediate or Accept residual honesty Soft≠Live |
| t03 | post-count-honesty | Soft SQL post-count + honesty Soft≠Live |

## Validation Gate
- Soft classification Present Soft · Soft≠Live · name≠create Nested T · ≠ invent Live Pass / REQ-16 Done
