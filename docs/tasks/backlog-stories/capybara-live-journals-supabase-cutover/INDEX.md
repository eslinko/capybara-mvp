# Package INDEX — capybara-live-journals-supabase-cutover

**Epic:** [EPIC-SCR-CAPY-JCUT.md](EPIC-SCR-CAPY-JCUT.md)  
**Parent REQ:** [`../../requirements/14-live-journals-supabase-cutover.md`](../../requirements/14-live-journals-supabase-cutover.md)  
**Architecture:** [`../../architecture/14-live-journals-supabase-cutover/00-overview.md`](../../architecture/14-live-journals-supabase-cutover/00-overview.md)  
**Interview:** [`../../analysis/zeya888.target-tech-arch-interview-14-live-journals-supabase-cutover-2026-11-28.md`](../../analysis/zeya888.target-tech-arch-interview-14-live-journals-supabase-cutover-2026-11-28.md)  
**Materialized:** `2026-11-28T09:05:35Z`  
**Deepened:** `2026-12-01T14:35:05Z` — JCUT-06 pagination Soft Todo + t01–t04 deepened Soft≠Live · prior JCUT-01…05 Soft honesty unchanged · ≠ invent Live Pass / REQ-14 Accept

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| JCUT-01 | Store-first journal read + filtered list | 🟢 Done Soft (P3 2026-11-28T09:40:48Z · pkg-000113 · Soft≠Live) | Soft PGDUR-04 Present |
| JCUT-02 | Host/CLI/MCP journalStore inject + FailClosed | 🟢 Done Soft (P3 2026-11-28T09:52:46Z · pkg-000114 · Soft≠Live) | soft JCUT-01 |
| JCUT-03 | Operator NDJSON import idempotent | 🟢 Done Soft (pkg-000115 · Soft residual) | Soft PGDUR-01 schema |
| JCUT-04 | Journal tables RLS service-role | 🟢 Done Soft (pkg-000116 · Soft residual) | Soft PGDUR-01 |
| JCUT-05 | Live cutover evidence + redeploy | 🟡 Soft Residual (pkg-000117 · Live Pass Absent Soft) | JCUT-01 · JCUT-02 · JCUT-03 · soft JCUT-04 |
| JCUT-06 | Postgres journal list pagination (PostgREST cap) | 🔵 Todo (pkg-000122 · Soft deepened Soft≠Live · Soft Execute rolled back Soft await OP) | Soft JCUT-01 |

**Порядок:** `(01 ∥ 03 ∥ 04) → 02` → **05** · **06** (JCUT-01 Soft residual close; Soft gate before Live Tristan re-payout).

**Operator lock:** §Now stays REQ-08 ACL until OP shifts · Soft≠Live · ≠ invent Live Pass / REQ-14 Accept from Soft alone · REQ-15 OOS.
