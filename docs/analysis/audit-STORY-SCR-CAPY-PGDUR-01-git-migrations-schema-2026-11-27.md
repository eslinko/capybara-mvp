# P4 Audit — STORY-SCR-CAPY-PGDUR-01 (Git-owned Postgres migrations / logical schema)

- **Тип:** hard audit SQL + docs vs AC · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-27
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** pipeline [`STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md`](../tasks/epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-01-git-migrations-schema/STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md) · backlog twin
- **Pkg tip:** `pkg-000098-20261127-capy-pgdur-01-git-migrations-schema`
- **Bullrun ($bullrun):** [`…/STORY-SCR-CAPY-PGDUR-01-git-migrations-schema/`](../tasks/epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-01-git-migrations-schema/) · run-summary [`run-summary-20261127-1755-….md`](../tasks/run-reports/run-summary-20261127-1755-STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md) — actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-01-git-migrations-schema/story-acceptance-gate-STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md) → P3 **PASS** `2026-11-27T17:55:15Z` · OPEN=0 · npm 576
- **Migrations:** `capybara/supabase/migrations/20261127175330_pgdur01_identity_tables.sql` · `20261127175331_pgdur01_proof_and_journals.sql`
- **Метод:** Read/Glob/Grep + mocha PGDUR-01 + `npm test` · Soft≠Live · no invent Live apply / REQ-12 Done
- **Правило:** findings only; no implementation; no P5/P8.

---

## Scope

| Item | Anchor |
|------|--------|
| AC-M01…M05 · t01–t04 | story §Acceptance Criteria / Technical subtasks |
| OOS | PGDUR-02 adapters · 03 proof write · 04 journal writers · 05 Live Pass · `pg` driver · Auth users DDL · challenge/bearer/sign_token tables |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| AC-M01: seven locked tables under `capybara/supabase/migrations/` | `20261127175330_*.sql` → families/memberships/invites · `20261127175331_*.sql` → verified_address_proofs + 3 journals · harness AC-M01 | **Pass** |
| Filenames `YYYYMMDDHHMMSS_<slug>.sql` | only two `.sql` files; both match `/^\d{14}_.+\.sql$/` | **Pass** |
| AC-M02: Supabase Postgres same Auth project family (not Mongo) | `supabase/README.md` apply seam Soft≠Live · SQL `public.*` | **Pass** (docs seam; Live apply **not** claimed) |
| AC-M03: no challenge/bearer/sign_token tables | Grep migrations · harness FORBIDDEN_TABLES | **Pass** |
| AC-M04: columns ↔ MembershipStore / InviteStore / AddressProof + `mode` | families: id/label/pool_address/bootstrapped · memberships: family_id/role/address/user_id · invites: from/to/role/family_id/status/display_name/from_membership_id · proofs: address/challenge_id/verified_at/verified_at_ms · journals: mode ∈ {mock,gfl_reality} + payload jsonb | **Pass** |
| AC-M05: npm/docs ≠ REQ-12 Done | README Soft≠Live · harness honesty | **Pass** |
| Suite | PGDUR-01 harness **4/4** · `npm test` **576** | **Pass** |

**AC verdict: Pass. OPEN = 0.**

**Verdict: PASS**

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-PGDUR-01 | 🟢 Done · OPEN=0 · npm 576 | **Confirm Done** · seven tables Present Soft≠Live |
| t01 migrations-directory | 🟢 Done | **Confirm Done** |
| t02 identity-tables | 🟢 Done | **Confirm Done** |
| t03 proof-and-journals | 🟢 Done | **Confirm Done** |
| t04 apply-existing-supabase-project | 🟢 Done | **Confirm Done** (seam docs; Live apply Residual) |
| Incomplete TASKED | — | **0** |

---

## 2. Findings by severity

| Severity | OPEN | CLOSED |
|----------|------|--------|
| Critical | 0 | 0 |
| High | 0 | 0 |
| Medium | 0 | 0 |
| Low | 0 | 0 |
| Info | 0 | 0 |

### Residual (not OPEN TASKED)

| ID | Note | How close (disposition only) |
|----|------|------------------------------|
| F-INFO-01 | Live migration apply to Auth Supabase project not evidenced this audit | Operator apply when ready — do not invent Live Pass |
| F-INFO-02 | Soft≠Live: SQL/npm ≠ invent REQ-12 Done / Phase 3 Done | Honesty fence · PGDUR-02…05 remain |
| F-INFO-03 | Runtime still in-memory stores (adapters OOS) | PGDUR-02 — name≠create invent here |

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| Empty stub SQL invent | **None** (two non-empty migrations) |
| Forbidden ephemeral auth tables DDL | **None** |
| Silent invent columns beyond as-is + mode/family_id optional | **None** observed vs store/proof JSDoc |
| Full `npm test` green (576) | **Confirm** |

---

## 4. Next label only

- OP: P4 **PASS** · OPEN=0 · may P7 skip / Done / P8 per OP (VAL does not advance).
- No code/SQL patches; no invent Live apply / REQ-12 Done.
