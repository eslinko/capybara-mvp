## Task workspace — `task-scr-capybara-t02-matrix-ux-contract`

- Story: [`../STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md`](../STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000016-20261012-capy-mint-05-brief`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-05 · t02  
**Scaffolded:** 2026-10-12T11:01:52Z  
**Closed:** 2026-10-12T11:04:32Z  
---

## Task: docs — Matrix UX contract

### Цель
Где стоит терминал, как выглядит, scroll/clear. `#status` снова видим, плюс полный след.

### Code Facts
- HTML has `#status` and `.button-group` (`capybara-mint-v2.html`). Не править в этой story.
- TECH §2 order: buttons → `#status` → `#mintDebugTerminal`. TECH §3: black background, green mono, max-height + overflow.

### AC/DoD
- [x] (P0) Позиция: сразу под `.button-group`; `#status` рядом/выше терминала зафиксировано в TECH
- [x] (P0) Визуал: чёрный фон, зелёный mono, max-height + overflow auto
- [x] (P0) Поведение: append-only по клику Mint; опц. clear при reset

### Где менять
- brief и/или TECH

### Out of scope
- Финальные px в продуктовом CSS; DOM/JS (MINT-06)

### Проверка
Один абзац UX без противоречий.
