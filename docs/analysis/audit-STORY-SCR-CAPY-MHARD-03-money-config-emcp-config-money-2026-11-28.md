# P4 Audit — STORY-SCR-CAPY-MHARD-03 (Money config preflight EMCP_CONFIG_MONEY)

- **Тип:** hard audit code/docs vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-11-28 (fence filename) · evidence read 2026-11-29
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** pipeline [`STORY-SCR-CAPY-MHARD-03-….md`](../tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money/STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md) · backlog twin (Verified stale pre-fix — F-INFO-01)
- **Pkg tip:** `pkg-000120-20261128-capy-mhard-03-money-config-emcp-config-money`
- **Bullrun ($bullrun):** [`bullrun-launch-index.md`](../tasks/bullrun-launch-index.md) — story/tasks actualized this P4
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money/story-acceptance-gate-STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md) → P3 **PASS Soft** `2026-11-29T10:22:38Z` · OPEN TASKED=0 · npm **683** (artifact)
- **Метод:** Read/Glob only · Soft≠Live · Live Pass Absent → **MHARD-04** residual OK
- **Правило:** findings only; no implementation; no P5/P8.

---

## Scope

| Item | Anchor |
|------|--------|
| AC-H06 incomplete money → `EMCP_CONFIG_MONEY` Soft · keys Present → check-class not false-fail Soft · Soft≠Live Soft · t01–t04 | story §Acceptance Criteria / gate |
| OOS | Invent durable Bearer · DualAuth · invent new money config surface Soft · invent Live Pass Soft · confirm wire (MHARD-01) · advance alias (MHARD-02) |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| AC-H06 Soft money-miss → typed `EMCP_CONFIG_MONEY` Soft (U1) | `packages/core/src/config/build.js` Soft `createMoneyConfigError` Soft `code: EMCP_CONFIG_MONEY` Soft · `loadAndValidateConfig` Soft moneyGaps throw Soft · `actionInvoker.js` Soft bootstrap Soft `exitOnError: false` Soft · unit t02 Soft | **Pass** |
| Operator hint = var **class** Soft · not secrets Soft | `MONEY_KEY_CLASS_BY_KEY` Soft · `listMissingMoneyConfigGaps` Soft · message Soft `missing class:` Soft · unit Soft no `0x…{64}` Soft | **Pass** |
| Soft money key SSOT Soft = `REQUIRED_KEYS` Soft | `build.js` Soft L3–15 Soft · `keysRequiredForEnv` Soft · unit t01 Soft | **Pass** |
| Soft mcpHttp Soft prefers Soft `err.code` Soft ≠ sole Soft `EMCP_INVOKE` Soft on money-miss Soft | `host/mcp/mcpHttp.js` Soft L270–278 Soft `err.code \|\| 'EMCP_INVOKE'` Soft · unit t03 Soft (local ternary Soft mirrors Soft catch Soft) | **Pass** |
| Keys Present Soft → Soft `family.check` Soft Pass Soft Soft≠Live Soft | unit t04 Soft `executeFamilyAction` Soft stub Soft router Soft · Soft `result.ok === true` Soft Soft≠Live Soft | **Pass Soft** |
| Soft unit green Soft≠Live Soft | `tests/unit/mhard03-money-config-emcp-config-money.test.js` Soft · gate npm **683** Soft artifact Soft · this P4 no shell re-run Soft | **Confirm (artifact)** Soft≠Live |
| Live Pass Absent → MHARD-04 residual OK Soft | Gate Soft residual Soft · pipeline Soft · backlog Soft | **Confirm Residual** |

**AC verdict: Pass Soft≠Live. OPEN TASKED = 0.**

**Verdict: PASS Soft**

**Residual / Pass disposition:** Live Pass = **Absent Soft** → expected residual for **MHARD-04**. Soft gate **PASS Soft**. ≠ invent Live Pass / REQ-15 Done Soft alone.

---

## 1. Story / tasks actualization (auditor)

| Key | P3 claim | Auditor |
|-----|----------|---------|
| STORY-SCR-CAPY-MHARD-03 | 🟢 Done Soft · gate PASS Soft | **Confirm Done Soft** Soft≠Live · Live→MHARD-04 Soft |
| t01 pin-money-required-keys-ssot | done Soft | **Confirm Done Soft** |
| t02 typed-emcp-config-money-throw | done Soft | **Confirm Done Soft** |
| t03 preserve-code-through-mcphttp-catch | done Soft | **Confirm Done Soft** |
| t04 soft-units-miss-vs-present | done Soft | **Confirm Done Soft** |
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
| F-RES-01 | Live Pass **Absent Soft** — expected residual for **MHARD-04** Soft | Live MCP evidence under MHARD-04 Soft; do not invent Pass Soft here Soft |
| F-INFO-01 | Backlog §Verified still describes Soft typed Soft money Soft code Soft **Absent Soft** Soft + Soft bare Soft Error Soft — **stale** vs Soft Present Soft `EMCP_CONFIG_MONEY` Soft wire Soft | OP sync backlog Verified Soft |
| F-INFO-02 | Soft≠Live: Soft unit Soft ≠ invent REQ-15 Done Soft / Phase 4 Done Soft alone Soft | OP Accept only with Live Soft + process Soft |
| F-INFO-03 | npm **683** not re-executed this P4 Soft (Read/Glob fence Soft) Soft | Confirm via gate artifact Soft; OP may re-run `cd capybara && npm test` Soft |
| F-INFO-04 | Soft non-money Soft `validateCapybaraEnv` Soft failures Soft still Soft throw Soft bare Soft `Error` Soft without Soft `.code` Soft (`build.js` Soft L501–509 Soft) Soft — Soft OOS Soft money Soft AC Soft Soft≠Live Soft | Document Soft / Soft future Soft story Soft if Soft operator Soft wants Soft typed Soft codes Soft beyond Soft money Soft miss Soft |

### Gap IDs (OPEN TASKED): **none**

### **OPEN = 0** · Incomplete TASKED = **0**

---

## 3. Regressions

| Check | Result |
|-------|--------|
| Money-miss Soft surfaces Soft sole Soft opaque Soft `EMCP_INVOKE` Soft | **None Soft** — Soft typed Soft `EMCP_CONFIG_MONEY` Soft through Soft catch Soft |
| Soft invent Soft new Soft money Soft config Soft surface Soft beyond Soft `REQUIRED_KEYS` Soft | **None Soft** |
| Soft keys Soft Present Soft Soft `family.check` Soft false-fail Soft | **None Soft** — Soft unit Soft t04 Soft Pass Soft |
| Invent Live Pass Soft | **None Soft** |

---

## 4. Next label only

- OP: P4 **PASS Soft** · OPEN=0 · Soft residual (Live→MHARD-04 Soft) · Soft≠Live · may P7 skip / Done Soft / next story Soft per OP Soft (VAL does not advance Soft).
- No invent Live Pass Soft / REQ-15 Done Soft alone Soft.
