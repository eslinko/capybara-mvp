## Task workspace — `task-scr-capybara-t02-evidence-checklist`

- Story: [`../STORY-SCR-CAPY-WPROOF-04-mobile-metamask-browser-url.md`](../STORY-SCR-CAPY-WPROOF-04-mobile-metamask-browser-url.md)
- Prerequisite: t01 procedure

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000076-20261124-capy-wproof-04-mobile-metamask-browser-url`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog WPROOF-04 · `task-scr-capybara-t02-evidence-checklist`  
**Scaffolded:** 2026-11-24T08:32:32Z  
---

## Task: document — Evidence checklist

### Цель
Pass/fail checklist vs AC-W08 B / AC-W01: cancel+retry same URL; `/result` non-terminal reject; POC keeps polling. Same page JS as Channel A. Do not invent AC.

### Code Facts
- Arch-02 Channel B · wallet_reject leaves pending.
- Evidence checklist **Absent**.

### AC/DoD
- [x] Documented + executable MetaMask-browser unique-token flow (AC-W08 B)
- [x] AC-W01 on this channel (live cell may be Residual — honesty)

### Где менять
- Evidence checklist next to Channel B procedure

### Out of scope
- Invent live PASS · dual-channel matrix body (06) · encoding fork.

### Проверка
Checklist maps verbatim to AC-W08 B / cancel+retry / poll locks.
