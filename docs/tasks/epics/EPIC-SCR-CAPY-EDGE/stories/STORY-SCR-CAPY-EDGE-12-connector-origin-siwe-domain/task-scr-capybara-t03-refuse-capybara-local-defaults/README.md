## Task workspace — `task-scr-capybara-t03-refuse-capybara-local-defaults`

- Story: [`../STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain.md`](../STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain.md)
- Prerequisite: t02 soft

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Closed:** 2026-11-27T13:29:40Z  
**Wave:** `pkg-000096-20261127-capy-edge-12-connector-origin-siwe-domain`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EDGE-12 · `task-scr-capybara-t03-refuse-capybara-local-defaults`  
**Scaffolded:** 2026-11-27T13:26:28Z  
---

## Task: implement — Refuse capybara.local defaults for Connector

### Цель
Refuse / override wrong defaults for Connector flow.

### AC/DoD
- [x] AC-EDGE-12-03: Connector flow does **not** emit `capybara.local` / `capybara://auth/challenge`

### Evidence
- `assertConnectorSiweMessageNotDefault` · harness excludes forbidden defaults
- Non-Connector (no Origin) keeps legacy defaults
