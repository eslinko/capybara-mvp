# Story acceptance gate — STORY-SCR-CAPY-EDGE-11-connector-cors-auth

- **Story:** Connector CORS on `/auth/challenge|verify`
- **Package:** `pkg-000095-20261127-capy-edge-11-connector-cors-auth.yaml`
- **Result:** **PASS**
- **Date:** 2026-11-27T13:23:08Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **560** passing

Connector CORS allowlist + OPTIONS preflight + fail-closed unknown Origin on `/auth/challenge|verify`. No `*`. Body contracts unchanged. Soft≠Live — Live Connector Pass not invented.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-EDGE-11-01: Allowed Origin ACAO echo (not `*`) | **PASS** | `host/authHttp.js` · harness local + HTTPS |
| AC-EDGE-11-02: OPTIONS 204 · POST,OPTIONS · Content-Type,Accept | **PASS** | OPTIONS both paths |
| AC-EDGE-11-03: Unknown Origin fail-closed | **PASS** | no ACAO · no `*` |
| AC-EDGE-11-04: Soft≠Live honesty | **PASS** | harness honesty · manual |
| AC-EDGE-11-05: challenge/verify body unchanged | **PASS** | body shape keys assert |

## OPEN

0 TASKED · Live Connector Pass residual honesty — not TASKED gap.

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```
