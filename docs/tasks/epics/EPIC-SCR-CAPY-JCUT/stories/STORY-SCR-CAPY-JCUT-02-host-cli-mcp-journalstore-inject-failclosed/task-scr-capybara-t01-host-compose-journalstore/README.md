## Task workspace — `task-scr-capybara-t01-host-compose-journalstore`

- Story: [`../STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md`](../STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md)

---
**Приоритет:** P0
**Сложность:** M
**Статус:** 🟢 Done
**Closed:** 2026-11-28T09:52:46Z
**Wave:** `pkg-000114-20261128-capy-jcut-02-host-cli-mcp-journalstore-inject-failclosed`
**Skill declared:** javascript-pro
**Decision Ref:** backlog JCUT-02 · `task-scr-capybara-t01-host-compose-journalstore`
**Scaffolded:** 2026-11-28T09:46:38Z
---

## Task: implement — Host compose PostgresJournalStore

### Цель
Wire `PostgresJournalStore` from same Auth `createClient` in host compose (Q4).

### Code Facts
- `host/` grep `journalStore` / `PostgresJournalStore` = **0**
- `createAuthRuntime` Present (`host/authHttp.js`)
- `PostgresJournalStore` Present Soft≠Live (`packages/core/src/journals/PostgresJournalStore.js`)
- Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### AC/DoD
- [x] AC-J02 host inject when client Present
- [x] Soft≠Live · ≠ invent Live Pass / REQ-14 Done

### Где менять
- `host/authHttp.js`
- `host/start.js` (+ compose seam)

### Out of scope
- Import script
- RLS policy bodies
- invent Live Pass

### Проверка
compose Present Soft≠Live
