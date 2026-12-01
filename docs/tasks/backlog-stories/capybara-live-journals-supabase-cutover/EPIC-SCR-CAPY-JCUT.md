# EPIC-SCR-CAPY-JCUT — Live journals Supabase cutover

**UTC:** `2026-11-28T09:05:35Z`  
**Parent REQ:** [`../../requirements/14-live-journals-supabase-cutover.md`](../../requirements/14-live-journals-supabase-cutover.md)  
**Architecture:** [`../../architecture/14-live-journals-supabase-cutover/00-overview.md`](../../architecture/14-live-journals-supabase-cutover/00-overview.md)  
**Package:** [`INDEX.md`](./INDEX.md)  
**Phase:** Target State Phase 3 (Live cutover after PGDUR Soft)  
**Deepened:** `2026-12-01T14:35:05Z` — JCUT-06 Postgres list pagination Soft Todo · Soft≠Live

## Goal

Import operator-local NDJSON into Supabase journal tables; inject `journalStore` on host/CLI/MCP; store-first reads; no file SoT; no Railway volume; Live evidence Soft≠Live. Close JCUT-01 Soft residual: PostgREST list truncate via pagination Soft.

## Stories

| # | Key | Title |
|---|-----|-------|
| 01 | JCUT-01 | Store-first journal read + filtered list |
| 02 | JCUT-02 | Host/CLI/MCP journalStore inject + FailClosed |
| 03 | JCUT-03 | Operator NDJSON import idempotent |
| 04 | JCUT-04 | Journal tables RLS service-role |
| 05 | JCUT-05 | Live cutover evidence + redeploy |
| 06 | JCUT-06 | Postgres journal list pagination (PostgREST cap) |

**Order:** `(01 ∥ 03 ∥ 04) → 02` (soft-after 01) → **05** · **06** (after Soft JCUT-01; Soft gate for Live daily last-date correctness).

## Locks

Arch-14 interview locks Q1–Q10 · U1–U4. Soft≠Live. ≠ invent REQ-14 Accept / Phase 3 Done from Soft alone. REQ-15 MCP wire OOS.
