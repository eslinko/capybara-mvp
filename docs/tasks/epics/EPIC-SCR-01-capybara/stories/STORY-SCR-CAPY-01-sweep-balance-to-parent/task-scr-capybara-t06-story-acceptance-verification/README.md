## Task workspace — `task-scr-capybara-t06-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../STORY-SCR-CAPY-01-sweep-balance-to-parent.md)
- Prerequisite: t01–t05 (all implementation + unit tests)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done  
**Wave:** `pkg-000002-20260630-capy-01-sweep`  
**Skill declared:** javascript-pro  
**Decision Ref:** [`STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../STORY-SCR-CAPY-01-sweep-balance-to-parent.md) — all Acceptance Criteria  
**Template:** [`story-acceptance-gate-template.md`](../../../../../../../../../../docs/methodology/Zeya888-builder-queue/templates/story-acceptance-gate-template.md)  
---

## Task: verify — story acceptance gate STORY-SCR-CAPY-01

### Цель
Live verification всех 8 AC story; заполнить story acceptance gate artifact; подтвердить offline test suite green.

### Почему это важно
Story gate — обязательный финальный task в pkg; закрывает волну CAPY-01 перед CAPY-02 backlog intake.

### Факты из кода
- Gate template: [`docs/methodology/Zeya888-builder-queue/templates/story-acceptance-gate-template.md`](../../../../../../../../../../docs/methodology/Zeya888-builder-queue/templates/story-acceptance-gate-template.md)
- Verify CLI: `python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify`
- Tests: `npm run test:unit` from workspace root

### Gap / Проблема
Gate file `story-acceptance-gate-STORY-SCR-CAPY-01-sweep-balance-to-parent.md` **не существует** (создаётся после live run).

### AC/DoD
- [ ] (P0) Live run: `npm run test:unit` — capybara sweep tests PASS.
- [ ] (P0) Live run: `builder_resolve_queue.py --project scripts --verify` — ok 6 paths.
- [ ] (P0) Create gate file with AC checklist **verbatim** from pipeline story (8 items).
- [ ] (P0) Gate `Date:` from `--print-utc-now` **after** live verify (not at scaffold).
- [ ] (P0) Each AC row: PASS + evidence (file path or test name).
- [ ] (P1) `--verify --check-dates` before marking story Done.

### Где менять код
- Output: [`../story-acceptance-gate-STORY-SCR-CAPY-01-sweep-balance-to-parent.md`](../story-acceptance-gate-STORY-SCR-CAPY-01-sweep-balance-to-parent.md) (new at execution)

### Out of scope
- New feature code (only verification artifacts)
- CAPY-02 scope

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --print-utc-now
npm run test:unit
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify --check-dates
test -f capybara/docs/tasks/epics/EPIC-SCR-01-capybara/stories/STORY-SCR-CAPY-01-sweep-balance-to-parent/story-acceptance-gate-STORY-SCR-CAPY-01-sweep-balance-to-parent.md
```

### Story AC checklist (verbatim — fill at gate)

| AC | Status | Evidence |
|----|--------|----------|
| `CAPYBARA_ACTION=1` с именем кошелька и суммой → перевод ровно этой суммы (в единицах $CAPY) родителю; txHash в логе | | |
| `CAPYBARA_ACTION=1` без суммы → переводится **полный** `balanceOf(child)`; после успеха баланс ребёнка = 0 | | |
| В логе явно выведено **сколько** переведено: в $CAPY (по `decimals`) и в raw, плюс баланс до/после | | |
| Перевод подписан ключом **ребёнка**; получатель = `PARENT_ADDRESS` из `capybara.env` | | |
| Баланс = 0 → действие не шлёт пустую транзакцию, а сообщает «нечего переводить» (без падения) | | |
| Неизвестное имя кошелька / отсутствующий ключ → понятная ошибка, ненулевой exit | | |
| Сумма больше баланса → ошибка до отправки (а не revert на цепочке) | | |
| Покрыто offline-тестом (mock token: balanceOf/transfer; проверка аргументов transfer и логируемой суммы) | | |
