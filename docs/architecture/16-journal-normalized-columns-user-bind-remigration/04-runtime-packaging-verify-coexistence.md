# 04 — Runtime, packaging, verify, coexistence

**Package:** [`00-overview.md`](./00-overview.md)  
**UTC:** `2026-12-04T15:22:45Z`  
**Interview locks:** Q7 · packaging pack

## Packaging (Git ownership ≠ image packaging)

| Concern | Decision |
|---------|----------|
| Remigrate | Laptop CLI; reads gitignored NDJSON; **not** baked into Railway image |
| Host / MCP / CLI Actions | Image as today; durable `journalStore` needs Supabase URL/key + `createClient` when `gfl_reality` |
| NDJSON in Docker | **Absent** (arch-14) — unchanged |

Method note: remigrate packaging pack = **N/A for image**; script is Git-owned, runs where logs exist.

## Env / FailClosed

- `gfl_reality` without Auth/supabase compose → FailClosed journal ([`composeJournalStore.js`](../../../packages/core/src/journals/composeJournalStore.js)) — explains operator CLI error before normalize.  
- After Accept: write without resolvable `user_id` → FailClosed (AC-N07).  
- **Key parity (JNORM-06 Soft≠Live):** CLI `resolveJournalStoreFromEnv` and host/MCP share one contract via [`withSupabaseKeyAlias`](../../../packages/core/src/supabase/withSupabaseKeyAlias.js): `SUPABASE_SECRET_KEY` if set/non-empty trim, else `SUPABASE_SERVICE_ROLE_KEY`. Soft≠Live · ≠ invent Live Pass.

## Verify surfaces

| Surface | Role |
|---------|------|
| Remigrate dry-run | Mapped/unmapped counts · Soft≠Live |
| Soft unit | Store/column helpers — **≠** Done alone (AC-N09) |
| Operator SQL | Filter by `user_id` without `payload->>'child'` (AC-N06) |
| Live Pass / MCP confirm | OOS → REQ-14/15 |

## Coexistence

| Layer | Relation |
|-------|----------|
| arch-12 | Identity tables + original blob journals |
| arch-14 | Import/inject/store-first; same table **names** |
| This package | ALTER columns + `user_id` bind + NDJSON remigrate completeness |
| NDJSON after remigrate | Archive residual; not primary SoT when store+columns Present |

## RLS

Keep service-role host posture (REQ-14); do not invent anon open policies in this package.
