## Task workspace — `task-scr-capybara-t01-manual-both-channels`

- Story: [`../STORY-SCR-CAPY-WPROOF-06-operator-manual-dual-channel-matrix.md`](../STORY-SCR-CAPY-WPROOF-06-operator-manual-dual-channel-matrix.md)
- Prerequisite: Channel A/B Present · soft WPROOF-05 POC

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000078-20261124-capy-wproof-06-operator-manual-dual-channel-matrix`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog WPROOF-06 · `task-scr-capybara-t01-manual-both-channels`  
**Scaffolded:** 2026-11-24T08:43:45Z  
---

## Task: document — Manual both channels

### Цель
Umbrella operator manual: commands + MetaMask steps for **both** Channel A (extension) and Channel B (in-app browser); fail paths reject/cancel/bad sig/expired token. Soft include `npm run wallet-proof-poc`. Path: `docs/manuals/WALLET-ADDRESS-PROOF-OPERATOR.md`. Do not invent AC.

### Code Facts
- Channel A/B procedures Present.
- Umbrella operator manual **Absent**.

### AC/DoD
** [x] Operator manual section Present after stories (AC-W07)

### Где менять
- `capybara/docs/manuals/WALLET-ADDRESS-PROOF-OPERATOR.md` (new)
- Links to Channel A/B · IDENTITY · POC

### Out of scope
- MCP chrome · new auth routes · invent live PASS.

### Проверка
Manual links both channels + POC commands; fail paths listed.
