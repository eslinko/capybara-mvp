# Analysis: wallet POC delivery model ↔ Zeya888 methodology

**UTC:** `2026-11-23`  
**Profile:** `capybara`  
**Rules:** [`.cursor/rules/analysis.mdc`](../../../../.cursor/rules/analysis.mdc)  
**Parents:** [`../requirements/10-wallet-address-proof-client.md`](../requirements/10-wallet-address-proof-client.md) · [`../architecture/10-wallet-address-proof-client/00-overview.md`](../architecture/10-wallet-address-proof-client/00-overview.md) · [`../architecture/10-wallet-address-proof-client/03-story-coverage-gate.md`](../architecture/10-wallet-address-proof-client/03-story-coverage-gate.md) · [`proposal-wproof-stories-2026-11-23.md`](./proposal-wproof-stories-2026-11-23.md)  
**Method SSOT:** [`docs/methodology/Zeya888-builder-queue/curriculum/06-architect-studio-and-p1-intakes.md`](../../../../docs/methodology/Zeya888-builder-queue/curriculum/06-architect-studio-and-p1-intakes.md) · [`guides/from-cross-project-req-to-story-packages.md`](../../../../docs/methodology/Zeya888-builder-queue/guides/from-cross-project-req-to-story-packages.md) · [`core/workflow.md`](../../../../docs/methodology/Zeya888-builder-queue/core/workflow.md) · [`guides/markstack.md`](../../../../docs/methodology/Zeya888-builder-queue/guides/markstack.md)  
**Related:** method modernize plan [`docs/methodology/Zeya888-builder-queue/analysis/plan-modernize-zeya888-quality-depth-2026-11-23.md`](../../../../docs/methodology/Zeya888-builder-queue/analysis/plan-modernize-zeya888-quality-depth-2026-11-23.md)

## 0. Honesty (Present / Absent)

| Seam | State |
|------|--------|
| REQ-10 + locks | Present |
| Arch package `10-wallet-address-proof-client/` + crypto/gap notes | Present |
| Story proposal D3 (`proposal-wproof-…`) | Present — **await OP approve**; stories **not** materialized |
| Wallet sign page / Terminal POC / mint+`/result` routes | **Absent** under `capybara/` (REQ-10 §0) |
| Host EDGE `/auth/challenge|verify` | Present (REQ-08) |
| Measured token-burn telemetry / LOC defect rates | **Absent** |

This note maps **process design** to methodology. It does **not** claim the POC runs in code.

---

## 1. Three “Phase” scales (do not conflate)

| Label | Meaning | ≠ |
|-------|---------|---|
| **ROADMAP Phase 2** | Product: Identity runtime (REQ-08…10) | ≠ delivery **D2**, ≠ Builder Phase 0 |
| **ROADMAP Phase 4** | MCP/Skill URL handoff body (OOS for wallet D5) | ≠ delivery **D4** (materialize stories) |
| **Delivery D1–D5** | Wallet workstream gates in arch-10 `03-story-coverage-gate` | Local to this package |
| **Builder Phase 0 / P1–P8** | Session onboarding + Builder Queue | Operative runtime |

Arch-10 already warns: do **not** call D4 “Phase 4”.

---

## 2. Core mapping (D ↔ Zeya888)

```mermaid
flowchart LR
  subgraph walletD [Wallet_delivery_D]
    D1[D1_REQ]
    D2[D2_arch_crypto]
    D3[D3_proposal_OP]
    D4[D4_materialize]
    D5[D5_implement_POC]
  end
  subgraph zeya [Zeya888]
    PA[ArchitectStudio_PA_targetTech]
    OP[OP_approve_gate]
    P13[Builder_P1.3]
    P28[Builder_P2_to_P8]
  end
  D1 --> PA
  D2 --> PA
  D3 --> OP
  D4 --> P13
  D5 --> P28
```

| Wallet D | Zeya888 home | Fit |
|----------|--------------|-----|
| **D1 REQ** | REQ amend + PA on `builder_project: capybara`; `name ≠ create` | Strong — REQ-10 Draft + locks Present |
| **D2 Arch + crypto** | Architect Studio: `target-tech-architecture` + analysis note → `docs/architecture/10-…` | Strong — package Present |
| **D3 Story proposal + OP approve** | Pre-materialize gate (**not** P1.3); human OP approve of coverage matrix | Strong — explicit in `03-story-coverage-gate`; stricter than default `req-to-backlog-stories` (invent-risk C1–C15) |
| **D4 Materialize stories** | P1.3 `backlog_story` → `backlog-stories/capybara-wallet-address-proof/` + pkg | Strong — Studio→Builder handoff (curriculum 06) |
| **D5 Implement / Terminal POC** | P2 build window → P3/P6 → P4/P7 → P8 | Strong — POC = product acceptance harness **inside** stories, not a substitute for `builder_resolve_queue` |

---

## 3. Runtime POC vs Builder Queue rituals

| Wallet POC runtime idea | Method analogue | Note |
|-------------------------|-----------------|------|
| Terminal POC: mint → open URL → poll `/result` only | Story AC + verification commands in task README; operator manual matrix | Product test loop; **not** Builder CLI |
| Dual Sign channels (desktop / mobile) | Dual test matrix in AC / manual (AC-W07/W08) | ≠ dialog console Init/Work surfaces |
| Unique `signToken` URL | Fail-closed one-shot artifact (parallel to consumed challenge) | Invent-risk locked in arch **before** P3 |
| Host EDGE Present | Profile/stack dependency; Phase 0 reads Present seams | Implement wallet without re-building REQ-08 |
| Crypto note before stories | analysis.mdc + Architect before invent encoding | Same *spirit* as Markstack “sufficiency before L1”; trigger ≠ live UI residual |

