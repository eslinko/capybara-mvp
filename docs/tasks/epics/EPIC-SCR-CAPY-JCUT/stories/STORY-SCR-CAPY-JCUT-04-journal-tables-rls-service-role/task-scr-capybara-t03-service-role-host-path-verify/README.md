## Task workspace — `task-scr-capybara-t03-service-role-host-path-verify`

- Story: [`../STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role.md`](../STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role.md)

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done Soft  
**Closed:** 2026-11-28T10:06:52Z  
**Wave:** `pkg-000116-20261128-capy-jcut-04-journal-tables-rls-service-role`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog JCUT-04 · `task-scr-capybara-t03-service-role-host-path-verify`  
**Scaffolded:** 2026-11-28T10:04:58Z  
---

## Task: implement — Service-role host path verify Soft≠Live

### Цель
Soft/Live check host service_role still reads/writes Soft≠Live (Q7 · AC-J07).

### Code Facts
- Soft Present GRANT ALL … TO service_role Soft · resolveJournalStore / createServiceSupabaseClient Soft
- Soft harness jcut04 Soft≠Live
- Live RLS apply / Live Pass: **Absent** → soft JCUT-05
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] Soft service-role host path Soft≠Live
- [x] Soft≠Live ≠ invent Live Pass alone

### Где менять
- Soft unit Soft · migration GRANT Soft

### Out of scope
- invent REQ-14 Done
- invent Live Pass alone · Live Pass → soft JCUT-05

### Проверка
Soft service-role path Soft≠Live · jcut04 t03 · npm 664
