# Story acceptance gate — STORY-SCR-CAPY-MINT-01-mint-constants-ssot

- **Story:** Mint constants SSOT (address + Polygon RPC + peers)
- **Package:** `pkg-000012-20261012-capy-mint-01-constants.yaml`
- **Result:** PASS
- **Date:** 2026-10-12T10:10:31Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| Файл `capybara/scripts/capybara-mint-config.js` существует | PASS | file on disk; `globalThis.CapyMintConfig` |
| Все обязательные константы объявлены в одном модуле/зоне (адрес + RPC + explorer + decimals + ABI) | PASS | one object: address, RPC, explorer, `TOKEN_DECIMALS`, `MINT_ABI` |
| Нет секретов API-ключа в закоммиченном значении RPC (placeholder или публичный endpoint + комментарий «подставь ключ локально») | PASS | `YOUR_ANKR_API_KEY` placeholder; comment cites 401 on `polygon-rpc.com` |
| Default `CAPY_TOKEN_ADDRESS` совпадает с текущим адресом в `capybara-mint-v2.html` (на момент старта story) | PASS | both `0xFF5053F2bE129c7A1BbcA839a93ebB027e80eF5a` (HTML L404 unchanged) |
| Нет `require("hardhat")` / чтения `artifacts/` в config-файле | PASS | no hardhat / artifacts references |

## Commands (live verification 2026-10-12T10:10:31Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
test -f capybara/scripts/capybara-mint-config.js
cd capybara && npm test
# → 147 passing
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
