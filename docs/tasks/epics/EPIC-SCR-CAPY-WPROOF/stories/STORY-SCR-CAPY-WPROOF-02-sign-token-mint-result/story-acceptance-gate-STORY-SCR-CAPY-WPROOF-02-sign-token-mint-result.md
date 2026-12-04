# Story acceptance gate — STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result

- **Story:** Unique signToken mint / HTML / `/result` / consume
- **Package:** `pkg-000074-20261124-capy-wproof-02-sign-token-mint-result.yaml`
- **Result:** PASS
- **Date:** 2026-11-24T08:21:45Z

Mint Present: `POST /sign/mint` with `X-Capy-Sign-Mint-Secret` / `CAPY_SIGN_MINT_SECRET` (503 unset · 401 wrong) and `CAPY_PUBLIC_BASE_URL` (HTTPS origin; domain/uri C8). `SignTokenStore` binds 1:1 challengeId; verify-success order consume → `writeOk` → HTML mark. `GET /result` transitions: reject non-terminal; server `ok` precedence; `ok` until `expiresAt`; write-fail → login done + HTML closed + pending→404. `npm test` **474 passing**. Phase 2 Done not claimed. P4/P8 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Signing URL uses unique one-time token; replay/expiry/unknown fail-closed (AC-W09) | PASS |
| HTML closed after challenge consume even if token-mark glitches | PASS |
| /result transitions per arch-00/02 (incl. four gate scenarios from arch-03) | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
