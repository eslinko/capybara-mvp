## Task workspace — `task-scr-capybara-t03-retire-sign-http-compose`

- Story: [`../STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc.md`](../STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc.md)
- Prerequisite: option A fence · auth edge Present

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T13:37:42Z  
**Wave:** `pkg-000097-20261127-capy-wproof-10-connector-url-retire-sign-poc`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-10 · `task-scr-capybara-t03-retire-sign-http-compose`  
**Scaffolded:** 2026-11-27T13:33:47Z  
---

## Task: implement — Retire signHttp compose

### Цель
Option A: remove experimental Sign routes/UI from host compose (`/sign/mint`, `/sign/{token}`, client/result/POC assist). Keep `/auth/challenge|verify`, bootstrap, invite, Bearer.

### Code Facts
- `capybara/host/signHttp.js` — mint · `/sign/{token}` · POC assist **Present**
- `capybara/host/server.js` — `createSignRuntime` / `tryHandleSignRequest`
- `capybara/host/authHttp.js` — challenge/verify **Present** (must survive)

### AC/DoD
- [x] AC-WPROOF-10-03: Experimental Sign routes/UI removed or unreachable
- [x] AC-WPROOF-10-04: `/auth/challenge|verify` · bootstrap · invite · Bearer **remain** Present
- [x] AC-WPROOF-10-06: No product private keys / mint secrets exposed in client after retire

### Где менять
- `capybara/host/signHttp.js` / `capybara/host/server.js` composition

### Out of scope
- Delete AUTH core · EDGE-11/12 CORS/domain re-implement · invent parallel auth

### Проверка
`/sign/*` unreachable · `/auth/*` Present · no client mint secrets
