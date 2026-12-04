# Story acceptance gate — STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert

- **Story:** Durable cast path assert (bootstrap + invite + verify-bind)
- **Package:** `pkg-000104-20261127-capy-pgdur-06-durable-cast-invite-path-assert.yaml`
- **Result:** **PASS** (Soft≠Live · Live cast Residual OK · ≠ invent Live Pass / REQ-12 Done)
- **Date:** 2026-11-27T20:19:13Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **607** passing · alone ≠ Live Pass / REQ-12 Done (AC-P06-05)
- **Disposition:** Live cast Pass **Residual OK** (PGDUR-05 / EDGE-08)

Soft Present: `store_kind` presence · cast-wire Soft unit · FailClosed · REQ/arch/manual honesty. Soft≠Live — unit/docs ≠ invent Live Pass / REQ-12 Done.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-P06-01: Soft unit compose kind=`postgres` when `createClient` Present | **PASS** | pgdur06 Soft unit |
| AC-P06-02: Soft unit inviteHttp + verify-bind use same runtime invite/membership stores | **PASS** | pgdur06 Soft unit + inviteHttp/authHttp source |
| AC-P06-03: `createClient` Absent → FailClosed; bootstrap/invite fail closed | **PASS** | pgdur06 Soft unit |
| AC-P06-04: startup/presence line reports store kind (no secrets) | **PASS** | `describeAuthEnvPresence` · `start.js` · `server.authRuntime` |
| AC-P06-05: Soft≠Live · Live cast evidence Residual OK (≠ invent Pass / REQ-12 Done) | **PASS** (honesty) | manuals + REQ-12 · Residual OK |

## OPEN

0 TASKED · Soft≠Live residual (Live Pass / REQ-12 Done deferred until live evidence) — not TASKED gap.

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```
