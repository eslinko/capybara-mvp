# Story acceptance gate — STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self

- **Story:** Gated `profile.self` probe
- **Package:** `pkg-000069-20261122-capy-edge-03-capability-probe-profile-self.yaml`
- **Result:** PASS
- **Date:** 2026-11-22T11:38:50Z

`GET|POST /v1/capabilities/profile.self` via `host/capabilityProbe.js` on same `npm start`. Order DualAuthGate → CatalogAlias → RoleGate. Unauth → 401 `EAUTH_DUAL_DENY` (AC-I01). Authed membership → minimal role/membership echo; client-claimed role ignored (AC-I02). Not CRUD API. `cd capybara && npm test` → **453 passing**. REQ-09 live Supabase residual. Unit ≠ Phase 2 Done (AC-I06). P4/P8 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Unauthenticated probe → denied (AC-I01) | PASS |
| With valid dual-auth session → RoleGate/CatalogAlias on profile.self (AC-I02) | PASS |
| Client-claimed role ignored | PASS |
| Not a full family CRUD API | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
