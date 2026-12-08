## Task workspace — `task-scr-capybara-t01-live-import-pre-post-counts`

- Story: [`../STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy.md`](../STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟡 Residual
**Closed residual:** 2026-11-28T10:12:55Z
**Wave:** `pkg-000117-20261128-capy-jcut-05-live-cutover-evidence-redeploy`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JCUT-05 · `task-scr-capybara-t01-live-import-pre-post-counts`
**Scaffolded:** 2026-11-28T10:09:54Z
---

## Task: implement — Live import pre/post counts Soft≠Live

### Цель
Operator Live apply + pre/post row counts Soft≠Live residual if Live unavailable (Q9·U4 · AC-J06).

### Code Facts
- import script Present · dry-run (`live_pass: false`) Soft≠Live
- Live apply / row counts Live **Absent** residual
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] residual honesty — Live counts **Absent ** Soft≠Live
- [x] Soft≠Live · ≠ invent Live Pass alone
- [ ] Live AC-J06 counts Pass — **OPEN Residual**

### Где менять
- Live operator run · Pass evidence (only post Live Pass)

### Out of scope
- invent Pass without counts
- invent Live Pass from

### Проверка
Live counts Soft≠Live residual honesty · residual md
