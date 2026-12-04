## Task workspace — `task-scr-capybara-t03-result-transitions`

- Story: [`../STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md`](../STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md)
- Prerequisite: t01–t02

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000074-20261124-capy-wproof-02-sign-token-mint-result`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-02 · `task-scr-capybara-t03-result-transitions`  
**Scaffolded:** 2026-11-24T08:16:57Z  
---

## Task: implement — `/result` transitions

### Цель
On verify success order: challenge consume → write `result=ok` → mark token for HTML close. `wallet_reject` leaves `pending`; server `ok` precedence; `ok` readable until `expiresAt`. Cover arch-03 gate scenarios. Do not invent AC.

### Code Facts
- `GET /result` pending + client-event Present (WPROOF-01).
- Verify-success → `ok` write hook **Absent**.

### AC/DoD
- [x] `/result` transitions per arch-00/02 (incl. four gate scenarios from arch-03)

### Где менять
- `host/authHttp.js` / sign wire after verify · `signTokenStore.js` · `signHttp.js`

### Out of scope
- Invent parallel `/auth/verify` body · channel manuals.

### Проверка
`cd capybara && npm test`
