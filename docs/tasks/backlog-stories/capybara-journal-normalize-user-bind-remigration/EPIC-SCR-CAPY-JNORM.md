# EPIC-SCR-CAPY-JNORM — Journal normalize columns + user_id bind + remigration

**UTC:** `2026-12-04T15:27:16Z`  
**Parent REQ:** [`../../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../../requirements/16-journal-normalized-columns-user-bind-remigration.md)  
**Architecture:** [`../../../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md)  
**Interview:** [`../../../analysis/zeya888.target-tech-arch-interview-16-journal-normalized-columns-user-bind-remigration-2026-12-04.md`](../../../analysis/zeya888.target-tech-arch-interview-16-journal-normalized-columns-user-bind-remigration-2026-12-04.md)  
**Package:** [`INDEX.md`](./INDEX.md)  
**Phase:** Target State Phase 3 (follow-on to PGDUR Soft + JCUT Soft)  
**Materialized:** `2026-12-04T15:27:16Z`

## Goal

Evolve three journal tables from blob SoT to columnar event-ledger with `family_id` + `user_id` bind; remigrate Tristan/Bastian `gfl_reality` NDJSON with hard-fail unmapped; writers/list bind via name→address→membership; end dual-read; Soft≠Live honesty.

## Stories

| # | Key | Title |
|---|-----|-------|
| 01 | JNORM-01 | ALTER journal columns + indexes |
| 02 | JNORM-02 | NDJSON remigrate dry-run/apply + remap completeness |
| 03 | JNORM-03 | Store/writer `user_id` bind + list filter |
| 04 | JNORM-04 | Legacy payload dual-read retire gate |
| 05 | JNORM-05 | Soft≠Live remigrate/normalize evidence honesty |
| 06 | JNORM-06 | CLI/MCP Supabase key parity |
| 07 | JNORM-07 | Journal bind from tx address |
| 08 | JNORM-08 | Remigrate mapper amounts / timestamps / tx (G-MAP-01…03) |
| 09 | JNORM-09 | Attrs residual population (G-ATTR-01 · G-COL-01) |
| 10 | JNORM-10 | Payload nullable + columns-primary write (G-DDL-01) |
| 11 | JNORM-11 | List / projections columns-primary (G-READ-01) |
| 12 | JNORM-12 | Residual unbound activity bind (G-RES-01) |
| 13 | JNORM-13 | Child ledger view + payload DROP gate (G-PROC-01) |

**Order:** `01 → (02 ∥ 03) → 04 → 05` · wire `06 → 07` Soft≠Live · column-only view gaps `08 → 09 → (10 ∥ 12) → 11 → 13` Soft≠Live  
**Gap source Soft:** [`../../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md`](../../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md) Soft≠Live · name≠create Nested T for 08…13 until OP

## Locks

Arch-16 interview locks (Q1 ALTER · Q2 hard fail · Q3–Q5 remap · Q6 name external · Q7 laptop remigrate). Soft≠Live. ≠ invent Live Pass / REQ-16 Done / Phase 3 Done from Soft alone. REQ-15 OOS.
