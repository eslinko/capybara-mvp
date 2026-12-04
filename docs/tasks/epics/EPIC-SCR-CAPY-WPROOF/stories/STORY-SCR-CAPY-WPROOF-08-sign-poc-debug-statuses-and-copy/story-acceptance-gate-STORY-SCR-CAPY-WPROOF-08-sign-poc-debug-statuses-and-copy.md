# Story acceptance gate — STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy

- **Story:** Sign POC debug statuses + Auth + copy (G-POC-01…03)
- **Package:** `pkg-000092-20261126-capy-wproof-08-sign-poc-debug-statuses-and-copy.yaml`
- **Result:** **PASS**
- **Date:** 2026-11-26T10:40:39Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **542** passing

Same-host Sign HTML/client: ordered statuses · `userId`+address on success · copy proof/Bearer/verify JSON · fail status+code · POC residual banner. `/auth/verify` body unchanged (`challengeId`+`signature`). Live MetaMask Pass **not** invented (AC-P10).

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-P01: Ordered statuses bind → connect → sign → verify → outcome | **PASS** | `host/signHttp.js` `#status-steps` + `advanceTo` · unit |
| AC-P02: Success shows `userId` + `address` (Auth user Present signal) | **PASS** | `#out-userid` / `#out-address` · `showSuccessCapture` |
| AC-P03: Copy proof · Copy Bearer · Copy verify JSON without DevTools | **PASS** | `#btn-copy-*` · `__CAPY_LAST_VERIFY__` |
| AC-P04: Fail paths show status + error code on page | **PASS** | `EMISMATCH_ACCOUNT` / `ESIGN_WALLET_REJECT` / Verify failed |
| AC-P08/P09: POC residual label · same host · no product keys | **PASS** | `#poc-banner` · `/sign/client.js` same host |

## OPEN

0 TASKED · live MetaMask Pass residual honesty (AC-P10) — not TASKED gap.

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
