## Task workspace — `task-scr-capybara-t07-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md)
- Prerequisite: t01–t06 (all implementation + unit tests)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done  
**Wave:** `pkg-000001-20260630-capy-00-infra`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-00-infra-router-env-token.md`](../STORY-SCR-CAPY-00-infra-router-env-token.md) — all Acceptance Criteria  
**Template:** [`story-acceptance-gate-template.md`](../../../../../../../../../../docs/methodology/Zeya888-builder-queue/templates/story-acceptance-gate-template.md)  
---

## Task: verify — story acceptance gate STORY-SCR-CAPY-00

### Цель
Live verification всех 7 AC story; заполнить story acceptance gate artifact; подтвердить offline test suite green.

### Почему это важно
Story gate — обязательный финальный task в pkg; закрывает волну CAPY-00 перед CAPY-01 backlog intake.

### Факты из кода
- Gate template: [`docs/methodology/Zeya888-builder-queue/templates/story-acceptance-gate-template.md`](../../../../../../../../../../docs/methodology/Zeya888-builder-queue/templates/story-acceptance-gate-template.md)
- Verify CLI: `python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify`
- Tests: `npm run test:unit` from workspace root

### Gap / Проблема
Gate file `story-acceptance-gate-STORY-SCR-CAPY-00-infra-router-env-token.md` **не существует** (создаётся после live run).

### AC/DoD
- [ ] (P0) Live run: `npm run test:unit` — all capybara tests PASS.
- [ ] (P0) Live run: `builder_resolve_queue.py --project scripts --verify` — ok.
- [ ] (P0) Create gate file with AC checklist **verbatim** from pipeline story (7 items).
- [ ] (P0) Gate `Date:` from `--print-utc-now` **after** live verify (not at scaffold).
- [ ] (P0) Each AC row: PASS + evidence (file path or test name).
- [ ] (P1) `--verify --check-dates` before marking story Done.

### Где менять код
- Output: [`../story-acceptance-gate-STORY-SCR-CAPY-00-infra-router-env-token.md`](../story-acceptance-gate-STORY-SCR-CAPY-00-infra-router-env-token.md) (new at execution)

### Out of scope
- New feature code (only verification artifacts)
- CAPY-01/02 scope

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --print-utc-now
npm run test:unit
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify --check-dates
test -f capybara/docs/tasks/epics/EPIC-SCR-01-capybara/stories/STORY-SCR-CAPY-00-infra-router-env-token/story-acceptance-gate-STORY-SCR-CAPY-00-infra-router-env-token.md
```

### Story AC checklist (verbatim — fill at gate)

| AC | Status | Evidence |
|----|--------|----------|
| `scripts/capybara.env` загружается через Capybara env-loader; отсутствие required-ключа → понятная ошибка и ненулевой exit | PASS | `env-config.test.js`, `config/build.js` |
| Provider строится из `CAPY_RPC_URL`; при расхождении `chainId` с `CAPY_CHAIN_ID` — warning в лог, не падение | PASS | `provider.test.js` |
| ERC20-обёртка читает `balanceOf`/`decimals`/`symbol` $CAPY по `CAPY_TOKEN_ADDRESS` | PASS | `capy-token.test.js` |
| Реестр кошельков резолвит `tristan`/`bastian` в `{address, privateKey}` и `parent` в `{address}`; неизвестное имя → ошибка | PASS | `wallet-registry.test.js` |
| Приватные ключи **не** логируются (маскирование как в EthersUtils.getSigner) | PASS | `maskPrivateKey` in ProviderFactory |
| `CAPYBARA_ACTION=<n>` роутит в action-handler; неизвестный action → ошибка со списком доступных | PASS | `router.test.js` |
| Покрыто offline-тестами (mock provider + mock token); без реальной сети | PASS | 19 tests in `scripts/tests/unit/capybara/` |
