## Task workspace — `task-scr-capybara-t04-status-visibility`

- Story: [`../STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md`](../STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md)
- Prerequisite: t01 CSS fix

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000017-20261012-capy-mint-06-impl`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-06 · t04 · VALIDATION §5.1 · TECH §3  
**Scaffolded:** 2026-10-12T11:08:40Z  
**Closed:** 2026-10-12T11:16:13Z  
---

## Task: Status visibility regression check

### Цель
Закрыть VALIDATION §5.1.

### Code Facts
- `.status` is `display: none` (`capybara-mint-v2.html` L229–233). Typed classes do not override display (L239–257).
- `showMintStatus` sets class `status` + type (`capybara-mint.js` L118). Success HTML stays in `showMintSuccess`.

### AC/DoD
- [x] После submit с validation error `#status` geometrically visible (`getComputedStyle.display === 'block'`)
- [x] Не ломает success HTML (ссылка explorer)

### Где менять
- CSS + smoke

### Out of scope
- —

### Проверка
DevTools computed style на `#status` после error.
