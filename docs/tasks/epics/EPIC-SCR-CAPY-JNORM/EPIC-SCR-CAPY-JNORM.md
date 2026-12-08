# EPIC-SCR-CAPY-JNORM — Journal normalize columns + user_id bind + remigration

> **Профиль:** journal-normalize-user-bind-remigration · **Префикс story:** `STORY-SCR-CAPY-JNORM-01..05`
> **Backlog source:** [EPIC-SCR-CAPY-JNORM.md](../../backlog-stories/capybara-journal-normalize-user-bind-remigration/EPIC-SCR-CAPY-JNORM.md)
> **Parent REQ:** [`../../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../../requirements/16-journal-normalized-columns-user-bind-remigration.md)
> **Architecture:** [`../../../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md`](../../../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md)
> **Interview:** [`../../../analysis/zeya888.target-tech-arch-interview-16-journal-normalized-columns-user-bind-remigration-2026-12-04.md`](../../../analysis/zeya888.target-tech-arch-interview-16-journal-normalized-columns-user-bind-remigration-2026-12-04.md)
> **Active pkg (JNORM-07 Todo Soft≠Live):** `pkg-000129-20261207-capy-jnorm-07-journal-bind-from-tx-address`
> **Scaffolded JNORM-05:** `2026-12-05T09:51:12Z` · Soft≠Live · await OP P2
> **Closed JNORM-04:** `pkg-000126-20261205-capy-jnorm-04-legacy-payload-dual-read-retire` · P8 Soft≠Live · feat `b7df93b` · test `6094dec` · docs `95aa3b4` Soft≠Live

## Зачем

Evolve three journal tables from blob SoT to columnar + `family_id`/`user_id` bind; remigrate; writers/list; Soft≠Live honesty. Soft≠Live · ≠ invent Live Pass / REQ-16 Done.

## Stories

| # | Story | Depends | Pipeline | Status |
|---|------------|--------------|---------------|-------------|
| 01 | [JNORM-01 — ALTER journal columns + indexes](stories/STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes/STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md) | PGDUR-01 | `pkg-000123-20261204-capy-jnorm-01-alter-journal-columns-indexes` | 🟢 Done Soft≠Live |
| 02 | [JNORM-02 — NDJSON remigrate](stories/STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness/STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness.md) | JNORM-01 | `pkg-000124-20261205-capy-jnorm-02-ndjson-remigrate-remap-completeness` | 🟢 Done Soft≠Live · Live residual → JNORM-05 |
| 03 | [JNORM-03 — Store/writer user_id bind](stories/STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter/STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md) | soft JNORM-01 | `pkg-000125-20261205-capy-jnorm-03-store-writer-userid-bind-list-filter` | 🟢 Done Soft≠Live · Live MCP residual → JNORM-05 |
| 04 | [JNORM-04 — Legacy payload dual-read retire](stories/STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire/STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md) | JNORM-02 · JNORM-03 | `pkg-000126-20261205-capy-jnorm-04-legacy-payload-dual-read-retire` | 🟢 Done Soft≠Live · P8 Soft≠Live · feat `b7df93b` · test `6094dec` · docs `95aa3b4` Soft≠Live |
| 05 | [JNORM-05 — Soft≠Live evidence honesty](stories/STORY-SCR-CAPY-JNORM-05-soft-ne-live-evidence-honesty/STORY-SCR-CAPY-JNORM-05-soft-ne-live-evidence-honesty.md) | JNORM-01…04 | `pkg-000127-20261205-capy-jnorm-05-soft-ne-live-evidence-honesty` | 🔵 Todo Soft≠Live · scaffolded `2026-12-05T09:51:12Z` Soft≠Live · await OP P2 Soft≠Live |
| 06 | [JNORM-06 — CLI/MCP Supabase key parity](stories/STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity/STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md) | soft JCUT-02 | `pkg-000128-20261206-capy-jnorm-06-cli-mcp-supabase-key-parity` | 🟢 Done Soft≠Live · `2026-12-07T11:01:45Z` |
| 07 | [JNORM-07 — Journal bind from tx address](stories/STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address/STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md) | soft JNORM-06 · JNORM-03 | `pkg-000129-20261207-capy-jnorm-07-journal-bind-from-tx-address` | 🟢 Done Soft≠Live · `2026-12-07T16:39:25Z` · await OP P4 Soft≠Live |

## Epic Goal

- [x] ALTER journal columns + indexes (JNORM-01) Soft≠Live
- [x] NDJSON remigrate (JNORM-02) Soft≠Live · Live residual Soft≠Live
- [x] Store/writer `user_id` bind (JNORM-03) Soft≠Live · Live MCP residual Soft≠Live
- [x] Legacy payload dual-read retire (JNORM-04) Soft≠Live · P8 Soft≠Live
- [ ] Soft≠Live evidence honesty (JNORM-05) Soft≠Live · Todo Soft≠Live

## Operator locks

Arch-16 · Soft≠Live · ≠ invent Live Pass / REQ-16 Done / Phase 3 Done from alone.

## Порядок

`01 → (02 ∥ 03) → 04 → 05` Soft≠Live
