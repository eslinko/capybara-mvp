# P4 Audit — STORY-SCR-CAPY-EDGE-13 (Host RAM store honesty cleanup)

- **Тип:** hard audit code/docs vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-27
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** pipeline [`STORY-SCR-CAPY-EDGE-13-….md`](../tasks/epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup/STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md)
- **Pkg tip:** `pkg-000105-20261127-capy-edge-13-host-ram-store-honesty-cleanup`
- **Bullrun ($bullrun):** [`run-summary-20261127-2026-….md`](../tasks/run-reports/run-summary-20261127-2026-STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md) — actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup/story-acceptance-gate-STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md) → P3 **PASS** `2026-11-27T20:26:10Z` · OPEN=0 · npm 611
- **Deliverables:** `FailClosedVerifiedAddressProofStore` · `start.js` honesty · edge13 harness · residual one-liner
- **Метод:** Read/Grep + mocha EDGE-13 + `npm test` · Soft≠Live · no invent Live Pass · tip no flip EDGE-08
- **Правило:** findings only; no implementation; no P5/P8.

---

## Scope

| Item | Anchor |
|------|--------|
| AC-E13-01…05 · t01–t04 | story §Acceptance Criteria |
| OOS | Delete RAM classes · invent Live Pass · tip flip EDGE-08 |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| AC-E13-01: `start.js` header matches compose | `host/start.js` postgres / fail-closed / memory-inject · not in-memory residual as SoT · harness | **Pass** |
| AC-E13-02: production resolve without inject ≠ Memory primary | `resolveMembershipInviteStores` → postgres \| fail-closed only when no inject | **Pass** |
| AC-E13-03: FailClosed ≠ unlabeled Memory proof | `FailClosedVerifiedAddressProofStore` on all FailClosed branches · harness kind `fail-closed-verified-proof` | **Pass** |
| AC-E13-04: inject Memory still green | harness memory-inject · Membership/Invite/Proof inject | **Pass** |
| AC-E13-05 Soft≠Live | harness honesty · `MEMBERSHIP-INVITE-REDEPLOY-RESIDUAL.md` EDGE-13 one-liner · arch-12/04 | **Pass** |
| Suite | EDGE-13 harness **4/4** · `npm test` **611** | **Pass** |

**AC verdict: Pass. OPEN = 0.**

**Verdict: PASS**

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-EDGE-13 | 🟢 Done · OPEN=0 · npm 611 | **Confirm Done** Soft≠Live |
| t01 start-js-header-honesty | 🟢 Done | **Confirm Done** |
| t02 failclosed-proof-store-label | 🟢 Done | **Confirm Done** |
| t03 unit-inject-memory-green | 🟢 Done | **Confirm Done** |
| t04 manual-residual-one-liner | 🟢 Done | **Confirm Done** |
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
| F-INFO-01 | Soft≠Live: docs/unit ≠ invent Live Pass · EDGE-08 tip flip deferred | Operator live evidence when ready — do not invent |
| F-INFO-02 | Live Residual continued (EDGE-08 / PGDUR-05) | Honesty fence · not OPEN |

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| FailClosed mounts unlabeled Memory proof | **None** |
| Inject Memory removed | **None** (AC-P08 green) |
| Full `npm test` green (611) | **Confirm** Soft≠Live |

---

## 4. Next label only

- OP: P4 **PASS** · OPEN=0 · may P7 skip / Done / P8 per OP (VAL does not advance).
- No invent Live Pass; tip no flip EDGE-08.
