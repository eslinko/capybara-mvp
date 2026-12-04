## Task workspace — `task-scr-capybara-t01-manual-address-ux`

- Story: [`../STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry.md`](../STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry.md)
- Prerequisite: WPROOF-01…06 Done · soft INV-05

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-25T15:23:34Z  
**Wave:** `pkg-000087-20261125-capy-wproof-07-sign-manual-address-entry`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-07 · `task-scr-capybara-t01-manual-address-ux`  
**Scaffolded:** 2026-11-25T15:16:55Z  
---

## Task: implement — Manual address UX

### Цель
Human can enter/paste address on Sign surface before Connect & Sign. **Gap G5** vs mint-fixed bootstrap.

### Code Facts
- Editable `#capy-address` on Sign HTML — `host/signHttp.js` `renderSignPageHtml`
- Prefill from bootstrap; client reads before Connect & Sign

### AC/DoD
- [x] AC-G5-01: Operator can set address on Sign surface by hand before Connect & Sign

### Где менять
- `capybara/host/signHttp.js` (Sign HTML / bootstrap surface)
- reuse Present mint/signToken flows — do not invent CSS product

### Out of scope
- Remove mint secret invent · custody keys on page · invite create API · invent CSS product

### Проверка
`tests/unit/host-sign-manual-address.test.js` · HTML `id="capy-address"` Present.
