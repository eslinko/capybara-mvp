## Task workspace — `task-scr-capybara-t08-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md`](../STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md)
- Prerequisite: t01–t07 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-09-28T14:16:37Z)  
**Wave:** `pkg-000010-20260928-capy-act-03-action4`  
**Skill declared:** javascript-pro  
**Decision Ref:** All Story AC · [`story-acceptance-gate-STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md`](../story-acceptance-gate-STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md)  
---

## Task: verify — story acceptance gate STORY-SCR-CAPY-ACT-03

### Цель
Закрыть story gate: все 6 AC PASS; acceptance-verification; `--verify --check-dates`; `npm test`; note smoke action 4 mock + action 0.

### Факты из кода
- Gate scaffold PENDING: sibling gate file
- Package: `pkg-000010-20260928-capy-act-03-action4.yaml`

### AC/DoD
- [x] (P0) All 6 backlog AC PASS in gate with evidence.
- [x] (P0) acceptance-verification with live `--print-utc-now` stamp.
- [x] (P0) `--project capybara --verify` + `--check-dates` ok.
- [x] (P0) `cd capybara && npm test` PASS.

### Где менять код
- gate + acceptance-verification; bullrun story → Done

### Out of scope
- New feature code

### Проверка
```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```
