## Task workspace — `task-scr-capybara-t01-failure-scenarios`

- Story: [`../STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md`](../STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md)
- Prerequisite: MINT-01..04 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000016-20261012-capy-mint-05-brief`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-05 · t01 · VALIDATION §5  
**Scaffolded:** 2026-10-12T11:01:52Z  
**Closed:** 2026-10-12T11:04:32Z  
---

## Task: docs — failure scenarios

### Цель
Зафиксировать operator pain и 3–5 сценариев (no MATIC, bad RPC, bad PK, revert, success).

### Code Facts
- VALIDATION §5: `#status` stays `display: none`; zero MATIC / placeholder RPC looks like an empty screen.
- TECH §6 already titled «Сценарии приёмки». This task checks or completes the scenario table in the brief or TECH. No HTML/JS edits.

### AC/DoD
- [x] (P0) Таблица сценарий → ожидаемое поведение терминала/status
- [x] (P0) Ссылка на VALIDATION §5

### Где менять
- brief и/или `TECH-mint-matrix-debug-terminal.md`

### Out of scope
- Код mint

### Проверка
Peer read.
