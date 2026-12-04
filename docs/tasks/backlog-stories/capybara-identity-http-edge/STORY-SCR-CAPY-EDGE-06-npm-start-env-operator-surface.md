# STORY-SCR-CAPY-EDGE-06 — Operator surface for `npm start` + `.env`

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-06-npm-start-env-operator-surface`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (P3 2026-11-22T13:09:28Z)
- **Parent REQ:** [`../../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md) §2 Operator manual · AC-I07 · Secrets
- **Architecture:** [`../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md`](../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md) · [`00-overview.md`](../../architecture/08-identity-http-edge-on-host/00-overview.md)
- **Analysis:** [`../../analysis/analysis-arweave-uploader-node-env-startup-2026-11-22.md`](../../analysis/analysis-arweave-uploader-node-env-startup-2026-11-22.md)
- **Depends:** EDGE-05
- **Blocks:** —
- **Execution skill:** `code-documenter`

## Scope
- Update [`../../manuals/IDENTITY-HTTP-EDGE-MANUAL.md`](../../manuals/IDENTITY-HTTP-EDGE-MANUAL.md) §2.1 / §3: host **Present** loads package `.env` via EDGE-05; local start = `npm start` (no `set -a` / `source` dance); keep Railway/platform env note; keep AC-I06 honesty.
- Extend [`.env.example`](../../../../.env.example) with host listen + auth placeholders named in arch (no real secrets): `PORT`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY` (optional alias note for `SUPABASE_SERVICE_ROLE_KEY`), `CAPY_BEARER_SECRET` — alongside existing `CAPY_POOL_ADDRESS` / `PARENT_ADDRESS`.
- Short follow-up note in analysis residual (§6) that EDGE-05/06 close the documented host auto-load gap when Done.

## Out of scope
- Runtime loader implementation (EDGE-05)
- Invent remote identity live Done · REQ-09 / REQ-10 bodies
- Startup diagnostics feature (uploader-style env snapshot) — not this story

## Verified current state
- Manual §2.1 documents **gap** + shell workaround (pre-EDGE-05)
- `.env.example` has pool/parent; **missing** explicit `PORT` / `SUPABASE_*` / `CAPY_BEARER_SECRET` lines
- Analysis residual still states host auto-load as separate task until EDGE-05 Done

## Acceptance Criteria
- [x] Manual §2.1 states host loads `CAPYBARA_DOTENV_PATH` on entry; local flow is `npm start`
- [x] Manual §3 prerequisite matches §2.1 (no “disk `.env` alone insufficient” after EDGE-05 Present)
- [x] `.env.example` documents `PORT` + auth keyMap placeholders (no secrets committed)
- [x] Analysis follow-up note points to EDGE-05/06 when auto-load Present
- [x] Do not claim Phase 2 Done / remote edge PASS from docs alone (AC-I06)

## Точки в коде
- [`../../manuals/IDENTITY-HTTP-EDGE-MANUAL.md`](../../manuals/IDENTITY-HTTP-EDGE-MANUAL.md)
- [`../../../../.env.example`](../../../../.env.example)
- [`../../analysis/analysis-arweave-uploader-node-env-startup-2026-11-22.md`](../../analysis/analysis-arweave-uploader-node-env-startup-2026-11-22.md)

## Dependencies
EDGE-05 (loader Present before rewriting operator text as Present).

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Manual §2.1 / §3 | Present load + `npm start`; drop shell dance as required path |
| t02 | `.env.example` | PORT + SUPABASE_* + CAPY_BEARER_SECRET placeholders |
| t03 | Analysis note | Close residual / link EDGE-05 Done |
| t04 | Honesty | AC-I06; no invent live PASS |

## Validation Gate
- [x] Manual + `.env.example` + analysis note consistent with EDGE-05 Present code; no Phase 2 Done invent (P3 2026-11-22T13:09:28Z)
