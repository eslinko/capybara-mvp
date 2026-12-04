## Task workspace — `task-scr-capybara-t04-unit-admin-mock-double`

- Story: [`../STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link.md`](../STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link.md)
- Prerequisite: t01–t03

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000079-20261124-capy-sbport-01-live-auth-port-create-link`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog SBPORT-01 · `task-scr-capybara-t04-unit-admin-mock-double`  
**Scaffolded:** 2026-11-24T13:59:25Z  
---

## Task: test — Unit with Admin mock/double

### Цель
Unit coverage with injected/mocked Admin client or documented double. Memory double stays. Live project not required this story alone. Residual labeled if kept. Do not invent AC / invent live PASS.

### Code Facts
- Memory double Present for unit tests.
- Live project smoke = OOS this story (SBPORT-04 honesty).

### AC/DoD
- [x] Unit coverage with injected/mocked Admin client or documented double — live project not required in this story alone

### Где менять
- Unit tests under `capybara/tests/` (or Present core test layout) · soft docs residual label

### Out of scope
- Claim REQ-09 Done · require live Supabase project · host wiring.

### Проверка
`npm test` green for new units; no live project claim.
