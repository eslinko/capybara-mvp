## Task workspace — `task-scr-capybara-t01-script-tags-load-order`

- Story: [`../STORY-SCR-CAPY-MINT-03-wire-html-to-module.md`](../STORY-SCR-CAPY-MINT-03-wire-html-to-module.md)
- Prerequisite: MINT-01 + MINT-02 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000014-20261012-capy-mint-03-wire`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-03 · t01  
**Scaffolded:** 2026-10-12T10:23:50Z  
**Closed:** 2026-10-12T10:28:20Z  
---

## Task: script tags — ethers → config → mint

### Цель
HTML загружает ethers → config → mint.

### Code Facts
- `capybara/scripts/capybara-mint-v2.html` L7: один script `ethers@6.10.0` CDN. `capybara-mint-config.js` и `capybara-mint.js` в HTML не подключены.
- Файлы рядом: `capybara/scripts/capybara-mint-config.js`, `capybara/scripts/capybara-mint.js`.

### AC/DoD
- [x] (P0) Три script: CDN ethers (6.10.0 или pinned), relative `capybara-mint-config.js`, `capybara-mint.js`
- [x] (P0) Пути — relative basename, открытие из `scripts/`

### Где менять
- `capybara/scripts/capybara-mint-v2.html`

### Out of scope
- Логика mint

### Проверка
```bash
rg -n 'script src' capybara/scripts/capybara-mint-v2.html
```
