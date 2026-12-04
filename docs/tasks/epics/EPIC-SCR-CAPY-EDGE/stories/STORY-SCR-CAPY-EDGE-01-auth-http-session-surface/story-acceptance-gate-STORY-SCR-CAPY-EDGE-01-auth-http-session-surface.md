# Story acceptance gate — STORY-SCR-CAPY-EDGE-01-auth-http-session-surface

- **Story:** Compose identity HTTP + /auth session surface
- **Package:** `pkg-000067-20261122-capy-edge-01-auth-http-session-surface.yaml`
- **Result:** PASS
- **Date:** 2026-11-22T11:26:49Z

`host/authHttp.js` + `createHostServer` compose. Paths `/auth/{challenge,verify,session,logout}`. Env keyMap fail-closed (503) without SUPABASE_*/CAPY_BEARER_SECRET; `GET /health` stays open no secret leak. Full Bearer flow under unit harness. `cd capybara && npm test` → **439 passing**. DualAuthGate probe / live Supabase = EDGE-03 / REQ-09 OOS. Unit ≠ Phase 2 Done (AC-I06). P4/P8 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| /auth challenge → verify → Bearer session → logout under test (AC-I03) | PASS |
| GET /health still 200 minimal ok; no env/secret leak (AC-I05) | PASS |
| Missing required auth env classes → fail-closed for identity ops | PASS |
| Same process as npm start (no second service) | PASS |
| Unit/harness green; do not claim Phase 2 Done from unit alone | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
