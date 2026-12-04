## Task workspace — `task-scr-capybara-t01-manual-21-3`

- Story: [`../STORY-SCR-CAPY-EDGE-06-npm-start-env-operator-surface.md`](../STORY-SCR-CAPY-EDGE-06-npm-start-env-operator-surface.md)
- Prerequisite: EDGE-05 loader Present (`host/loadHostDotenv.js`)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done  
**Wave:** `pkg-000072-20261122-capy-edge-06-npm-start-env-operator-surface`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog EDGE-06 · `task-scr-capybara-t01-manual-21-3`  
**Scaffolded:** 2026-11-22T13:06:26Z  
**P3 Done:** 2026-11-22T13:09:28Z  
---

## Task: docs — Manual §2.1 / §3 Present load

### Цель
Update `IDENTITY-HTTP-EDGE-MANUAL.md` §2.1 / §3: host **Present** loads package `.env` via `CAPYBARA_DOTENV_PATH` (EDGE-05); local flow = `npm start` (drop shell dance as required path); keep Railway/platform env note; keep AC-I06 honesty. Do not invent AC.

### Code Facts
- EDGE-05 Present: `host/loadHostDotenv.js` · `start.js` before `main()`.
- Manual §2.1 still documents gap + `set -a`/`source` workaround (stale).

### AC/DoD
- [x] Manual §2.1 states host loads `CAPYBARA_DOTENV_PATH` on entry; local flow is `npm start`
- [x] Manual §3 prerequisite matches §2.1 (no “disk `.env` alone insufficient”)

### Где менять
- `capybara/docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md`

### Out of scope
- Runtime loader code · invent live PASS · REQ-09/10 · startup diagnostics.

### Проверка
`rg -n "CAPYBARA_DOTENV_PATH|npm start" capybara/docs/manuals/IDENTITY-HTTP-EDGE-MANUAL.md`
