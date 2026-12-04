## Task workspace — `task-scr-capybara-t02-deny-anon-authenticated`

- Story: [`../STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role.md`](../STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft  
**Closed:** 2026-11-28T10:06:52Z  
**Wave:** `pkg-000116-20261128-capy-jcut-04-journal-tables-rls-service-role`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JCUT-04 · `task-scr-capybara-t02-deny-anon-authenticated`  
**Scaffolded:** 2026-11-28T10:04:58Z  
---

## Task: implement — Deny anon/authenticated Soft

### Цель
Default deny anon/authenticated R/W Soft (Q7 · AC-J07 fail-closed open-table posture).

### Code Facts
- Soft Present REVOKE ALL … FROM anon, authenticated Soft · no permissive CREATE POLICY Soft
- Soft≠Live · ≠ invent Live Pass / Live RLS apply / REQ-14 Done

### AC/DoD
- [x] AC-J07 deny open tables Soft
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- same migration Soft

### Out of scope
- per-family JWT claim invent
- wholesale identity RLS redesign

### Проверка
Soft deny posture Soft≠Live · jcut04 t02 · npm 664
