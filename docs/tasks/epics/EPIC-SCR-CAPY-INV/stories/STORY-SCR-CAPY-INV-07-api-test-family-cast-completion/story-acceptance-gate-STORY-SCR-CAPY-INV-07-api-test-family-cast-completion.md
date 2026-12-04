# Story acceptance gate — STORY-SCR-CAPY-INV-07-api-test-family-cast-completion

- **Story:** API/test family cast completion (G-POC-05)
- **Package:** `pkg-000094-20261126-capy-inv-07-api-test-family-cast-completion.yaml`
- **Result:** **PASS**
- **Date:** 2026-11-26T10:55:24Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **551** passing

Operator API checklist + mocha harness complete cast invite+accept via Present INV-04/05 after bootstrap fixtures (WPROOF capture doubles). No parallel invite invent · harness ≠ invent live MetaMask / family onboarding Done · G8 Residual acknowledged.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-P07: Documented API sequence and/or host harness completes invite+accept for cast roles after bootstrap | **PASS** | `FAMILY-CAST-API-TEST-CHECKLIST.md` · `inv07-family-cast-completion.test.js` |
| Uses Present INV-04/05 contracts (no parallel invite invent) | **PASS** | `CREATE_INVITE_PATH=/auth/invite` · verify bind path |
| Consumes Bearer/`familyId` from POC capture or test fixtures | **PASS** | Checklist §0 WPROOF buttons · harness fixture Bearer/`FAMILY_ID` |
| Honesty: unit/harness ≠ invent live MetaMask / family onboarding Done | **PASS** | Checklist + scenario §5 · harness honesty it() · G8 Residual |

## OPEN

0 TASKED · live MetaMask / family onboarding Done residual honesty — not TASKED gap.

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
