# EPIC-SCR-CAPY-JNORM — Journal normalize columns + user_id bind + remigration

> **Профиль:** journal-normalize-user-bind-remigration · **Префикс story:** `STORY-SCR-CAPY-JNORM-01..05` Soft  
> **Backlog source:** [EPIC-SCR-CAPY-JNORM.md](../../backlog-stories/capybara-journal-normalize-user-bind-remigration/EPIC-SCR-CAPY-JNORM.md) Soft  
> **Parent REQ:** [`../../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../../requirements/16-journal-normalized-columns-user-bind-remigration.md) Soft  
> **Architecture:** [`../../../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md) Soft  
> **Interview:** [`../../../analysis/zeya888.target-tech-arch-interview-16-journal-normalized-columns-user-bind-remigration-2026-12-04.md`](../../../analysis/zeya888.target-tech-arch-interview-16-journal-normalized-columns-user-bind-remigration-2026-12-04.md) Soft  
> **Active pkg (JNORM-07 Soft Todo Soft Soft≠Live Soft):** `pkg-000129-20261207-capy-jnorm-07-journal-bind-from-tx-address` Soft  
> **Scaffolded JNORM-05:** `2026-12-05T09:51:12Z` Soft · Soft≠Live Soft · await OP P2 Soft  
> **Closed Soft JNORM-04 Soft:** `pkg-000126-20261205-capy-jnorm-04-legacy-payload-dual-read-retire` Soft · Soft Soft P8 Soft Soft Soft≠Live Soft Soft · Soft Soft feat Soft Soft `b7df93b` Soft Soft · Soft Soft test Soft Soft `6094dec` Soft Soft · Soft Soft docs Soft Soft `95aa3b4` Soft Soft Soft≠Live Soft Soft  

## Зачем Soft

Evolve three journal tables Soft from blob SoT Soft to columnar Soft + `family_id`/`user_id` Soft bind Soft; remigrate Soft; writers/list Soft; Soft≠Live Soft honesty Soft. Soft≠Live Soft · Soft ≠ invent Live Pass / REQ-16 Done Soft.

## Stories Soft

| # | Story Soft | Depends Soft | Pipeline Soft | Status Soft |
|---|------------|--------------|---------------|-------------|
| 01 | [JNORM-01 — ALTER journal columns + indexes Soft](stories/STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes/STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md) Soft | Soft PGDUR-01 Soft | `pkg-000123-20261204-capy-jnorm-01-alter-journal-columns-indexes` Soft | 🟢 Done Soft Soft≠Live Soft Soft |
| 02 | [JNORM-02 — NDJSON remigrate Soft](stories/STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness/STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness.md) Soft | JNORM-01 Soft | `pkg-000124-20261205-capy-jnorm-02-ndjson-remigrate-remap-completeness` Soft | 🟢 Done Soft Soft≠Live Soft Soft · Soft Soft Live Soft Soft residual Soft Soft → Soft Soft JNORM-05 Soft Soft |
| 03 | [JNORM-03 — Store/writer user_id bind Soft](stories/STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter/STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md) Soft | soft JNORM-01 Soft | `pkg-000125-20261205-capy-jnorm-03-store-writer-userid-bind-list-filter` Soft | 🟢 Done Soft Soft≠Live Soft Soft · Soft Soft Live Soft Soft MCP Soft Soft residual Soft Soft → Soft Soft JNORM-05 Soft Soft |
| 04 | [JNORM-04 — Legacy payload dual-read retire Soft](stories/STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire/STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md) Soft | JNORM-02 Soft · JNORM-03 Soft | `pkg-000126-20261205-capy-jnorm-04-legacy-payload-dual-read-retire` Soft | 🟢 Done Soft Soft≠Live Soft Soft · Soft Soft P8 Soft Soft Soft≠Live Soft Soft · Soft Soft feat Soft Soft `b7df93b` Soft Soft · Soft Soft test Soft Soft `6094dec` Soft Soft · Soft Soft docs Soft Soft `95aa3b4` Soft Soft Soft≠Live Soft Soft |
| 05 | [JNORM-05 — Soft≠Live evidence honesty Soft](stories/STORY-SCR-CAPY-JNORM-05-soft-ne-live-evidence-honesty/STORY-SCR-CAPY-JNORM-05-soft-ne-live-evidence-honesty.md) Soft | Soft JNORM-01…04 Soft | `pkg-000127-20261205-capy-jnorm-05-soft-ne-live-evidence-honesty` Soft | 🔵 Todo Soft Soft≠Live Soft Soft · Soft Soft scaffolded Soft Soft `2026-12-05T09:51:12Z` Soft Soft Soft≠Live Soft Soft · Soft Soft await Soft Soft OP Soft Soft P2 Soft Soft Soft≠Live Soft Soft |
| 06 | [JNORM-06 — CLI/MCP Supabase key parity Soft](stories/STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity/STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md) Soft | soft JCUT-02 Soft | `pkg-000128-20261206-capy-jnorm-06-cli-mcp-supabase-key-parity` Soft | 🟢 Done Soft Soft≠Live Soft Soft · Soft Soft `2026-12-07T11:01:45Z` Soft Soft |
| 07 | [JNORM-07 — Journal bind from tx address Soft](stories/STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address/STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md) Soft | soft JNORM-06 · JNORM-03 Soft | `pkg-000129-20261207-capy-jnorm-07-journal-bind-from-tx-address` Soft | 🟢 Done Soft Soft≠Live Soft Soft · Soft Soft `2026-12-07T16:39:25Z` Soft Soft · Soft Soft await Soft Soft OP Soft Soft P4 Soft Soft Soft≠Live Soft Soft |

## Epic Goal Soft

- [x] ALTER journal columns + indexes (JNORM-01 Soft) Soft Soft≠Live Soft Soft
- [x] NDJSON remigrate Soft (JNORM-02 Soft) Soft Soft≠Live Soft Soft · Soft Soft Live Soft Soft residual Soft Soft Soft≠Live Soft Soft
- [x] Store/writer `user_id` bind Soft (JNORM-03 Soft) Soft Soft≠Live Soft Soft · Soft Soft Live Soft Soft MCP Soft Soft residual Soft Soft Soft≠Live Soft Soft
- [x] Legacy payload dual-read retire Soft (JNORM-04 Soft) Soft Soft≠Live Soft Soft · Soft Soft P8 Soft Soft Soft≠Live Soft Soft
- [ ] Soft≠Live evidence honesty Soft (JNORM-05 Soft) Soft Soft≠Live Soft Soft · Soft Soft Soft Soft Soft Todo Soft Soft Soft≠Live Soft Soft

## Operator locks Soft

Arch-16 Soft · Soft≠Live Soft · ≠ invent Live Pass / REQ-16 Done Soft / Phase 3 Done Soft from Soft alone Soft.

## Порядок Soft

`01 → (02 ∥ 03) → 04 → 05` Soft Soft≠Live Soft
