# STORY-SCR-CAPY-EVM-01 — Network profile SSOT + explorer URL

## Meta
- **Key:** `STORY-SCR-CAPY-EVM-01-network-profile-ssot`
- **Epic:** `EPIC-SCR-CAPY-EVM`
- **Status:** 🟢 Done (P3 2026-10-14T12:12:25Z) · pkg-000023 · gate PASS
- **Depends:** — (Interview locked)
- **Blocks:** EVM-05; explorer field для ссылок (EVM-03/05)
- **Interview SSOT:** [INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md](INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md) · **Q1 = A** (locked 2026-10-14)
- **Execution skill:** `javascript-pro`

## Interview lock (этот story)

| Q | Решение | Следствие для implement |
|---|---------|-------------------------|
| **Q1 = A** | `NETWORK_SCANNER` = human explorer base URL | Читать в config; API сканера сюда не класть |
| | `SCANNER` | Alias → `NETWORK_SCANNER` или deprecate в `.env.example` |

## Зачем простыми словами
RPC и chainId уже переключают сеть. Нужен один понятный ключ для сайта-эксплорера (ссылки в логах/доках), который оператор уже кладёт как `NETWORK_SCANNER`.

## Scope
- `buildConfigFromEnv`: optional `NETWORK_SCANNER` → поле config (напр. `networkScanner` / `explorerBaseUrl`); `http(s)` only; empty → `null`.
- Alias: если задан устаревший `SCANNER` и нет `NETWORK_SCANNER` — принять `SCANNER` (или задокументировать truncate в example only — prefer read-alias).
- `.env.example`: multi-EVM блок (`CAPY_RPC_URL`, `CAPY_CHAIN_ID`, `NETWORK_SCANNER`); пример DogeOS URL без секретов; комментарий что API = `SCANNER_API_*` (EVM-03).
- Unit: present / absent / invalid protocol.

## Acceptance Criteria
- [x] Interview Q1 = A зафиксирован (SSOT)
- [x] `NETWORK_SCANNER` читается config’ом → non-null при валидном URL
- [x] `SCANNER` не остаётся вторым независимым SSOT (alias или убран из example)
- [x] `.env.example` не «только Polygon»
- [x] `env-config` tests green + новые кейсы

## Вне scope
- Fast indexer / `SCANNER_API_*` (EVM-02/03)
- HTML mint (Q6 = A)
- Обязательные кликабельные ссылки в DailyPayments (можно только field; wiring → docs/EVM-05)

## Точки в коде (ожидаемые)
- `packages/core/src/config/build.js`
- `capybara/.env.example`
- `tests/unit/env-config.test.js`

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | `resolveNetworkScanner` | Trim; empty→null; только `http:`/`https:`; иначе ошибка валидации |
| t02 | Alias `SCANNER` | Если `NETWORK_SCANNER` пуст — взять `SCANNER`; оба пусты → null |
| t03 | `buildConfigFromEnv` field | Экспорт поля в config object; re-export если нужно |
| t04 | `.env.example` multi-EVM | RPC, CHAIN_ID, NETWORK_SCANNER; note deprecate SCANNER; без секретов |
| t05 | Unit tests explorer URL | present / absent / invalid / alias-only |

## Validation Gate
- [x] `cd capybara && npm test`
- [x] Unit asserts explorer field
**Validated:** PASS 2026-10-14T12:12:25Z · npm test 185 passing
