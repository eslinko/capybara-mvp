# Package INDEX — capybara-live-journals-supabase-cutover

**Epic:** [EPIC-SCR-CAPY-JCUT.md](EPIC-SCR-CAPY-JCUT.md)
**Parent REQ:** [`../../requirements/14-live-journals-supabase-cutover.md`](../../requirements/14-live-journals-supabase-cutover.md)
**Architecture:** [`../../architecture/14-live-journals-supabase-cutover/00-overview.md`](../../architecture/14-live-journals-supabase-cutover/00-overview.md)
**Interview:** [`../../analysis/zeya888.target-tech-arch-interview-14-live-journals-supabase-cutover-2026-11-28.md`](../../analysis/zeya888.target-tech-arch-interview-14-live-journals-supabase-cutover-2026-11-28.md)
**Materialized:** `2026-11-28T09:05:35Z`
**Deepened:** `2026-12-01T14:35:05Z` — JCUT-06 pagination Todo + t01–t04 deepened Soft≠Live · prior JCUT-01…05 honesty unchanged · ≠ invent Live Pass / REQ-14 Accept

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| JCUT-01 | Store-first journal read + filtered list | 🟢 Done (P3 2026-11-28T09:40:48Z · pkg-000113 · Soft≠Live) | PGDUR-04 Present |
| JCUT-02 | Host/CLI/MCP journalStore inject + FailClosed | 🟢 Done (P3 2026-11-28T09:52:46Z · pkg-000114 · Soft≠Live) | soft JCUT-01 |
| JCUT-03 | Operator NDJSON import idempotent | 🟢 Done (pkg-000115 · residual) | PGDUR-01 schema |
| JCUT-04 | Journal tables RLS service-role | 🟢 Done (pkg-000116 · residual) | PGDUR-01 |
| JCUT-05 | Live cutover evidence + redeploy | 🟡 Residual Soft≠Live · process-ready Soft≠Live · await OP Live Pass Soft≠Live · queue #5 Soft≠Live | JCUT-01 · JCUT-02 · JCUT-03 · soft JCUT-04 · soft PGDUR-05 Soft≠Live |
| JCUT-06 | Postgres journal list pagination (PostgREST cap) | 🔵 Todo (pkg-000122 · deepened Soft≠Live · Execute rolled back await OP) | JCUT-01 |

**Порядок:** `(01 ∥ 03 ∥ 04) → 02` → **05** · **06** (JCUT-01 residual close; gate before Live Tristan re-payout).

**Operator lock:** §Now stays REQ-08 ACL until OP shifts · Soft≠Live · ≠ invent Live Pass / REQ-14 Accept from alone · REQ-15 OOS.  
**Residual SSOT Soft≠Live:** [`../../residual-live-pass-queue.md`](../../residual-live-pass-queue.md) Soft≠Live
