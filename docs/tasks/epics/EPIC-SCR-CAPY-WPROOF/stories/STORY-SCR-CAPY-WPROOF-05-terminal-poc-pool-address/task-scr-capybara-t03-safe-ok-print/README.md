## Task workspace — `task-scr-capybara-t03-safe-ok-print`

- Story: [`../STORY-SCR-CAPY-WPROOF-05-terminal-poc-pool-address.md`](../STORY-SCR-CAPY-WPROOF-05-terminal-poc-pool-address.md)
- Prerequisite: t02 poll ok

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000077-20261124-capy-wproof-05-terminal-poc-pool-address`  
**Skill declared:** cli-developer  
**Decision Ref:** backlog WPROOF-05 · `task-scr-capybara-t03-safe-ok-print`  
**Scaffolded:** 2026-11-24T08:37:41Z  
---

## Task: implement — Safe OK print

### Цель
On `ok`: print residual-safe OK summary (address/challengeId class fields only). **No** bearer/secret dump. AC-W03 session usable when verify+bind Present — honesty residual if REQ-09 live bind unset. Do not invent AC. No Phase 2 Done claim alone.

### Code Facts
- Verify JSON may include bearer — must not dump secrets.
- Arch overview: residual-safe POC print.

### AC/DoD
- [x] Successful proof → usable dual-auth session for gated calls when configured (AC-W03) — honesty if bind residual
- [x] No secrets/bearer in POC stdout

### Где менять
- `capybara/cli/wallet-address-proof-poc.js` (print path)
- tests under `capybara/tests/unit/` as needed

### Out of scope
- Invent live Railway Done · MCP · dump session secrets.

### Проверка
Unit: ok print redacts token/secret fields; exit 0 on ok only.
