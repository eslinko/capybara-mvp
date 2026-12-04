## Task workspace — `task-scr-capybara-t03-proof-and-journals`

- Story: [`../STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md`](../STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md)
- Prerequisite: t01 Soft

---
**Приоритет:** P0  
**Сложность:** M  
**Статус:** 🟢 Done · P4 **Pass** (VAL 2026-11-27)  
**Closed:** 2026-11-27T17:55:15Z  
**Wave:** `pkg-000098-20261127-capy-pgdur-01-git-migrations-schema`  
**Skill declared:** javascript-pro  
**Decision Ref:** backlog PGDUR-01 · `task-scr-capybara-t03-proof-and-journals`  
**Scaffolded:** 2026-11-27T17:52:09Z  
---

## Task: implement — Proof + journals

### Цель
SQL for `verified_address_proofs` · `activity_journal_entries` · `advance_journal_entries` · `debt_journal_entries`. Journal tables include `mode` ∈ {`mock`,`gfl_reality`}. Columns from AddressProof + as-is — no invent.

### Code Facts
- AddressProof via `verifyAddressProof` (core auth)
- Journals NDJSON as-is until PGDUR-04 writers
- Migration: `supabase/migrations/20261127175331_pgdur01_proof_and_journals.sql` Present

### AC/DoD
- [x] AC-M01: proof + three journal tables among seven locked names
- [x] AC-M03: no challenge/bearer/sign_token tables
- [x] AC-M04: columns + `mode` locked — no silent invent

### Где менять
- `capybara/supabase/migrations/*.sql` (P3)

### Out of scope
- NDJSON bulk import · `pg` driver · journal writers (PGDUR-04) · proof write path (PGDUR-03)

### Проверка
Four tables Present · `mode` check · acceptance-verification
