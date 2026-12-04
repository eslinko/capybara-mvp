# Story acceptance gate — STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc

- **Story:** `DOGESTONIA_CONNECTOR_URL` + retire Sign POC
- **Package:** `pkg-000097-20261127-capy-wproof-10-connector-url-retire-sign-poc.yaml`
- **Result:** **PASS**
- **Date:** 2026-11-27T13:37:42Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **572** passing

`DOGESTONIA_CONNECTOR_URL` → `GET /connector/launch` (`mode=platform-auth&platform=capybara`). Default compose retires `/sign/*`. `/auth/challenge|verify` · bootstrap · invite · Bearer kept. Soft≠Live — Live Connector Pass not invented.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-WPROOF-10-01: reads `DOGESTONIA_CONNECTOR_URL` | **PASS** | `connectorLaunch.js` · fail-closed 503 |
| AC-WPROOF-10-02: launch URL mode+platform | **PASS** | harness + `/connector/launch` |
| AC-WPROOF-10-03: `/sign/*` removed/unreachable | **PASS** | default compose · mint → 404 |
| AC-WPROOF-10-04: auth/bootstrap/invite/Bearer remain | **PASS** | challenge→verify Bearer |
| AC-WPROOF-10-05: Soft≠Live docs honesty | **PASS** | manuals · harness honesty |
| AC-WPROOF-10-06: no client mint secrets | **PASS** | Sign UI retired from default |

## OPEN

0 TASKED · Live Connector Pass residual honesty — not TASKED gap.

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```
