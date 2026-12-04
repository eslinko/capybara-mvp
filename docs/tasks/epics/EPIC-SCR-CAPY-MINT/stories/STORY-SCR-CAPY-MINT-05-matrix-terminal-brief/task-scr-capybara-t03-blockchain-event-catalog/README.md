## Task workspace — `task-scr-capybara-t03-blockchain-event-catalog`

- Story: [`../STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md`](../STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md)
- Prerequisite: t02

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000016-20261012-capy-mint-05-brief`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog MINT-05 · t03  
**Scaffolded:** 2026-10-12T11:01:52Z  
**Closed:** 2026-10-12T11:04:32Z  
---

## Task: docs — blockchain event catalog

### Цель
Полный список строк, которые обязаны появиться. Запрет сырого private key.

### Code Facts
- TECH §4 «Logger API» and §5 instrumentation exist as the contract draft. This task aligns the catalog with the story list. No logger implementation.

### AC/DoD
- [x] (P0) Минимум: start submit, config present, RPC host (без API key), provider connect, wallet address, amountWei, tx sent/hash, wait, receipt summary, catch full error fields
- [x] (P0) Levels: `info` / `ok` / `err`
- [x] (P0) Сырой private key не логируется

### Где менять
- brief и/или TECH

### Out of scope
- Реализация logger (MINT-06)

### Проверка
Checklist для MINT-06.
