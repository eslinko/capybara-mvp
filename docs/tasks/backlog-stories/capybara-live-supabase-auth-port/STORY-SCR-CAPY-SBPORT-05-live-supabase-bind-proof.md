# STORY-SCR-CAPY-SBPORT-05 — Live Supabase Auth bind proof (REQ-09 Accepted gate)

## Meta
- **Key:** `STORY-SCR-CAPY-SBPORT-05-live-supabase-bind-proof`
- **Epic:** `EPIC-SCR-CAPY-SBPORT`
- **Status:** 🟢 Done (operator live Pass · `2026-11-25T12:46:15Z`) — evidence close; pipeline pkg not required for Accept gate
- **Parent REQ:** [`../../requirements/09-live-supabase-auth-port.md`](../../requirements/09-live-supabase-auth-port.md) · **Accepted** with this Pass
- **Architecture:** [`../../architecture/09-live-supabase-auth-port/03-packaging-verify-deploy-residual.md`](../../architecture/09-live-supabase-auth-port/03-packaging-verify-deploy-residual.md)
- **Depends:** SBPORT-01…04 Done (code + honesty)
- **Execution skill:** `code-documenter` (operator evidence)
- **Drafted:** `2026-11-24T14:53:25Z` · **Closed:** `2026-11-25T12:46:15Z`
- **Evidence:** [`../../manuals/evidence/live-supabase-auth-bind-result.md`](../../manuals/evidence/live-supabase-auth-bind-result.md)

## Scope
- Execute live checklist: Railway + **real** Supabase project + REQ-10 Sign → `POST /auth/verify` → real Auth `userId`.
- Record Pass evidence under `docs/manuals/evidence/`.
- REQ-09 Accepted / Phase 2 Supabase Done claim only with Pass evidence.

## Out of scope
- Re-implement SBPORT-01…03 · invent Pass without live project · MCP · Phase 3 journals · full Phase 2 Done (REQ-08 ACL)

## Verified current state
- Code Present (01…03) · AC-S05 honesty Present (04) · live bind proof **PASS** ([`../../manuals/evidence/live-supabase-auth-bind-result.md`](../../manuals/evidence/live-supabase-auth-bind-result.md))
- Auth `userId` `a3c92563-d575-4b8c-a89a-0f7b717e5274` · address `0xbd9a51792c36d21dc203320d7055ed8e305e41ef` · project `bqtehieerguidfyydhxt.supabase.co`

## Acceptance Criteria
- [x] Live bind Pass evidence Present (Railway + real Supabase + Sign→verify→real `userId`)
- [x] REQ-09 Accepted claimed **only** with Pass evidence (no invent from `npm test`)

## Точки в коде / docs
- Consume: [`LIVE-SUPABASE-AUTH-PORT-HONESTY.md`](../../manuals/LIVE-SUPABASE-AUTH-PORT-HONESTY.md) §2
- Host: `POST /auth/verify` ([`../../../host/authHttp.js`](../../../host/authHttp.js))

## Validation Gate
- [x] Live Pass Present; no false Done from unit alone · Phase 2 full Done **not** claimed (REQ-08 residual)

## Handoff
REQ-09 Accepted · SBPORT epic live-bind closed · next Phase 2 focus = REQ-08 live ACL gate.
