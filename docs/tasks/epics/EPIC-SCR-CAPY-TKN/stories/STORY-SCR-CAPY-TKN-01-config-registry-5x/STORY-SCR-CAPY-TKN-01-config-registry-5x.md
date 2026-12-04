# STORY-SCR-CAPY-TKN-01 — Config + action registry 5x (51/52 scaffold)

## Meta
- **Key:** `STORY-SCR-CAPY-TKN-01-config-registry-5x`
- **Epic:** `EPIC-SCR-CAPY-TKN`
- **Status:** 🟢 Done (P3 2026-10-13T11:13:26Z)
- **Depends:** —
- **Blocks:** TKN-02..05
- **Interview:** [INTERVIEW-CAPY-TKN-51-52-2026-10-12.md](../../../../backlog-stories/capybara-tkn/INTERVIEW-CAPY-TKN-51-52-2026-10-12.md)
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-tkn/STORY-SCR-CAPY-TKN-01-config-registry-5x.md`
- **Package:** `pkg-000018-20261013-capy-tkn-01-registry`

## Зачем простыми словами
Подключить семью действий 51/52 к CLI: deployer в `.env`, для деплоя не требовать ещё не существующий `CAPY_TOKEN_ADDRESS`, зарегистрировать номера в router, голый `5` отклонять с понятной ошибкой.

## Scope
- `.env.example` + config: `DEPLOYER_ADDRESS`, `DEPLOYER_PRIVATE_KEY` (normalize PK ±`0x`).
- Required-keys политика:
  - default (actions 0–4, 52): `CAPY_TOKEN_ADDRESS` по-прежнему required;
  - **action 51:** `CAPY_TOKEN_ADDRESS` **не** required; required: RPC/chain + deployer (+ остальные child/parent keys — сохранить текущий baseline, если не разрывает boot; если bootstrap без token ломает `CapyToken` init — lazy-init token только когда address есть / не для 51).
- `CapybaraActionsManager`: map entries `51`, `52` (stubs ok calling shared later); `executeAction(5)` → Error «use 51 or 52».
- CLI precheck в `cli/capybara.js` при необходимости (парсинг 51/52; wallet precheck **не** как у 1/2/4).
- Unit: config optional token for 51; bare 5 error; deployer normalize.

## Acceptance Criteria
- [x] `DEPLOYER_*` в `.env.example` и читаются config’ом
- [x] `CAPYBARA_ACTION=51` стартует без валидного `CAPY_TOKEN_ADDRESS` (или с пустым/отсутствующим по политике story)
- [x] `CAPYBARA_ACTION=5` → понятная ошибка (не silent / не fallthrough)
- [x] `51` и `52` присутствуют в `getAvailableActions()` / actionMap
- [x] Existing actions 0–4 tests green (token still required for them)

## Вне scope
- Реальный deploy/mint tx (TKN-03/04)
- Journal types (TKN-05)
- HTML mint

## Точки в коде (ожидаемые)
- `packages/core/src/config/build.js` (+ tests `config-exit` / `env-config`)
- `packages/core/src/actions/index.js`
- `cli/capybara.js`
- `capybara/.env.example`

## Task queue (pkg-000018)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-deployer-env-normalize](task-scr-capybara-t01-deployer-env-normalize/README.md) | ✅ Done |
| t02 | [task-scr-capybara-t02-token-optional-action-51](task-scr-capybara-t02-token-optional-action-51/README.md) | ✅ Done |
| t03 | [task-scr-capybara-t03-register-51-52-reject-bare-5](task-scr-capybara-t03-register-51-52-reject-bare-5/README.md) | ✅ Done |
| t04 | [task-scr-capybara-t04-cli-parse-precheck](task-scr-capybara-t04-cli-parse-precheck/README.md) | ✅ Done |
| t05 | [task-scr-capybara-t05-unit-tests-config-registry](task-scr-capybara-t05-unit-tests-config-registry/README.md) | ✅ Done |

## Validation Gate
- [x] `cd capybara && npm test`
- [x] Manual: `CAPYBARA_ACTION=5 …` exits with hint 51|52
**Validated:** PASS 2026-10-13T11:13:26Z · npm test 153 passing  
**Gate stub:** [story-acceptance-gate-STORY-SCR-CAPY-TKN-01-config-registry-5x.md](story-acceptance-gate-STORY-SCR-CAPY-TKN-01-config-registry-5x.md)
