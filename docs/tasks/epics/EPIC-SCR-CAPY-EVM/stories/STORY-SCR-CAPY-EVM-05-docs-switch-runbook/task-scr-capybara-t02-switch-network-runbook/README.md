## Task workspace — `task-scr-capybara-t02-switch-network-runbook`

- Story: [`../STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md`](../STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md)
- Prerequisite: t01 env names

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000027-20261014-capy-evm-05-docs-switch-runbook`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-05 · t02  
**Scaffolded:** 2026-10-14T14:13:00Z  
**Closed:** 2026-10-14T14:20:07Z  
---

## Task: Switch network runbook

### Цель
Checklist A+B+C; DogeOS↔Polygon example; WARN OK.

### Interview lock
Q7=A+B+C, not D. Example uses chain `6281971` and explorer `https://dogeos-testnet.l2scan.co/` versus Polygon `137`. No secrets.

### Code Facts
- `USER-MANUAL.md` has no section titled Switch network.
- `.env.example` L6–L11 already shows the DogeOS chain id and the l2scan explorer URL.

### AC/DoD
- [x] USER-MANUAL: Switch network runbook (A+B+C)
- [x] **A:** RPC, CHAIN_ID, TOKEN, wallets/deployer, NETWORK_SCANNER, optional SCANNER_API_*
- [x] **B:** `cd capybara && npm run compile` если нужны 51/52 и нет artifacts
- [x] **C:** пример DogeOS (`6281971`, explorer l2scan) ↔ Polygon `137` — без секретов
- [x] **не D:** WARN на blockscan допустим

### Где менять
- `capybara/docs/manuals/USER-MANUAL.md`

### Out of scope
- Runtime code
- Operator dry-read is a later read, not a code change in this scaffold

### Проверка
Read the new section. Links and examples contain no private key.
