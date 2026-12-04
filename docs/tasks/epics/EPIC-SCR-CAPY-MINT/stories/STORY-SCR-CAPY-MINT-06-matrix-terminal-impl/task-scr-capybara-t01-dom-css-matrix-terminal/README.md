## Task workspace — `task-scr-capybara-t01-dom-css-matrix-terminal`

- Story: [`../STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md`](../STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md)
- Prerequisite: MINT-05 Done · TECH §2–§3

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000017-20261012-capy-mint-06-impl`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-06 · t01 · TECH §2–§3  
**Scaffolded:** 2026-10-12T11:08:40Z  
**Closed:** 2026-10-12T11:16:13Z  
---

## Task: DOM + CSS Matrix terminal + status visibility

### Цель
Разметка `#mintDebugTerminal` под кнопками; matrix CSS; fix `.status.* { display: block }`.

### Code Facts
- `capybara/scripts/capybara-mint-v2.html` L389 `.button-group`; L399 `#status` after `</form>`; no `#mintDebugTerminal`.
- L229–233 `.status { display: none }`. L239–257 `.status.success|error|info|warning` set color only.
- Script order L402–404: ethers UMD → `capybara-mint-config.js` → `capybara-mint.js` (classic script, not ESM).

### AC/DoD
- [x] HTML по TECH §2 (допуск: status сразу над терминалом)
- [x] CSS по TECH §3
- [x] Без изменения полей формы / script order ethers→config→mint

### Где менять
- `capybara/scripts/capybara-mint-v2.html`

### Out of scope
- Logger JS

### Проверка
Open page — чёрный блок под кнопками пустой; вручную в DevTools снять `display:none` не требуется для `.status.error` после class set.
