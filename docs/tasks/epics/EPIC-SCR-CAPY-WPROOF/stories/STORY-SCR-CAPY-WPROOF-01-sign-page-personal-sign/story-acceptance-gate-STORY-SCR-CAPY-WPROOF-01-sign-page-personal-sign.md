# Story acceptance gate — STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign

- **Story:** Minimal sign page + EIP-1193 `personal_sign`
- **Package:** `pkg-000073-20261124-capy-wproof-01-sign-page-personal-sign.yaml`
- **Result:** PASS
- **Date:** 2026-11-24T08:13:13Z

Sign page Present: `host/signHttp.js` serves `GET /sign/{signToken}` HTML bootstrap + `/sign/client.js`. EIP-1193 `personal_sign` encoding via `personalSignEncoding.js` (UTF-8→hex, params `[data, address]`). Verify POST `/auth/verify`; wallet_reject client-event leaves `/result` pending. Account-switch aborts late signatures. Golden hex checked-in. `npm test` **466 passing**. Mint API = WPROOF-02 OOS. Phase 2 Done not claimed. P4/P8 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Page signs exact stored message; host accepts verify for matching EOA (AC-W01) | PASS |
| No product/pool private keys required for login proof (AC-W02) | PASS |
| Reject/cancel/bad signature → no family capabilities (AC-W04) | PASS |
| Golden vector unit: params[0] = checked-in hex constant (arch-01) | PASS |
| Same page usable by both channels later (C15 / AC-W08 prep) | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
