## Task workspace — `task-scr-capybara-t01-operator-clean-checklist`

- Story: [`../STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean.md`](../STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean.md)
- Prerequisite: soft SBPORT-05 / REQ-09 Accepted (live Auth project Present)

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000083-20261125-capy-edge-07-auth-user-retest-clean`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog EDGE-07 · `task-scr-capybara-t01-operator-clean-checklist`  
**Scaffolded:** 2026-11-25T14:22:33Z  
**Closed:** 2026-11-25T14:25:24Z  
---

## Task: implement — Operator clean checklist

### Цель
Document delete Auth user by address/email before founder path. **Consume:** scenario Step 0 · REQ-09 Admin. Do not invent product API. Do not invent live Auth PASS.

### Code Facts
- Scenario Step 0 Present — `capybara/docs/manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md` (Clean Auth start) · linked to checklist
- Checklist Present — `capybara/docs/manuals/AUTH-USER-RETEST-CLEAN.md`
- REQ-09 live Auth Admin list/create exercised (Pass evidence Present)

### AC/DoD
- [x] AC-G1-01: Documented operator requirement: delete Auth user for retest address before Step 1 founder path

### Где менять
- `capybara/docs/manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md` (Step 0) · `capybara/docs/manuals/AUTH-USER-RETEST-CLEAN.md`

### Out of scope
- Host invite/Sign UI · bootstrap contract change · membership DDL · implement steps (focus dialog later)

### Проверка
Checklist Present; cites Admin delete by address / synthetic `{normalizeAddress}@capybara.local`; no invent live Auth PASS.
