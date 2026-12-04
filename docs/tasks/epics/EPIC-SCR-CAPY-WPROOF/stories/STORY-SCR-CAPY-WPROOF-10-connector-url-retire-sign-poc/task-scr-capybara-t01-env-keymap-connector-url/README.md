## Task workspace — `task-scr-capybara-t01-env-keymap-connector-url`

- Story: [`../STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc.md`](../STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc.md)
- Prerequisite: WPROOF-08/09 Done · soft EDGE-11/12 Done Soft≠Live

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done
**Closed:** 2026-11-27T13:37:42Z  
**Wave:** `pkg-000097-20261127-capy-wproof-10-connector-url-retire-sign-poc`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog WPROOF-10 · `task-scr-capybara-t01-env-keymap-connector-url`  
**Scaffolded:** 2026-11-27T13:33:47Z  
---

## Task: implement — Env keyMap `DOGESTONIA_CONNECTOR_URL`

### Цель
Wire env keyMap for `DOGESTONIA_CONNECTOR_URL` (name only in docs; no secret values). Fail-closed if required and missing — Nested T.

### Code Facts
- Soft key name Present in operator local `.env`
- Host wire / redirect — **Absent** until implement
- Arch: `docs/architecture/10-wallet-address-proof-client/05-connector-launch-and-sign-retire.md` §2

### AC/DoD
- [x] AC-WPROOF-10-01: Host/config reads `DOGESTONIA_CONNECTOR_URL` (fail-closed if required and missing — detail in Nested T)

### Где менять
- host env/config keyMap (compose under `capybara/host/`)

### Out of scope
- Commit secret values · Connector `CONNECTOR_PLATFORMS` allowlist ops

### Проверка
Key read Present · no secrets in docs
