## Task workspace — `task-scr-capybara-t03-no-secret-bake`

- Story: [`../STORY-SCR-CAPY-SBPORT-03-supabase-js-packaging.md`](../STORY-SCR-CAPY-SBPORT-03-supabase-js-packaging.md)
- Prerequisite: soft SBPORT-01 factory Present · SBPORT-02 host selection Present

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000081-20261124-capy-sbport-03-supabase-js-packaging`  
**Skill declared:** devops-engineer  
**Decision Ref:** backlog SBPORT-03 · `task-scr-capybara-t03-no-secret-bake`  
**Scaffolded:** 2026-11-24T14:38:48Z  
---

## Task: implement — No secret bake

### Цель
Confirm credentials remain env-only; do not bake SUPABASE_URL/keys/Auth users into image or commit secrets. Do not invent AC. Do not claim REQ-09 Done from packaging alone.

### Code Facts
- `@capybara/core` deps: `dotenv` · `ethers` only — `@supabase/supabase-js` **Absent**
- Dockerfile: `COPY packages/core` + `npm install --omit=dev --workspace=@capybara/core` Present

### AC/DoD
- [x] Secrets not committed / not baked (AC-S04 class)

### Где менять
- capybara/Dockerfile · .dockerignore / env surfaces (env-only)

### Out of scope
- Port algorithm (SBPORT-01) · host selection (SBPORT-02) · live MetaMask proof

### Проверка
Dep Present in install/image path; secrets env-only / not baked.
