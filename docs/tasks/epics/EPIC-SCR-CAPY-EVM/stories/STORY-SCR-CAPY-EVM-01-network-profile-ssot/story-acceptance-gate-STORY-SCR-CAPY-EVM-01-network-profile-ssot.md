# Story acceptance gate — STORY-SCR-CAPY-EVM-01-network-profile-ssot

- **Story:** Network profile SSOT + explorer URL
- **Package:** `pkg-000023-20261014-capy-evm-01-network-profile-ssot.yaml`
- **Result:** PASS
- **Date:** 2026-10-14T12:12:25Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| Interview Q1 = A зафиксирован (SSOT) | PASS | Interview locked 2026-10-14; field is human URL only |
| `NETWORK_SCANNER` читается config’ом → non-null при валидном URL | PASS | `buildConfigFromEnv` → `networkScanner` |
| `SCANNER` не остаётся вторым независимым SSOT (alias или убран из example) | PASS | alias only when `NETWORK_SCANNER` empty; example comments `SCANNER` as deprecated |
| `.env.example` не «только Polygon» | PASS | DogeOS chain `6281971` + `https://dogeos-testnet.l2scan.co/`; Polygon commented |
| `env-config` tests green + новые кейсы | PASS | present / absent / invalid protocol / alias-only |
| `cd capybara && npm test` | PASS | 185 passing |
| Unit asserts explorer field | PASS | `config.networkScanner`; no `config.scanner` |

`SCANNER_API_*` not implemented. No explorer links wired into DailyPayments. CommonJS kept.

Local note: `artifacts/contracts/CapybaraToken.sol/CapybaraToken.json` is on disk, so the action 51 manager test accepts either `compile first` or the TTY gate. No broadcast.

## Commands (live verification 2026-10-14T12:12:25Z)

```bash
cd capybara && npm test
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```

`npm test`: 185 passing.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
