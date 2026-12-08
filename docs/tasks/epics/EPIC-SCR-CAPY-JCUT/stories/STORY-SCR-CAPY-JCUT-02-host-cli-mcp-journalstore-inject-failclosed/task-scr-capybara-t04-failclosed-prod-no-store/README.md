## Task workspace — `task-scr-capybara-t04-failclosed-prod-no-store`

- Story: [`../STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md`](../STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T09:52:46Z
**Wave:** `pkg-000114-20261128-capy-jcut-02-host-cli-mcp-journalstore-inject-failclosed`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JCUT-02 · `task-scr-capybara-t04-failclosed-prod-no-store`
**Scaffolded:** 2026-11-28T09:46:38Z
---

## Task: implement — FailClosed prod journal without store

### Цель
Production journal R/W without store → FailClosed; store Present → NDJSON not primary for new writes (AC-J02/AC-J03 · Q6).

### Code Facts
- writers accept `journalStore` Present Soft≠Live (PGDUR-04)
- FailClosed prod path **Absent**/Unknown until P3
- `Dockerfile` no `logs/` COPY (story claim)
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] AC-J02 FailClosed when Absent on prod journal path
- [x] AC-J03 store Present → NDJSON not primary
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `packages/core/src/debt/debtWriter.js`
- `advanceWriter.js`
- `ndjsonLogWriter.js`
- `Action path FailClosed seam as needed `

### Out of scope
- invent Live Pass from
- Import · RLS

### Проверка
FailClosed Soft≠Live
