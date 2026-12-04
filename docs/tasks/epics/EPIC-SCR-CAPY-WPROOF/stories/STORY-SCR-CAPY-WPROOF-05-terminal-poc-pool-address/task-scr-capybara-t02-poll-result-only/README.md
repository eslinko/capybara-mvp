## Task workspace — `task-scr-capybara-t02-poll-result-only`

- Story: [`../STORY-SCR-CAPY-WPROOF-05-terminal-poc-pool-address.md`](../STORY-SCR-CAPY-WPROOF-05-terminal-poc-pool-address.md)
- Prerequisite: t01 mint URL

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000077-20261124-capy-wproof-05-terminal-poc-pool-address`  
**Skill declared:** cli-developer  
**Decision Ref:** backlog WPROOF-05 · `task-scr-capybara-t02-poll-result-only`  
**Scaffolded:** 2026-11-24T08:37:41Z  
---

## Task: implement — Poll `/result` only

### Цель
Poll **only** `GET /sign/{signToken}/result` until `ok` or fail-closed on **first of** local timeout **or** HTTP 4xx/`expiresAt`. Reject must **not** force exit ≠ 0 — keep polling. Do not invent AC.

### Code Facts
- Host `/result` Present (WPROOF-02).
- Arch-02: wallet_reject non-terminal; POC poll-only contract.

### AC/DoD
- [x] Terminal POC Present per AC-W06 (poll contract)

### Где менять
- `capybara/cli/wallet-address-proof-poc.js` (poll loop)

### Out of scope
- Alternate result channels · invent `failed` on reject.

### Проверка
Unit/accept: reject leaves poll pending; ok → exit 0; timeout or 4xx → exit ≠ 0 (first wins).
