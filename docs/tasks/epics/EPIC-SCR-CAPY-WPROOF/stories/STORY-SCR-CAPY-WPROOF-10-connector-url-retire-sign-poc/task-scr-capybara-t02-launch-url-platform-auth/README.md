## Task workspace — `task-scr-capybara-t02-launch-url-platform-auth`

- Story: [`../STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc.md`](../STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc.md)
- Prerequisite: t01 Soft

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T13:37:42Z  
**Wave:** `pkg-000097-20261127-capy-wproof-10-connector-url-retire-sign-poc`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-10 · `task-scr-capybara-t02-launch-url-platform-auth`  
**Scaffolded:** 2026-11-27T13:33:47Z  
---

## Task: implement — Launch URL platform-auth

### Цель
Build launch URL `{DOGESTONIA_CONNECTOR_URL}` + `mode=platform-auth` + `platform=capybara`. Entry/redirect or operator-facing link. Address typed on Connector — not in Capybara URL.

### Code Facts
- Arch-10/05 §2 · integrator guide
- Soft key wire from t01

### AC/DoD
- [x] AC-WPROOF-10-02: Launch URL = `{DOGESTONIA_CONNECTOR_URL}` + `mode=platform-auth` + `platform=capybara`

### Где менять
- host helper + entry surface under `capybara/host/`

### Out of scope
- Address in Capybara URL · invent Live Connector Pass

### Проверка
Query params exact (`mode` · `platform`)
