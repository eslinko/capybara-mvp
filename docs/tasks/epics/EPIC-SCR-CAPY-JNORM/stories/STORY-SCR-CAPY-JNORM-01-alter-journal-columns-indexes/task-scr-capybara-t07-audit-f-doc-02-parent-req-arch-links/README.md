## Task workspace — `task-scr-capybara-t07-audit-f-doc-02-parent-req-arch-links`

- Story: [`../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md`](../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md)

---
**Приоритет:** P0
**Сложность:** S
**Статус:** 🟢 Done Soft≠Live
**Closed:** `2026-12-05T08:33:08Z`
**Wave:** `run_mode=capyjnorm01_audit_followup` · tip pkg-000123 immutable
**Skill declared:** javascript-pro (docs-only · N/A code)
**Decision Ref:** [`audit-STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes-2026-12-05.md`](../../../../../analysis/audit-STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes-2026-12-05.md) · **F-DOC-02** CLOSED
**Scaffolded:** `2026-12-05T08:32:14Z`
**Gap:** F-DOC-02 Low Soft≠Live
---

## Task: docs — fix Parent REQ / Architecture relative links

### Цель
Починить relative links Parent REQ / Architecture в backlog JNORM package Soft≠Live.

### Code Facts (docs)
- story Meta · `../../../requirements/16-…` · `../../../architecture/16-…/02-…` → targets Present Soft≠Live
- INDEX / EPIC · Parent / Architecture `../../../…` Present Soft≠Live
- Soft≠Live · tip pkg unchanged

### AC/DoD
- [x] `STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md` Meta Parent REQ / Architecture links resolve to `capybara/docs/requirements/…` · `capybara/docs/architecture/…`
- [x] package `INDEX.md` + `EPIC-SCR-CAPY-JNORM.md` Parent / Architecture links fixed same Soft≠Live
- [x] no invent product AC · Soft≠Live · tip pkg unchanged

### Проверка
`test -f` resolved targets via `../../../requirements|architecture` Soft≠Live — PASS
