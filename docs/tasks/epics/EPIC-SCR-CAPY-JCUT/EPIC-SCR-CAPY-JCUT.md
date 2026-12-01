# EPIC-SCR-CAPY-JCUT — Live journals Supabase cutover (Phase 3)

> **Профиль:** live-journals-supabase-cutover · **Префикс story:** `STORY-SCR-CAPY-JCUT-01..06`  
> **Backlog source:** [EPIC-SCR-CAPY-JCUT.md](../../backlog-stories/capybara-live-journals-supabase-cutover/EPIC-SCR-CAPY-JCUT.md)  
> **Parent REQ:** [`../../../requirements/14-live-journals-supabase-cutover.md`](../../../requirements/14-live-journals-supabase-cutover.md)  
> **Architecture:** [`../../../architecture/14-live-journals-supabase-cutover/00-overview.md`](../../../architecture/14-live-journals-supabase-cutover/00-overview.md)  
> **Interview:** [`../../../analysis/zeya888.target-tech-arch-interview-14-live-journals-supabase-cutover-2026-11-28.md`](../../../analysis/zeya888.target-tech-arch-interview-14-live-journals-supabase-cutover-2026-11-28.md)  
> **JCUT-06 pkg (Todo Soft deepened 2026-12-01T14:35:05Z):** `pkg-000122-20261201-capy-jcut-06-postgres-list-pagination`  
> **Active pkg (JCUT-05 Soft Residual P3 2026-11-28T10:12:55Z):** `pkg-000117-20261128-capy-jcut-05-live-cutover-evidence-redeploy`  
> **Scaffolded JCUT-05:** `2026-11-28T10:09:54Z` · Soft Residual Soft≠Live · await OP P4 · JCUT-06 Soft Todo Soft≠Live

## Зачем

Import operator-local NDJSON into Supabase journal tables; inject `journalStore` on host/CLI/MCP; store-first reads; no file SoT; no Railway volume; Live evidence Soft≠Live. Soft≠Live: Soft unit ≠ invent REQ-14 Accept / Phase 3 Done / Live Pass.

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [JCUT-01 — Store-first journal read + filtered list](stories/STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list/STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md) | Soft PGDUR-04 | pkg-000113 Done Soft | 🟢 Done Soft (P3 2026-11-28T09:40:48Z · Soft≠Live · await OP P4) |
| 02 | [JCUT-02 — Host/CLI/MCP journalStore inject + FailClosed](stories/STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed/STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md) | soft JCUT-01 | pkg-000114 Done Soft | 🟢 Done Soft (P3 2026-11-28T09:52:46Z · Soft≠Live · Soft residual · await OP P4) |
| 03 | [JCUT-03 — Operator NDJSON import idempotent](stories/STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent/STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md) | Soft PGDUR-01 | pkg-000115 Done Soft | 🟢 Done Soft (P3 2026-11-28T10:01:45Z · Soft≠Live · Soft residual · await OP P4) |
| 04 | [JCUT-04 — Journal tables RLS service-role](stories/STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role/STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role.md) | Soft PGDUR-01 | pkg-000116 Done Soft | 🟢 Done Soft (P3 2026-11-28T10:06:52Z · Soft≠Live · Soft residual · await OP P4) |
| 05 | [JCUT-05 — Live cutover evidence + redeploy](stories/STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy/STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy.md) | JCUT-01…03 · soft JCUT-04 | pkg-000117 Soft Residual | 🟡 Soft Residual (P3 2026-11-28T10:12:55Z · Soft AC-J08 PASS Soft · Live Pass Absent Soft · Soft≠Live · await OP P4) |
| 06 | [JCUT-06 — Postgres journal list pagination (PostgREST cap)](stories/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md) | Soft JCUT-01 | pkg-000122 Done Soft | 🟢 Done Soft (P3 `2026-12-01T14:55:46Z` Soft≠Live · Soft residual Live redeploy Soft) |

## Epic Goal

- [x] Store-first journal read + filtered list (JCUT-01) Soft Done Soft≠Live
- [x] Host/CLI/MCP journalStore inject + FailClosed (JCUT-02) Soft Done Soft≠Live
- [ ] Operator NDJSON import idempotent (JCUT-03)
- [x] Journal tables RLS service-role (JCUT-04) Soft Done Soft≠Live
- [ ] Live cutover evidence + redeploy (JCUT-05)
- [x] Postgres journal list pagination (JCUT-06) Soft Done Soft≠Live Soft residual Live

## Operator locks

Arch-14 Q1–Q10 · U1–U4 · Soft≠Live · ≠ invent REQ-14 Accept / Phase 3 Done from Soft alone · REQ-15 MCP wire OOS · Live Pass → JCUT-05 · JCUT-06 Soft Done ≠ invent Live Pass.

## Out of epic

Invent Live Pass from Soft alone · invent REQ-14 Accept · REQ-15 MCP confirm wire · park under EPIC-SCR-CAPY-PGDUR/MCP.

## Порядок

`(01 ∥ 03 ∥ 04) → 02` (soft-after 01) → **05** · **06** (Soft residual close JCUT-01 list truncate Soft≠Live).
