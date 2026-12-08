# Package INDEX — capybara-journal-normalize-user-bind-remigration

**Epic:** [EPIC-SCR-CAPY-JNORM.md](EPIC-SCR-CAPY-JNORM.md)  
**Parent REQ:** [`../../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../../requirements/16-journal-normalized-columns-user-bind-remigration.md)  
**Architecture:** [`../../../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md)  
**Interview:** [`../../../analysis/zeya888.target-tech-arch-interview-16-journal-normalized-columns-user-bind-remigration-2026-12-04.md`](../../../analysis/zeya888.target-tech-arch-interview-16-journal-normalized-columns-user-bind-remigration-2026-12-04.md)  
**Materialized:** `2026-12-04T15:27:16Z`  
**Deepened:** `2026-12-04T15:32:04Z` — JNORM-01…05 Nested T Soft≠Live · name≠create implement  
**Wire stories:** `2026-12-06T12:40:50Z` — JNORM-06 key parity · JNORM-07 bind from tx address Soft≠Live · name≠create Nested T · ≠ invent Live Pass / REQ-16 Done  
**Column-only view gaps:** `2026-12-08T11:14:34Z` — JNORM-08…13 Soft≠Live · source [`../../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md`](../../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md) · name≠create Nested T · ≠ invent Live Pass / REQ-16 Done

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| JNORM-01 | ALTER journal columns + indexes | 🟢 Done Soft Soft≠Live Soft Soft `2026-12-04T15:42:56Z` Soft | Soft PGDUR-01 Soft Soft≠Live Soft |
| JNORM-02 | NDJSON remigrate dry-run/apply + remap completeness | 🟢 Done Soft Soft≠Live Soft Soft `2026-12-05T09:02:32Z` Soft · Soft Soft Live Soft Soft remigrate Soft Soft residual Soft Soft → Soft Soft JNORM-05 Soft | JNORM-01 |
| JNORM-03 | Store/writer `user_id` bind + list filter | 🟢 Done Soft Soft≠Live Soft Soft `2026-12-05T09:36:16Z` Soft · Soft Soft Live Soft Soft MCP Soft Soft residual Soft Soft → Soft Soft JNORM-05 Soft | JNORM-01 · soft JCUT-02 |
| JNORM-04 | Legacy payload dual-read retire gate | 🟢 Done Soft Soft≠Live Soft Soft · Soft Soft P8 Soft Soft Soft≠Live Soft Soft · Soft Soft feat Soft Soft `b7df93b` Soft Soft · Soft Soft test Soft Soft `6094dec` Soft Soft · Soft Soft docs Soft Soft `95aa3b4` Soft Soft Soft≠Live Soft Soft | JNORM-02 · JNORM-03 |
| JNORM-05 | Soft≠Live remigrate/normalize evidence honesty | 🔵 Todo Soft Soft≠Live Soft Soft · Soft Soft Materialized Soft Soft Soft≠Live Soft Soft · Soft Soft tip Soft Soft pkg-000127 Soft Soft Soft≠Live Soft Soft · Soft Soft await Soft Soft OP Soft Soft P2 Soft Soft Soft≠Live Soft Soft | JNORM-01…04 |
| JNORM-06 | CLI/MCP Supabase key parity | 🟢 Done Soft≠Live Soft `2026-12-07T11:01:45Z` Soft · Soft Soft ≠ invent Live Pass Soft / Soft Soft REQ-16 Soft Soft Done Soft Soft · Soft Soft P8 Soft Soft uncommitted Soft Soft≠Live Soft Soft | soft JCUT-02 |
| JNORM-07 | Journal bind from tx address | 🟢 Done Soft Soft≠Live Soft Soft · Soft Soft P6 Soft Soft F-DOC-01 Soft Soft CLOSED Soft Soft `2026-12-07T16:42:41Z` Soft Soft · Soft Soft §Verified Soft Soft synced Soft Soft Soft≠Live Soft Soft | soft JNORM-06 · soft JNORM-03 |
| JNORM-08 | Remigrate mapper amounts / timestamps / tx | 🔵 Todo Soft≠Live Soft · Soft Soft G-MAP-01…03 Soft Soft Soft≠Live Soft Soft | soft JNORM-02 · soft JNORM-07 |
| JNORM-09 | Attrs residual population | 🔵 Todo Soft≠Live Soft · Soft Soft G-ATTR-01 · Soft Soft G-COL-01 Soft Soft Soft≠Live Soft Soft | soft JNORM-08 |
| JNORM-10 | Payload nullable + columns-primary write | 🔵 Todo Soft≠Live Soft · Soft Soft G-DDL-01 Soft Soft Soft≠Live Soft Soft | soft JNORM-09 |
| JNORM-11 | List / projections columns-primary | 🔵 Todo Soft≠Live Soft · Soft Soft G-READ-01 Soft Soft Soft≠Live Soft Soft | soft JNORM-10 |
| JNORM-12 | Residual unbound activity bind | 🔵 Todo Soft≠Live Soft · Soft Soft G-RES-01 Soft Soft Soft≠Live Soft Soft | soft JNORM-09 |
| JNORM-13 | Child ledger view + payload DROP gate | 🔵 Todo Soft≠Live Soft · Soft Soft G-PROC-01 Soft Soft Soft≠Live Soft Soft | soft JNORM-08…12 · soft JNORM-05 |

**Порядок:** `01 → (02 ∥ 03) → 04 → 05` · wire `06 → 07` Soft≠Live · column-only view gaps `08 → 09 → (10 ∥ 12) → 11 → 13` Soft≠Live

**Operator lock:** §Now stays REQ-08 ACL until OP shifts · Soft≠Live · ≠ invent Live Pass / REQ-16 Done from Soft alone · hard fail unmapped (arch Q2) · remigrate laptop CLI · name≠create Nested T for 08…13 until OP P1.3.
