# Story acceptance gate — STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry

- **Story:** Sign page manual address entry (G5)
- **Package:** `pkg-000087-20261125-capy-wproof-07-sign-manual-address-entry.yaml`
- **Result:** PASS
- **Date:** 2026-11-25T15:23:34Z

Editable `#capy-address` on Sign HTML. `POST /sign/{token}/bind-address` rebinds challenge to typed address (idempotent if same). MetaMask account ≠ entered → fail-closed. No product/pool keys on page. Channel A/B encoding / golden hex unchanged. Operator scenario Step 3 + OPERATOR §3a document Tristan/Bastian/Miguel typed path. Live MetaMask Pass **not** invented (REQ-10). `npm test` **519** passing. OPEN=0.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-G5-01: Operator can set address on Sign surface by hand before Connect & Sign | PASS | `#capy-address` · host-sign-manual-address.test.js |
| AC-G5-02: Resulting proof is for the entered address only; account mismatch → fail-closed | PASS | bind-address + mismatch + verify typed |
| AC-G5-03: No product/pool private keys on page (REQ-07/10 invariant) | PASS | page copy + no key material in HTML/JS |
| AC-G5-04: Channel A/B encoding unchanged (REQ-10) | PASS | golden hex · utf8ToHex/buildParams |

## OPEN

0

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
