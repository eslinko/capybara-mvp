## Task workspace — `task-scr-capybara-t06-readme-debug-terminal`

- Story: [`../STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md`](../STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md)
- Prerequisite: t01–t05

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000017-20261012-capy-mint-06-impl`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-06 · t06 · TECH §7  
**Scaffolded:** 2026-10-12T11:08:40Z  
**Closed:** 2026-10-12T11:16:13Z  
---

## Task: README-mint § Debug terminal

### Цель
Оператор знает, куда смотреть.

### Code Facts
- Canonical operator doc: `capybara/scripts/README-mint.md` (sections Файлы, Константы, Как открыть, Безопасность, Не путать). No Debug terminal section.
- `capybara/docs/manuals/USER-MANUAL.md` L32 links `../../scripts/README-mint.md`.
- Gate Result PASS. `deploy.js` / `delpoy-family-token.js` not edited.

### AC/DoD
- [x] 5–10 строк: где терминал, что логируется, что PK не пишется, status+terminal
- [x] Ссылка на TECH опциональна (internal backlog)

### Где менять
- `capybara/scripts/README-mint.md`

### Out of scope
- —

### Проверка
Link from USER-MANUAL всё ещё валиден. Story gate stays the P3 close artifact.
