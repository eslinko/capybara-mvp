## Task workspace — `task-scr-capybara-t04-backlog-validation-gate-sync`

- Story: [`../STORY-SCR-CAPY-SBPORT-04-live-proof-honesty.md`](../STORY-SCR-CAPY-SBPORT-04-live-proof-honesty.md)
- Gap: F-INFO-01 (P5 audit follow-up)

---
**Приоритет:** P1  
**Сложность:** S  
**Статус:** 🟢 Done  
**Wave:** `run_mode=capysbport04_audit_followup` · pkg tip immutable `pkg-000082`  
**Skill declared:** code-documenter  
**Decision Ref:** [`audit-STORY-SCR-CAPY-SBPORT-04-2026-11-24.md`](../../../../../../../../scripts/docs/analysis/audit-STORY-SCR-CAPY-SBPORT-04-2026-11-24.md) · F-INFO-01  
**Scaffolded:** 2026-11-24T14:53:25Z  
---

## Task: implement — Sync backlog Validation Gate checkbox

### Цель
Backlog source Validation Gate checkbox still `[ ]` while pipeline gate PASS / AC `[x]`. Sync SSOT checkbox(es) to match gate PASS. Do not invent live Supabase bind PASS. Do not claim REQ-09 Done. Story Done stays yes.

### Code Facts
- Pipeline gate PASS `2026-11-24T14:50:14Z`
- Backlog [`STORY-SCR-CAPY-SBPORT-04-live-proof-honesty.md`](../../../../../../backlog-stories/capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-04-live-proof-honesty.md) §Validation Gate still unchecked (audit F-INFO-01)

### AC/DoD
- [x] Backlog Validation Gate checkbox matches gate PASS (AC-S05 documented / residual labeled)

### Где менять
- `capybara/docs/tasks/backlog-stories/capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-04-live-proof-honesty.md`
- Soft: pipeline story Validation Gate line if drifted

### Out of scope
- Live Supabase bind Pass invent · REQ-09 Accepted · port/wiring · move active pkg

### Проверка
Checkbox `[x]` aligned with gate PASS; no live PASS invent.
