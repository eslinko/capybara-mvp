## Task workspace — `task-scr-capybara-t03-instrument-run-capy-mint`

- Story: [`../STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md`](../STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md)
- Prerequisite: t02 logger

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000017-20261012-capy-mint-06-impl`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-06 · t03 · TECH §5  
**Scaffolded:** 2026-10-12T11:08:40Z  
**Closed:** 2026-10-12T11:16:13Z  
---

## Task: Instrument `runCapyMint` / bind (каталог TECH §5)

### Цель
Полный blockchain debug + ловля ошибок.

### Code Facts
- `runCapyMint` starts at `capybara-mint.js` L68; `showMintStatus` L118; submit bind L152–166.
- Catalog is TECH §5 rows 1–12. Row 8 `estimateGas` is optional.
- `deploy.js` and `delpoy-family-token.js` stay untouched (story AC).

### AC/DoD
- [x] Все пункты каталога 1–12 (estimateGas — если добавлен; иначе явно skip с комментарием «not called»)
- [x] catch пишет message/code/reason в терминал **и** сохраняет `onStatus` error
- [x] wallet только address; RPC только host

### Где менять
- `capybara/scripts/capybara-mint.js`

### Out of scope
- deploy scripts

### Проверка
Submit с заведомо плохим RPC/ключом → visible err lines.
