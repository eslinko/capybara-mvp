## Task workspace — `task-scr-capybara-t09-audit-f-doc-02-backlog-index-footer-links`

- Story: [`../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md`](../STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md)

---
**Приоритет:** P0
**Сложность:** S
**Статус:** Done Soft≠Live
**Wave:** `run_mode=capyjnorm01_p7_followup` · tip pkg-000123 immutable
**Skill declared:** javascript-pro (docs-only · N/A code)
**Decision Ref:** [`reaudit-STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes-2026-12-05.md`](../../../../../analysis/reaudit-STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes-2026-12-05.md) · **F-DOC-02**
**Scaffolded:** `2026-12-05T08:40:55Z`
**Closed:** `2026-12-05T08:43:27Z`
**Gap:** F-DOC-02 Low Soft≠Live **CLOSED ** (root INDEX footer)
---

## Task: docs — fix backlog-stories/INDEX.md JNORM epic footer links

### Цель
Починить root `backlog-stories/INDEX.md` EPIC-SCR-CAPY-JNORM footer `../requirements|architecture|analysis` → `../../…` Soft≠Live.

### Code Facts (docs)
- package Parent links (t07) → `../../../…` **resolve EXISTS ** Soft≠Live
- root `capybara/docs/tasks/backlog-stories/INDEX.md` footer **fixed ** → `../../requirements|architecture|analysis` **EXISTS ** Soft≠Live (`2026-12-05T08:43:27Z`)
- tip pkg-000123 unchanged Soft≠Live

### Gap
P7 residual F-DOC-02 Soft≠Live — **CLOSED ** (root INDEX footer).

### AC/DoD
- [x] `capybara/docs/tasks/backlog-stories/INDEX.md` EPIC-SCR-CAPY-JNORM footer REQ / Arch / Interview links resolve to `capybara/docs/requirements|architecture|analysis/…` Soft≠Live
- [x] ≠ invent product AC · Soft≠Live · tip pkg unchanged · Story Done stays yes

### Где менять
- `capybara/docs/tasks/backlog-stories/INDEX.md` (footer only) — Done

### Проверка
`python3 -c` resolve `../../requirements|architecture|analysis` from `backlog-stories/` Soft≠Live — EXISTS Soft≠Live
