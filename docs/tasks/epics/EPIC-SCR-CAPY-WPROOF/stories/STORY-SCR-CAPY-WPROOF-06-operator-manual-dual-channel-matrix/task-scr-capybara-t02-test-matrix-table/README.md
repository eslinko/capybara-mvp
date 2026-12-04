## Task workspace — `task-scr-capybara-t02-test-matrix-table`

- Story: [`../STORY-SCR-CAPY-WPROOF-06-operator-manual-dual-channel-matrix.md`](../STORY-SCR-CAPY-WPROOF-06-operator-manual-dual-channel-matrix.md)
- Prerequisite: t01 · Channel A/B evidence records

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000078-20261124-capy-wproof-06-operator-manual-dual-channel-matrix`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog WPROOF-06 · `task-scr-capybara-t02-test-matrix-table`  
**Scaffolded:** 2026-11-24T08:43:45Z  
---

## Task: document — Test matrix table

### Цель
Dual-channel test matrix (desktop extension + mobile MetaMask-browser) incl. reject+retry, parallel tabs, arch-03 `/result` scenarios. Path: `docs/manuals/WALLET-ADDRESS-PROOF-DUAL-CHANNEL-MATRIX.md`. Consume Present evidence (Residual cells OK — honesty). Do not invent AC / invent live PASS.

### Code Facts
- Channel A/B evidence records Present (live Residual).
- Dual-channel matrix **Absent**.

### AC/DoD
** [x] Test matrix covers both channels (AC-W08)

### Где менять
- `capybara/docs/manuals/WALLET-ADDRESS-PROOF-DUAL-CHANNEL-MATRIX.md` (new)

### Out of scope
- Invent Pass for Residual live cells · MCP implement.

### Проверка
Matrix rows cover A+B + fail paths; cites evidence records.
