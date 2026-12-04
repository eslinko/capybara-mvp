## Task workspace — `task-scr-capybara-t04-brief-handoff-tech`

- Story: [`../STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md`](../STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md)
- Prerequisite: t01–t03

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000016-20261012-capy-mint-05-brief`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-05 · t04  
**Scaffolded:** 2026-10-12T11:01:52Z  
**Closed:** 2026-10-12T11:04:32Z  
---

## Task: docs — handoff TECH / MINT-06 + gate

### Цель
Закрыть постановку ссылками. Runtime-файлы не менять.

### Code Facts
- `capybara/docs/tasks/backlog-stories/capybara-mint/TECH-mint-matrix-debug-terminal.md` exists and links the brief and MINT-06.
- MINT-06 backlog Meta Depends: MINT-05 + that TECH file.
- Gate Result PASS. Runtime files not edited.

### AC/DoD
- [x] (P0) Story AC brief отмечены после сверки
- [x] (P0) TECH ссылается на этот brief
- [x] (P0) MINT-06 Depends = эта story + TECH
- [x] (P0) Story gate PASS; `capybara-mint.js` / HTML не в diff этой story

### Где менять
- brief AC, TECH links if a link is missing
- story gate (Result/Date только после verify в P3)

### Out of scope
- Runtime

### Проверка
```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```
