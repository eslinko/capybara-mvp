# 03 — Runtime, packaging, RLS, verify, residual

**Package:** [`00-overview.md`](./00-overview.md)  
**UTC:** `2026-11-28T08:58:34Z`  
**Interview locks:** Q7 · Q8 · Q9 · Q10 · U4  
**Packaging:** Git ownership ≠ image packaging

## Runtime topology

| Surface | Start | Journal role |
|---------|-------|----------------|
| Production host | `npm start` (REQ-07) | Compose `journalStore`; store-first Actions / MCP |
| CLI | `node cli/capybara.js` | Same store inject for 2/6/7 |
| Import | Operator `scripts/import-journals.js` (target) | One-shot against Live PG |
| Not in scope | Journal worker process; Railway volume for `logs/` |

## Env / secrets

Reuse host Supabase service env (arch-12 / arch-09) — no new `DATABASE_URL` invent for MVP:

| Class | Keys (as-is host) |
|-------|-------------------|
| Supabase URL / service role | `SUPABASE_URL` · `SUPABASE_SERVICE_ROLE_KEY` (or documented alias) |
| Money / mode | Existing CAPY_* for Actions (unchanged by this package) |

Journal FailClosed when durable compose expected but client/store Absent (Q6).  
`/health` must not dump journal payloads or secrets.

## Packaging (Q8)

| Rule | Lock |
|------|------|
| Docker | Continues COPY host + `packages/core` only — **no** `logs/` in image ([`Dockerfile`](../../../Dockerfile)) |
| Volume | **Not required** for journals after cutover (REQ AC-J05) |
| NDJSON | Stays operator-local / gitignored; import from workstation |
| Client dep | `@supabase/supabase-js` already required for Auth — no new `pg` driver |

## RLS posture (Q7 · AC-J07)

| Lock | Value |
|------|-------|
| Goal | Journal (+ related) tables not fully open to anon |
| Posture | Enable RLS; deny `anon` / `authenticated` default; **host uses service_role** (bypass) |
| Out of this arch body | Exact `CREATE POLICY` SQL (implement wave; name ≠ invent here) |
| Rejected | Leave RLS off; invent per-family JWT claim model in this REQ |

## Verify surfaces (Q9 · AC-J06 · AC-J08)

| Surface | Counts as |
|---------|-----------|
| Soft unit | Store-first read + compose inject contracts; `npm test` |
| Live Pass | Import pre/post counts; `debt.summary` / daily last-payment from Postgres; redeploy → history still resolvable |
| Not enough | Soft PGDUR-04 / this arch text alone |

**Evidence target (U4 · name ≠ create until Pass):**  
`capybara/docs/manuals/evidence/live-journals-supabase-cutover-result.md`  
(stable name; utc in header; optional dated archive copy).

## Archive residual (Q10)

After successful import evidence: local `logs/capybara/**` = **archive residual**. Delete not mandatory. Dual-write file+DB **forbidden** as goal. Aligns [`../12-postgres-family-identity-and-journals/04-migration-coexistence-residual.md`](../12-postgres-family-identity-and-journals/04-migration-coexistence-residual.md) with REQ-14 product cutover (import now in scope for **this** REQ).

## Deploy residual honesty

Soft≠Live: Soft adapters Present ≠ invent REQ-14 Accept / Phase 3 Done.  
MCP confirm Phase A/B / advance CatalogAlias → [`../../requirements/15-mcp-live-hardening.md`](../../requirements/15-mcp-live-hardening.md) (OOS here).
