## Task workspace — `task-scr-capybara-t01-dual-proof-one-bootstrap`

- Story: [`../STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap.md`](../STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap.md)
- Prerequisite: AUTH-04 Done · EDGE-02 Done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000084-20261125-capy-auth-05-founder-first-dual-sign-bootstrap`  
**Skill declared:** code-documenter  
**Decision Ref:** backlog AUTH-05 · `task-scr-capybara-t01-dual-proof-one-bootstrap`  
**Scaffolded:** 2026-11-25T14:53:20Z  
**Closed:** 2026-11-25T14:56:09Z  
---

## Task: docs — Dual-proof → one bootstrap path

### Цель
Document operator path: parent Sign + pool Sign → `POST /auth/bootstrap`.

### Code Facts
- Operator surface Present — `docs/manuals/FOUNDER-FIRST-DUAL-SIGN-BOOTSTRAP.md` §2
- IDENTITY §3.2 Present with A1 lock
- Arch-04 bootstrap sequence cited

### AC/DoD
- [x] AC-G2-02: Operator path documents dual AddressProof → one bootstrap (A1) without changing bootstrap AC-A05/A06 field separation

### Где менять
- `FOUNDER-FIRST-DUAL-SIGN-BOOTSTRAP.md` · IDENTITY §3.2

### Out of scope
- Invent split-bootstrap · invite HTTP · Sign manual address

### Проверка
Path docs Present; dual proofs → one bootstrap; field separation unchanged.
