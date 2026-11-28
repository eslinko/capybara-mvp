# Live journals Supabase cutover — Residual

**Label:** **Residual** (not Pass)  
**Story:** `STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy` · **pkg:** `pkg-000117-20261128-capy-jcut-05-live-cutover-evidence-redeploy`  
**Date (UTC):** 2026-11-28T10:12:55Z  
**Pass evidence target (name ≠ create until Pass):** [`live-journals-supabase-cutover-result.md`](./live-journals-supabase-cutover-result.md) — **Absent Soft**

## Disposition

| Claim | State |
|-------|-------|
| Soft JCUT-01…04 (store-first · inject · import Soft · RLS Soft) | **Present** Soft≠Live |
| Soft import dry-run Soft (local NDJSON counts) | **Present Soft** Soft≠Live · `live_pass: false` |
| Live import apply + pre/post row counts | **Absent** Soft residual |
| Live `debt.summary` / daily last-payment from Postgres | **Absent** Soft residual |
| Live Railway redeploy → journals resolvable | **Absent** Soft residual |
| Pass evidence `live-journals-supabase-cutover-result.md` | **Absent** Soft (name ≠ create until Pass) |
| Live Pass / REQ-14 Done / Phase 3 Done | **Not claimed** Soft≠Live |

## Why Residual (disk honesty)

- No on-disk Live host evidence of import apply → Postgres counts → store-first Live read → Railway redeploy resolve for this story.
- Soft unit / Soft dry-run / Soft JCUT-01…04 alone ≠ invent Live Pass (AC-J08 · Soft≠Live).
- Pass file path reserved; creating it Soft alone forbidden.

## Soft code Present (not live proof)

- `scripts/import-journals.js` — Soft dry-run Soft (`Soft_ne_Live: true` · `live_pass: false`)
- `packages/core/src/journals/` — Soft store-first Soft · Soft import Soft · Soft RLS Soft
- `Dockerfile` — no `logs/` COPY · no journal VOLUME Soft (AC-J05 packaging Soft ≠ Live redeploy Pass)
- Soft residual NDJSON: [`../PGDUR-JOURNALS-NDJSON-RESIDUAL.md`](../PGDUR-JOURNALS-NDJSON-RESIDUAL.md)

## Soft dry-run fact (this wave · ≠ Live apply)

Operator Soft dry-run Soft reported local NDJSON read counts Soft (`journalStoreKind: absent` Soft · no Live write Soft). Soft≠Live · ≠ invent Live apply Pass.

## Next (operator)

On Live Railway + Supabase service-role:

1. Import `--apply` + record pre/post journal row counts Soft≠Live  
2. Live `debt.summary` / daily last-payment from Postgres Soft≠Live  
3. Redeploy host; journals still resolvable; confirm no journal volume Soft≠Live  
4. Only then create [`live-journals-supabase-cutover-result.md`](./live-journals-supabase-cutover-result.md) as **Pass** Soft≠Live  

## Honesty

Residual ≠ Accepted · `npm test` ≠ REQ-14 Done · Soft dry-run ≠ Live Pass · no invent Pass.
