# P4 Audit — STORY-SCR-CAPY-PGDUR-06 (Durable cast path assert)

- **Тип:** hard audit code vs AC · Soft≠Live Residual · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-27
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** pipeline [`STORY-SCR-CAPY-PGDUR-06-….md`](../tasks/epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert/STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md)
- **Pkg tip:** `pkg-000104-20261127-capy-pgdur-06-durable-cast-invite-path-assert`
- **Bullrun ($bullrun):** [`run-summary-20261127-2019-….md`](../tasks/run-reports/run-summary-20261127-2019-STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md) — actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert/story-acceptance-gate-STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md) → P3 **PASS** Residual Soft≠Live `2026-11-27T20:19:13Z` · OPEN=0 · npm 607
- **Deliverables:** `runtime.storeKind` · `describeAuthEnvPresence` `store_kind=` · Soft cast-wire unit · REQ/arch/manual honesty
- **Метод:** Read/Grep + mocha PGDUR-06 + `npm test` · Soft≠Live · Live cast Residual OK · no invent Live Pass
- **Правило:** findings only; no implementation; no P5/P8.

---

## Disposition

| Item | State |
|------|-------|
| Soft assert (store kind + cast-wire) | **Present** Soft≠Live |
| Live cast Pass | **Residual OK** (PGDUR-05 / EDGE-08) — **not** claimed |
| REQ-12 Done | **Not claimed** |
| OPEN TASKED | **0** |

---

## Scope

| Item | Anchor |
|------|--------|
| AC-P06-01…05 · t01–t04 | story §Acceptance Criteria |
| OOS | Invent Live Pass · tip flip PGDUR-05 · journal work · pool/parent env as durability switch |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| AC-P06-01: createClient → storeKind=`postgres` + Postgres stores | `resolveMembershipInviteStores` · `createAuthRuntime.storeKind` · harness | **Pass** |
| AC-P06-02: invite+auth same runtime stores | `server.authRuntime` · harness inject equality · `inviteHttp`/`authHttp` source `runtime.*Store` | **Pass** |
| AC-P06-03: no createClient → FailClosed | storeKind `fail-closed` · FailClosed* throw · harness | **Pass** |
| AC-P06-04: presence/startup `store_kind=` no secrets | `describeAuthEnvPresence` · `start.js` logs · harness no secret leak | **Pass** |
| AC-P06-05 Soft≠Live Residual OK | harness honesty · manuals Residual · REQ-12 Soft note | **Pass** (honesty) |
| Suite | PGDUR-06 harness **5/5** · `npm test` **607** | **Pass** |

**AC verdict: Pass Soft≠Live Residual. OPEN = 0.**

**Verdict: PASS** · disposition **Residual OK** (Live cast Absent)

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-PGDUR-06 | 🟢 Done · Residual · OPEN=0 · npm 607 | **Confirm Done Soft≠Live Residual** |
| t01 presence-store-kind | 🟢 Done | **Confirm Done** |
| t02 soft-unit-cast-wire-stores | 🟢 Done | **Confirm Done** |
| t03 req12-verified-state-refresh | 🟢 Done | **Confirm Done** (docs Soft) |
| t04 checklist-honesty-pointer | 🟢 Done | **Confirm Done** |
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
| F-RES-01 | Live cast Pass Residual OK (PGDUR-05 / EDGE-08) | Operator live cast evidence — do not invent |
| F-RES-02 | Soft unit ≠ invent REQ-12 Done | After live Pass only |

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| Silent RAM SoT when createClient Absent | **None** (FailClosed) |
| Secrets in `store_kind` presence line | **None** |
| Full `npm test` green (607) | **Confirm** Soft≠Live |

---

## 4. Next label only

- OP: P4 **PASS** · OPEN=0 · Residual OK · may P7 skip / Done Soft≠Live Residual / P8 per OP (VAL does not advance).
- No invent Live Pass / REQ-12 Done.
