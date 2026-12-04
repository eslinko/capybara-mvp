## Task workspace — `task-scr-capybara-t03-smoke-checklist`

- Story: [`../STORY-SCR-CAPY-EVM-06-tests-and-smoke.md`](../STORY-SCR-CAPY-EVM-06-tests-and-smoke.md)
- Prerequisite: t01 green

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** ✅ Done  
**Wave:** `pkg-000028-20261014-capy-evm-06-tests-and-smoke`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog EVM-06 · t03  
**Scaffolded:** 2026-10-14T14:38:12Z  
**Closed:** 2026-10-14T14:47:37Z  
---

## Task: Smoke checklist

### Цель
Steps 1–4 + result table; файл только при implement.

### Interview lock
Q2=A: blockscan without a scanner API key is success, even if slow. Q5=A: the WARN must not require Polygonscan. Q7 is not D. A time abort is allowed and must be recorded. Fast API path is not required. Do not invent a pass.

### Code Facts
- This scaffold does not create the verification note.
- P3 writes the note in this task folder with pass/fail and a date from `--print-utc-now`.
- Local `.env` stays uncommitted. The note must not contain an RPC key or a private key.
- Steps: DogeOS RPC + `CAPY_CHAIN_ID=6281971` + token/wallets; no `SCANNER_API_KEY` / `POLYGONSCAN_API_KEY`; action 2 finishes by blockscan or a recorded time abort.

### AC/DoD
- [x] Smoke checklist подписан оператором (pass/fail + дата) при execute
- [x] Operator smoke signed

### Где менять
- verification note in this task folder, created only at P3

### Out of scope
- Creating the note in P1
- CI против публичного DogeOS RPC
- Бенч скорости blockscan

### Проверка
Read the signed note. Confirm it has pass or fail, a date, and no secret.
