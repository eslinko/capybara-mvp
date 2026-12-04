# STORY-SCR-CAPY-EDGE-06 — Operator surface for `npm start` + `.env`

## Meta
- **Key:** `STORY-SCR-CAPY-EDGE-06-npm-start-env-operator-surface`
- **Epic:** `EPIC-SCR-CAPY-EDGE`
- **Status:** 🟢 Done (P3 2026-11-22T13:09:28Z)
- **Parent REQ:** [`../../../../../requirements/08-identity-http-edge-on-host.md`](../../../../../requirements/08-identity-http-edge-on-host.md) §2 Operator manual · AC-I07 · Secrets
- **Architecture:** [`../../../../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md`](../../../../../architecture/08-identity-http-edge-on-host/03-env-verify-coexistence-residual.md) · [`00-overview.md`](../../../../../architecture/08-identity-http-edge-on-host/00-overview.md)
- **Analysis:** [`../../../../../analysis/analysis-arweave-uploader-node-env-startup-2026-11-22.md`](../../../../../analysis/analysis-arweave-uploader-node-env-startup-2026-11-22.md)
- **Depends:** EDGE-05
- **Blocks:** —
- **Execution skill:** `code-documenter`
- **source:** `backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-06-npm-start-env-operator-surface.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-06-npm-start-env-operator-surface.md`
- **Package:** `pkg-000072-20261122-capy-edge-06-npm-start-env-operator-surface`
- **Scaffolded:** `2026-11-22T13:06:26Z`
- **P3 Done:** `2026-11-22T13:09:28Z`
- **P1.3 picks:** manual §2.1/§3 Present load · `.env.example` PORT+auth · analysis residual close · AC-I06 honesty

## Scope
- Update `docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md` §2.1 / §3: host **Present** loads package `.env` via EDGE-05; local start = `npm start`; keep Railway/platform env note; keep AC-I06 honesty.
- Extend `.env.example` with `PORT`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY` (+ SERVICE_ROLE alias note), `CAPY_BEARER_SECRET`.
- Analysis follow-up that EDGE-05/06 close host auto-load gap.

## Out of scope
- Runtime loader implementation (EDGE-05)
- Invent remote identity live Done · REQ-09 / REQ-10 bodies
- Startup diagnostics feature

## Verified current state (as-of-P3)
- Manual §2.1 **Present** loadHostDotenv / CAPYBARA_DOTENV_PATH · local `npm start`
- `.env.example` PORT + auth placeholders Present
- Analysis §5/§6 Follow-up EDGE-05/06 residual closed
- Phase 2 Done / remote edge **not** claimed (AC-I06)

## Acceptance Criteria
- [x] Manual §2.1 states host loads `CAPYBARA_DOTENV_PATH` on entry; local flow is `npm start`
- [x] Manual §3 prerequisite matches §2.1 (no “disk `.env` alone insufficient” after EDGE-05 Present)
- [x] `.env.example` documents `PORT` + auth keyMap placeholders (no secrets committed)
- [x] Analysis follow-up note points to EDGE-05/06 when auto-load Present
- [x] Do not claim Phase 2 Done / remote edge PASS from docs alone (AC-I06)

## Точки в коде
- `docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md`
- `.env.example`
- `docs/analysis/analysis-arweave-uploader-node-env-startup-2026-11-22.md`

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-manual-21-3 | 🟢 Done |
| t02 | task-scr-capybara-t02-env-example | 🟢 Done |
| t03 | task-scr-capybara-t03-analysis-note | 🟢 Done |
| t04 | task-scr-capybara-t04-honesty | 🟢 Done |

## Validation Gate
- [x] Manual + `.env.example` + analysis note consistent with EDGE-05 Present code; no Phase 2 Done invent (2026-11-22T13:09:28Z)
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-EDGE-06-npm-start-env-operator-surface.md`](./story-acceptance-gate-STORY-SCR-CAPY-EDGE-06-npm-start-env-operator-surface.md) **PASS**
