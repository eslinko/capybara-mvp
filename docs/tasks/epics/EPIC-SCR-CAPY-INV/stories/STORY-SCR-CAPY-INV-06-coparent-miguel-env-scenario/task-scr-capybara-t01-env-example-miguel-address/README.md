## Task workspace — `task-scr-capybara-t01-env-example-miguel-address`

- Story: [`../STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario.md`](../STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario.md)
- Prerequisite: INV-04 · INV-05

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Closed:** 2026-11-25T15:39:12Z  
**Wave:** `pkg-000089-20261125-capy-inv-06-coparent-miguel-env-scenario`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog INV-06 · `task-scr-capybara-t01-env-example-miguel-address`  
**Scaffolded:** 2026-11-25T15:35:43Z  
---

## Task: implement — Env/example Miguel address

### Цель
Document `MIGUEL_ADDRESS` (or equivalent) in `.env.example` — no private keys.

### Code Facts
- `.env.example` `MIGUEL_ADDRESS=` Present (placeholder) — no `MIGUEL_PRIVATE_KEY`
- Scenario cast points at `MIGUEL_ADDRESS`

### AC/DoD
- [x] AC-G6-02: Env/example documents Miguel address key for ops (no private keys)

### Где менять
- `capybara/.env.example` (address key only — no `MIGUEL_PRIVATE_KEY`)
- Soft: scenario people cast row for Miguel

### Out of scope
- Opaque token · reimplement INV-04/05 · bake live secrets · invent second bootstrap

### Проверка
`.env.example` documents Miguel address ops key; no private key for Miguel. `inv06-miguel-env-scenario.test.js`.
