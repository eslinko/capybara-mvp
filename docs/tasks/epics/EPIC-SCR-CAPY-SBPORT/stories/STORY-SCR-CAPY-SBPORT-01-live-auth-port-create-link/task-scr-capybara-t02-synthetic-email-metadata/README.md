## Task workspace — `task-scr-capybara-t02-synthetic-email-metadata`

- Story: [`../STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link.md`](../STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link.md)
- Prerequisite: t01

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000079-20261124-capy-sbport-01-live-auth-port-create-link`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog SBPORT-01 · `task-scr-capybara-t02-synthetic-email-metadata`  
**Scaffolded:** 2026-11-24T13:59:25Z  
---

## Task: implement — Synthetic email + metadata.address

### Цель
Bind key `{normalizeAddress(address)}@capybara.local` + `metadata.address` per arch-01 / epic lock. Do not invent AC.

### Code Facts
- `normalizeAddress` Present (`membership/normalize`).
- Synthetic email bind for live Admin **Absent** in residual throw.

### AC/DoD
- [x] Live port create/link per arch-01 (AC-S02 contract)

### Где менять
- `capybara/packages/core/src/auth/supabaseAuthPort.js` (live factory path)

### Out of scope
- Rebind · custom users table as Auth · invent email domain.

### Проверка
Email = normalizeAddress + `@capybara.local`; metadata.address set.
