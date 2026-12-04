# Story acceptance gate — STORY-SCR-CAPY-PGDUR-03-verified-proof-persist

- **Story:** Persist verified AddressProof
- **Package:** `pkg-000100-20261127-capy-pgdur-03-verified-proof-persist.yaml`
- **Result:** **PASS**
- **Date:** 2026-11-27T18:33:58Z
- **Skill:** javascript-pro
- **OPEN:** 0 TASKED
- **npm test:** **588** passing · PGDUR-03 harness **6/6**

Persist verified AddressProof → `verified_address_proofs` after successful `/auth/verify`; `familyId` optional; ChallengeStore ephemeral. Soft≠Live — unit ≠ invent Live Pass / REQ-12 Done · live survival → PGDUR-05.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-P03: verified proofs persist in Postgres (`verified_address_proofs`) after successful verify | **PASS** | `PostgresVerifiedAddressProofStore` · host `/auth/verify` persist · harness |
| Pending challenges may remain ephemeral (documented; not a defect) | **PASS** | ChallengeStore consume · harness REQ 1A |
| `familyId` optional when membership unknown | **PASS** | null/omit · string when Present · harness |
| Unit coverage; live survival → PGDUR-05 | **PASS** | `pgdur03-*.test.js` · Soft≠Live honesty · live → PGDUR-05 |

## OPEN

0 TASKED · Soft≠Live residual (Live survival / REQ-12 Done → PGDUR-05) — not TASKED gap.

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```
