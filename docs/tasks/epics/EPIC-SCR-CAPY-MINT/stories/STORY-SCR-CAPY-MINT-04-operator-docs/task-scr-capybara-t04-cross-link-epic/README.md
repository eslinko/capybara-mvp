## Task workspace — `task-scr-capybara-t04-cross-link-epic`

- Story: [`../STORY-SCR-CAPY-MINT-04-operator-docs.md`](../STORY-SCR-CAPY-MINT-04-operator-docs.md)
- Prerequisite: t02, t03

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000015-20261012-capy-mint-04-docs`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-04 · t04  
**Scaffolded:** 2026-10-12T10:31:58Z  
**Closed:** 2026-10-12T10:34:28Z  
---

## Task: epic cross-link + story gate

### Цель
Discoverability из epic.

### Code Facts
- Epic file: `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MINT/EPIC-SCR-CAPY-MINT.md` — row 04 is backlog until this scaffold; no link to a mint operator doc yet.
- Gate stub Result PENDING.

### AC/DoD
- [x] (P0) В epic или Related docs INDEX — ссылка на готовую инструкцию
- [x] (P0) Relative link resolves
- [x] (P0) Story gate Result PASS после `--verify --check-dates`

### Где менять
- `EPIC-SCR-CAPY-MINT.md` и/или backlog INDEX
- story gate (Result/Date только после live verify в P3)

### Out of scope
- Изменение кода mint

### Проверка
```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```
