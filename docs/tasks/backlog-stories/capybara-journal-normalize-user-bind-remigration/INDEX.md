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
| JNORM-01 | ALTER journal columns + indexes | 🟢 Done Soft≠Live `2026-12-04T15:42:56Z` | PGDUR-01 Soft≠Live |
| JNORM-02 | NDJSON remigrate dry-run/apply + remap completeness | 🟢 Done Soft≠Live `2026-12-05T09:02:32Z` · Live remigrate residual → JNORM-05 | JNORM-01 |
| JNORM-03 | Store/writer `user_id` bind + list filter | 🟢 Done Soft≠Live `2026-12-05T09:36:16Z` · Live MCP residual → JNORM-05 | JNORM-01 · soft JCUT-02 |
| JNORM-04 | Legacy payload dual-read retire gate | 🟢 Done Soft≠Live · P8 Soft≠Live · ≠ invent Live Pass Soft≠Live | JNORM-02 · JNORM-03 |
| JNORM-05 | Soft≠Live remigrate/normalize evidence honesty | 🟢 Done Soft≠Live `2026-12-05T10:00:43Z` · pkg-000127 Soft≠Live · Live Pass / evidence path Absent Soft≠Live | JNORM-01…04 |
| JNORM-06 | CLI/MCP Supabase key parity | 🟢 Done Soft≠Live `2026-12-07T11:01:45Z` · ≠ invent Live Pass / REQ-16 Done · P8 uncommitted Soft≠Live | soft JCUT-02 |
| JNORM-07 | Journal bind from tx address | 🟢 Done Soft≠Live · P6 F-DOC-01 CLOSED `2026-12-07T16:42:41Z` · §Verified synced Soft≠Live | soft JNORM-06 · soft JNORM-03 |
| JNORM-08 | Remigrate mapper amounts / timestamps / tx | 🔵 Todo Soft≠Live · G-MAP-01…03 Soft≠Live | soft JNORM-02 · soft JNORM-07 |
| JNORM-09 | Attrs residual population | 🔵 Todo Soft≠Live · G-ATTR-01 · G-COL-01 Soft≠Live | soft JNORM-08 |
| JNORM-10 | Payload nullable + columns-primary write | 🔵 Todo Soft≠Live · G-DDL-01 Soft≠Live | soft JNORM-09 |
| JNORM-11 | List / projections columns-primary | 🔵 Todo Soft≠Live · G-READ-01 Soft≠Live | soft JNORM-10 |
| JNORM-12 | Residual unbound activity bind | 🔵 Todo Soft≠Live · G-RES-01 Soft≠Live | soft JNORM-09 |
| JNORM-13 | Child ledger view + payload DROP gate | 🔵 Todo Soft≠Live · G-PROC-01 Soft≠Live | soft JNORM-08…12 · soft JNORM-05 |

**Порядок:** `01 → (02 ∥ 03) → 04 → 05` · wire `06 → 07` Soft≠Live · column-only view gaps `08 → 09 → (10 ∥ 12) → 11 → 13` Soft≠Live

**Operator lock:** §Now stays REQ-08 ACL until OP shifts · Soft≠Live · ≠ invent Live Pass / REQ-16 Done from alone · hard fail unmapped (arch Q2) · remigrate laptop CLI · name≠create Nested T for 08…13 until OP P1.3.
