# EPIC-SCR-CAPY-SBPORT — Live Supabase Auth port (Phase 2)

> **Parent REQ:** [`../../requirements/09-live-supabase-auth-port.md`](../../requirements/09-live-supabase-auth-port.md) (**Accepted** `2026-11-25`)  
> **Architecture:** [`../../architecture/09-live-supabase-auth-port/00-overview.md`](../../architecture/09-live-supabase-auth-port/00-overview.md)  
> **Proposal:** [`../../analysis/proposal-sbport-stories-2026-11-24.md`](../../analysis/proposal-sbport-stories-2026-11-24.md) (OP approve → materialize)  
> **Package INDEX:** [INDEX.md](INDEX.md)  
> **Roadmap:** [ROADMAP.md](../ROADMAP.md) · Target Phase 2  
> **Materialized:** `2026-11-24T13:41:00Z` · **Live bind Pass:** `2026-11-25T12:46:15Z`

## Goal

Replace residual live Auth port with working `@supabase/supabase-js` Admin create/link after address proof; wire production host to use live port when env Present (no silent memory); package dep into host image; honesty that unit green ≠ invent Pass; live bind proof for REQ-09 Accepted. Not journals DDL, not rebind, not MCP.

## Stories

(SBPORT-01 ∥ SBPORT-03) → SBPORT-02 → SBPORT-04 → SBPORT-05 — see package INDEX.

| Key | Title | Status |
|-----|-------|--------|
| SBPORT-01 | Live `SupabaseAuthPort` Admin create/link | 🟢 Done (pkg-000079 · P3 2026-11-24T14:26:41Z · npm 491) |
| SBPORT-02 | Host config→live; no silent memory | 🟢 Done (pkg-000080 · P3 2026-11-24T14:34:56Z · npm 499) |
| SBPORT-03 | `@supabase/supabase-js` in core + host image | 🟢 Done (pkg-000081 · P3 2026-11-24T14:42:02Z · npm 504) |
| SBPORT-04 | Live proof honesty / AC-S05 gate | 🟢 Done (pkg-000082 · P3 2026-11-24T14:50:14Z) |
| SBPORT-05 | Live Supabase Auth bind proof (REQ-09 Accepted) | 🟢 Done (operator Pass · 2026-11-25T12:46:15Z) |

## Operator / arch locks

| Topic | Decision |
|-------|----------|
| Bind key | `{normalizeAddress(address)}@capybara.local` + metadata.address |
| Link | Admin createUser; duplicate → resolve by email |
| Host | Config Present → live; missing → fail-closed; no silent memory |
| Env | `SUPABASE_URL` · `SUPABASE_SECRET_KEY` (+ `SUPABASE_SERVICE_ROLE_KEY` alias) · `CAPY_BEARER_SECRET` |
| OOS | DDL/journals Phase 3 · rebind · MCP · wallet UI · HTTP route invent |

## Out of epic

REQ-08 ACL gate residual · REQ-10 body (Accepted) · Phase 3 journals · Phase 4 MCP.
