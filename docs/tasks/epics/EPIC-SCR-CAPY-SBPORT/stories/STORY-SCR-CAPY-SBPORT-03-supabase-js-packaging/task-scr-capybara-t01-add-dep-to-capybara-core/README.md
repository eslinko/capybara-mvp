## Task workspace — `task-scr-capybara-t01-add-dep-to-capybara-core`

- Story: [`../STORY-SCR-CAPY-SBPORT-03-supabase-js-packaging.md`](../STORY-SCR-CAPY-SBPORT-03-supabase-js-packaging.md)
- Prerequisite: soft SBPORT-01 factory Present · SBPORT-02 host selection Present

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `pkg-000081-20261124-capy-sbport-03-supabase-js-packaging`  
**Skill declared:** devops-engineer  
**Decision Ref:** backlog SBPORT-03 · `task-scr-capybara-t01-add-dep-to-capybara-core`  
**Scaffolded:** 2026-11-24T14:38:48Z  
---

## Task: implement — Add dep to @capybara/core

### Цель
Add `@supabase/supabase-js` to `@capybara/core` and update workspace lockfile. Do not invent AC. Do not claim REQ-09 Done from packaging alone.

### Code Facts
- `@capybara/core` deps: `dotenv` · `ethers` only — `@supabase/supabase-js` **Absent**
- Dockerfile: `COPY packages/core` + `npm install --omit=dev --workspace=@capybara/core` Present

### AC/DoD
- [x] Production image can `require` live port dependency (supports AC-S01)

### Где менять
- capybara/packages/core/package.json · capybara/package-lock.json

### Out of scope
- Port algorithm (SBPORT-01) · host selection (SBPORT-02) · live MetaMask proof

### Проверка
Dep Present in install/image path; secrets env-only / not baked.
