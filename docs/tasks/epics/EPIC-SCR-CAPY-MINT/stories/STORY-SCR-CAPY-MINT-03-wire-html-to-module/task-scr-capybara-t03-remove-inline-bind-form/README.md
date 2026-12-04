## Task workspace — `task-scr-capybara-t03-remove-inline-bind-form`

- Story: [`../STORY-SCR-CAPY-MINT-03-wire-html-to-module.md`](../STORY-SCR-CAPY-MINT-03-wire-html-to-module.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** ✅ Done  
**Wave:** `pkg-000014-20261012-capy-mint-03-wire`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-03 · t03  
**Scaffolded:** 2026-10-12T10:23:50Z  
**Closed:** 2026-10-12T10:28:20Z  
---

## Task: remove inline mint; bind `#mintForm`

### Цель
G2 закрыт в HTML.

### Code Facts
- HTML L404 `const CONTRACT_ADDRESS`; L424 submit на `#mintForm` (форма L366); L454 `JsonRpcProvider`; L462 `contract.mint(...)`.
- `capybara-mint.js` экспортирует `globalThis.runCapyMint`; DOM/`mintForm` в файле нет.

### AC/DoD
- [x] (P0) Удалён большой inline `<script>` с Wallet/Contract/mint
- [x] (P0) `#mintForm` submit bound через entry mint.js (`runCapyMint`)
- [x] (P0) Disable button / loader / status classes сохраняют UX
- [x] (P0) Submit вызывает `mint` на адресе из config (не mock)

### Где менять
- `capybara/scripts/capybara-mint-v2.html`
- `capybara/scripts/capybara-mint.js` (init / bind)

### Out of scope
- CSS rewrite; MetaMask

### Проверка
```bash
rg -n 'contract\.mint|JsonRpcProvider|CONTRACT_ADDRESS' capybara/scripts/capybara-mint-v2.html
rg -n 'runCapyMint|mintForm' capybara/scripts/capybara-mint.js
```