---

## 4. Markstack vs this path

| | Markstack | Wallet-proof path |
|--|-----------|-------------------|
| Trigger | Live UI residual / screens + comments | Functional REQ + crypto invent-risk |
| Layers | L1 → L1.5 → L2 story intake | D2 arch locks + D3 proposal matrix |
| Before Apply | Docs wave; name ≠ create epics | Same: no STORY files until OP approve D3 |

**Verdict:** complementary, not competing. This workstream used **REQ → target-tech-arch → proposal gate**. Markstack applies later if POC UI residuals appear after Sign.

---

## 5. Token efficiency and code quality (A vs B)

**Honesty:** no measured burn metrics in-repo. Evaluation is **structural** (documented gates / invent-risk), not invented numbers.

| Id | Method | What it is |
|----|--------|------------|
| **A — Wallet-hardened** | D1 → D2 (arch+crypto) → **D3 OP proposal** → D4 → D5 | REQ-10 / arch-10 / `proposal-wproof` (C1–C15 matrix) |
| **B — Zeya888 default fast** | REQ → `req-to-backlog-stories` / P1.3 → P2–P8 | Curriculum path without mandatory proposal-disk + crypto stop |

### 5.1 Token efficiency (front-load vs rework)

| Phase | A (hardened) | B (fast) | Token effect |
|-------|--------------|----------|--------------|
| Docs / Architect | Higher upfront: crypto note + system arch + proposal + OP chat | Lower: faster to STORY | A pays tokens **before** code |
| P1.3 materialize | Locks exist → less invent in README | Agent invents encoding/token semantics in tasks | B risk **inflates** P1 |
| P3/P6 execute | Tasks cite arch 01/02 → less wandering | Wrong `personal_sign` / verify body / POC callback → P4 gaps → P5/P6 | B typically **costlier on crypto rework** |
| P4/P7 audit | Coverage matrix already maps C/AC | Audit discovers C1–C15 for the first time | A saves audit churn |
| Operator | D3 stop = human gate (OP-chat tokens) | Fewer stops; more live-Sign surprises | A: deliberate OP cost |

**Token verdict:** for **high invent-risk** (signature encoding, token URL, dual channel) A is **more expensive in the docs wave** but **cheaper in total** if P3+P4+P5+P6 crypto failures are counted. For **low invent-risk** CRUD, B is more efficient — a D3 matrix is overkill.

This package is **explicitly** high invent-risk (`proposal-wproof` §1: split C1–C6 vs C8/C10–C14; execute must not “finish page” without token rules).

### 5.2 Code / artifact quality (expected when locks are followed)

| Criterion | A | B |
|-----------|---|---|
| Encoding SoT | Arch 01 + crypto golden constants **before** code | Risk of double-hash / sign `challengeId` (gap/crypto notes) |
| POC↔host contract | Single `/result` poll locked | Risk of invent callback/paste (arch OOS) |
| Fail-closed URL | HTML iff token active **and** challenge pending | Risk of “token opens forever” |
| Story slice | Six WPROOF with depends; crypto isolated | One “big” story → mixed seams |
| analysis.mdc | Claims → arch path | Claims → agent memory |
| Runtime quality | **Unknown until D5** (Absent) | Same — cannot rank shipped code |

**Quality verdict:** A raises the **probability** of correct crypto/URL behavior and auditability. B yields code sooner with higher chance of P4 product_gaps on C1–C15. Shipped POC quality is **not measurable yet** (Absent).

### 5.3 When to use which

- **A:** crypto / auth / one-shot URL / dual-channel human Sign; any seam where P3 invent = security fail.  
- **B:** clear Present seams, low invent-risk, OP locks already in REQ without a C-matrix.  
- **Hybrid (method-native):** Zeya888 Studio + `target-tech-architecture` + optional Markstack; add a **D3-class OP approve** only when an invent-risk table is Present — not for every story.

### 5.4 Forbidden claims

- Specific “N tokens saved”  
- “A is always better than B”  
- That the POC already works in code  

---

## 6. Gaps / tensions (verified)

1. Default `req-to-backlog-stories` can skip an explicit proposal-only disk artifact; wallet **requires** D3 OP approve — stricter by design for C1–C15.  
2. `builder_project: capybara` already exists; wallet stories share that profile — no `clients.yaml` / client tenancy.  
3. POC Absent → D5 not started.  
4. Parent dual-auth REQ-04 / ROADMAP Phase 2 = **product** umbrella; D1–D5 = **delivery slice** inside it.

---

## 7. Next method step

1. OP approve [`proposal-wproof-stories-2026-11-23.md`](./proposal-wproof-stories-2026-11-23.md) (**D3**).  
2. **D4** materialize package `capybara-wallet-address-proof` (backlog STORY files + tasks).  
3. Builder session `builder_project: capybara`: Phase 0 → **P1.3** → P2–P8 (**D5**), with Terminal POC AC inside WPROOF-05 — still poll `/result` only per arch-10.
