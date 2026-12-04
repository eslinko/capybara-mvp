## Task workspace — `task-scr-capybara-t09-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md`](../STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md)
- Prerequisite: t01–t08 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-07-02T09:39:43Z)  
**Wave:** `pkg-000007-20260702-capy-05-charge`  
**Skill declared:** javascript-pro  
**Decision Ref:** All Story AC #1–#11; [`story-acceptance-gate-STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md`](../story-acceptance-gate-STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md)  
---

## Task: verify — story acceptance gate STORY-SCR-CAPY-05

### Цель
Закрыть story gate: все 11 AC → PASS с evidence paths; `acceptance-verification-*.md`; `--verify --check-dates`.

### Почему это важно
Финальный task пакета; без gate story не считается Done.

### Факты из кода
- Gate scaffold PENDING: [`story-acceptance-gate-STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md`](../story-acceptance-gate-STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md)
- Package: `pkg-000007-20260702-capy-05-charge.yaml`

### Gap / Проблема
Story not verified; gate all PENDING.

### AC/DoD
- [ ] (P0) All 11 backlog AC marked PASS in story gate with file:line evidence.
- [ ] (P0) `acceptance-verification-task-scr-capybara-t09-story-acceptance-verification.md` created with live run timestamp (`--print-utc-now`).
- [ ] (P0) `python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify` → ok 9 paths.
- [ ] (P0) `--verify --check-dates` → ok.
- [ ] (P0) Full capybara unit suite PASS.

### Где менять код
- `story-acceptance-gate-STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md`
- `acceptance-verification-task-scr-capybara-t09-story-acceptance-verification.md` (post P3)
- `capybara/docs/tasks/bullrun-launch-index.md` (story → Done)

### Out of scope
- New feature code (verification only)

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project scripts --verify --check-dates
npx mocha 'scripts/tests/unit/capybara/*.test.js' --config scripts/tests/.mocharc.json
```
