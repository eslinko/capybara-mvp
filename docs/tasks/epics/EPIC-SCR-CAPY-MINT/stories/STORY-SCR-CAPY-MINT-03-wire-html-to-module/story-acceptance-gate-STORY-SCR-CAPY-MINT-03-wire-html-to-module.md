# Story acceptance gate — STORY-SCR-CAPY-MINT-03-wire-html-to-module

- **Story:** Wire HTML to mint module (фронт остаётся)
- **Package:** `pkg-000014-20261012-capy-mint-03-wire.yaml`
- **Result:** PASS
- **Date:** 2026-10-12T10:28:20Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| В HTML нет второго `const CONTRACT_ADDRESS = "0x…"` / дубля адреса вне отображения из config | PASS | no `CONTRACT_ADDRESS` / `0xFF5053` in HTML; `#contractAddress` filled from config |
| Inline mint submit-логика удалена; логика в `capybara-mint.js` | PASS | no `JsonRpcProvider` / `contract.mint` in HTML; `runCapyMint` + `bindCapyMintPage` |
| Script tags: ethers + config + mint (порядок корректен) | PASS | ethers@6.10.0 → `capybara-mint-config.js` → `capybara-mint.js` |
| Info-box показывает тот же адрес, что `CAPY_TOKEN_ADDRESS` в config | PASS | browser textContent `0xFF5053F2bE129c7A1BbcA839a93ebB027e80eF5a` |
| Submit по-прежнему вызывает `mint` на задеплоенном адресе (реальная доэммиссия, не mock) | PASS | `bindCapyMintPage` → `runCapyMint` → `contract.mint` on `CAPY_TOKEN_ADDRESS` |
| `deploy.js` / `delpoy-family-token.js` не изменены | PASS | this wave edited HTML + `capybara-mint.js` only |

## Commands (live verification 2026-10-12T10:28:20Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
# → 147 passing
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
