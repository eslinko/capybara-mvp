# Story acceptance gate — STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist

- **Story:** Sign POC founder bootstrap assist (G-POC-04)
- **Package:** `pkg-000093-20261126-capy-wproof-09-sign-poc-bootstrap-assist.yaml`
- **Result:** **PASS**
- **Date:** 2026-11-26T10:47:41Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **548** passing

A1 dual-proof bootstrap assist on Sign page: build `{poolProof,parentProof}` from captured proof · Copy bootstrap JSON · optional POST `/auth/bootstrap` · missing-proof / replay fail-closed surface. No founder-only invent · no late pool API. Live Pass **not** invented (AC-P10).

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-P05: Copy bootstrap JSON body from captured proof(s) | **PASS** | `#btn-copy-bootstrap` · `buildBootstrapAssistBody` |
| AC-P06: Optional POST bootstrap from page → `familyId` / error on screen | **PASS** | `#btn-post-bootstrap` · `#bootstrap-result` |
| Same-address path: one proof reused for pool+parent allowed (AUTH-06 / AC-A06) | **PASS** | `poolProof === parentProof` object reuse |
| No second bootstrap invent; replay errors surfaced | **PASS** | missing-proof `EAUTH_BOOTSTRAP_MISSING_PROOF` · HTTP error line surfaces host codes |

## OPEN

0 TASKED · live bootstrap/MetaMask Pass residual honesty (AC-P10) — not TASKED gap.

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
