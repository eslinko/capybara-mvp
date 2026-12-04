# P4 Audit — STORY-SCR-CAPY-AUTH-07 (Bootstrap require verified proof)

- **Тип:** hard audit code vs AC · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-27
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** pipeline [`STORY-SCR-CAPY-AUTH-07-….md`](../tasks/epics/EPIC-SCR-CAPY-AUTH/stories/STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof/STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof.md)
- **Pkg tip:** `pkg-000103-20261127-capy-auth-07-bootstrap-require-verified-proof`
- **Bullrun ($bullrun):** [`run-summary-20261127-2010-….md`](../tasks/run-reports/run-summary-20261127-2010-STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof.md) — actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-AUTH/stories/STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof/story-acceptance-gate-STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof.md) → P3 **PASS** `2026-11-27T20:10:56Z` · OPEN=0 · npm 602
- **Deliverables:** `assertVerifiedProofRecorded` · `authHttp` object-path · `EAUTH_BOOTSTRAP_UNVERIFIED` · harness · REQ/arch Soft notes
- **Метод:** Read/Grep + mocha AUTH-07 + `npm test` · Soft≠Live · no invent Live Pass / REQ-04 Accepted
- **Правило:** findings only; no implementation; no P5/P8.

---

## Scope

| Item | Anchor |
|------|--------|
| AC-A07-01…04 · t01–t04 | story §Acceptance Criteria / Technical subtasks |
| OOS | Live MetaMask invent · money-sign · new REQ · delete memory doubles |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| AC-A07-01: missing durable verified row → reject | `assertVerifiedProofRecorded` → `EAUTH_BOOTSTRAP_UNVERIFIED` · `resolveBootstrapProof` object-path · harness forge `{address}` / invented challengeId | **Pass** |
| AC-A07-02: after verify row Present → bootstrap accepts | harness challenge→verify→bootstrap 200 · store `listByChallengeId` match | **Pass** |
| AC-A07-03: address mismatch vs stored row → reject | assert → `EAUTH_BOOTSTRAP_PROOF_MISMATCH` · harness | **Pass** |
| Host object-path wire | `host/authHttp.js` `resolveBootstrapProof` awaits assert before return | **Pass** |
| Error mapping | `mapAuthError` maps `EAUTH_BOOTSTRAP_UNVERIFIED` / mismatch → 400 | **Pass** |
| AC-A07-04 Soft≠Live | harness honesty · REQ AC-A05 Soft footnote · arch-04 Soft note | **Pass** |
| Suite | AUTH-07 harness **8/8** · `npm test` **602** | **Pass** |

**AC verdict: Pass. OPEN = 0.**

**Verdict: PASS**

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-AUTH-07 | 🟢 Done · OPEN=0 · npm 602 | **Confirm Done** Soft≠Live |
| t01 host-bootstrap-gate-verified-proof | 🟢 Done | **Confirm Done** |
| t02 thin-assert-verified-row | 🟢 Done | **Confirm Done** |
| t03 unit-soft-forge-reject-happy | 🟢 Done | **Confirm Done** |
| t04 docs-req04-arch04-extend | 🟢 Done | **Confirm Done** |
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
| F-INFO-01 | Soft≠Live: unit ≠ invent Live Pass / REQ-04 Accepted | Operator live founder bootstrap evidence when ready — do not invent |
| F-INFO-02 | Alternate `challengeId+signature` path still uses live `verifyAddressProof` (not store gate) | Story-scoped: object-path must not skip durable gate · alternate by design |

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| Object-path forge `{address}` accepted | **None** |
| Invented challengeId without store row accepted | **None** |
| Full `npm test` green (602) | **Confirm** |

---

## 4. Next label only

- OP: P4 **PASS** · OPEN=0 · may P7 skip / Done / P8 per OP (VAL does not advance).
- No code patches; no invent Live Pass / REQ-04 Accepted.
