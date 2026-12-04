## Task workspace — `task-scr-capybara-t01-sign-token-store-mint`

- Story: [`../STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md`](../STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md)
- Prerequisite: WPROOF-01 SignTokenStore shell Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000074-20261124-capy-wproof-02-sign-token-mint-result`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-02 · `task-scr-capybara-t01-sign-token-store-mint`  
**Scaffolded:** 2026-11-24T08:16:57Z  
---

## Task: implement — SignToken store + mint API

### Цель
Mint API per arch-02: header `X-Capy-Sign-Mint-Secret` = `CAPY_SIGN_MINT_SECRET` (unset→503; wrong/missing→401). EXTEND Present `signTokenStore` — do not reinvent page encoding. Do not invent AC.

### Code Facts
- `host/signTokenStore.js` Present (create/get/result/client-event).
- Mint HTTP route **Absent** as-of scaffold.

### AC/DoD
- [x] Mint creates unique one-time `signToken` bound 1:1 to challengeId (AC-W09 prep)
- [x] Mint auth fail-closed 503/401 per arch-02

### Где менять
- `capybara/host/signHttp.js` · `signTokenStore.js` · wire in `server.js`/`authHttp` as needed

### Out of scope
- Page encoding (01) · channel manuals · invent parallel verify contract.

### Проверка
`cd capybara && npm test`
