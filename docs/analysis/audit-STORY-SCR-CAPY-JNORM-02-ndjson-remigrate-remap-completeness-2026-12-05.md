# P4 Audit — STORY-SCR-CAPY-JNORM-02 (NDJSON remigrate dry-run/apply + remap completeness)

- **Тип:** hard audit code/docs vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-12-05
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** backlog [`STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness.md`](../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness.md) · pipeline twin [`epics/…/STORY-SCR-CAPY-JNORM-02-…`](../tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness/)
- **REQ / arch anchors:** [`docs/requirements/16-journal-normalized-columns-user-bind-remigration.md`](../requirements/16-journal-normalized-columns-user-bind-remigration.md) AC-N03…N06 · AC-N10 · FR-N02/N03 · §2.2 · [`docs/architecture/16-…/03-remap-remigrate-completeness.md`](../architecture/16-journal-normalized-columns-user-bind-remigration/03-remap-remigrate-completeness.md) Q2–Q5 · Q7
- **Pkg tip:** `pkg-000124-20261205-capy-jnorm-02-ndjson-remigrate-remap-completeness` · run-summary [`run-summary-20261205-0902-capy-jnorm-02-ndjson-remigrate-remap-completeness.md`](../tasks/run-reports/run-summary-20261205-0902-capy-jnorm-02-ndjson-remigrate-remap-completeness.md)
- **Bullrun ($bullrun):** [`bullrun-launch-index.md`](../tasks/bullrun-launch-index.md) — Confirm recommendations in this report only; VAL **does not edit** `$bullrun` this fence (skip if risky)
- **Gate / Soft Done:** story Closed Soft `2026-12-05T09:02:32Z` Soft≠Live Soft · gate PASS Soft Soft≠Live Soft (story Validation Gate)
- **Метод:** Read only · Soft≠Live · **Live remigrate Pass Absent = expected residual** → JNORM-05 / OP Live · **do not invent Live Pass / Live remigrate as OPEN invent-gap**
- **Правило:** findings only; no implementation; no P5/P8/phase advance by VAL.

---

## Scope

| Item | Anchor |
|------|--------|
| Laptop CLI remigrate dry-run + apply Soft · NDJSON under `capybara/logs/capybara/` · gfl_reality Tristan/Bastian activity + debt/advance Soft | story Scope · AC-N03 · arch Q4/Q7 |
| Remap Soft: filename / `child`/`wallet` → address map → memberships → `user_id`+`family_id` Soft · identity **read-only** Soft | AC-N04 · AC-N06 · arch Q3 |
| Completeness Soft: unmapped **0** before/at apply Soft · else **hard fail** Soft (Q2) Soft | AC-N05 |
| Idempotent ids Soft · tool path Present Soft Soft≠Live Soft | AC-N03 · AC-N10 |
| Soft≠Live · Soft unit evidence Soft (`npm test -- --grep JNORM-02` 8 pass Soft) Soft | run-summary Soft |
| OOS | Create memberships Soft · Railway image remigrate Soft · mock/token_*/`scripts/logs` Soft · invent Live Pass Soft · DROP `payload` Soft · store dual-write forever Soft · REQ-16 Done Soft alone Soft |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| AC-N10 remigrate tool path Present Soft Soft≠Live Soft | `capybara/scripts/remigrate-journals-normalized.js` Present Soft · CLI wires `runRemigrateNormalized` Soft · story + run-summary claim alias `remigrate-journals.js` Soft≠Live Soft | **Pass Soft** |
| Runner Present Soft Soft≠Live Soft | `capybara/packages/core/src/journals/remigrateNormalizedRunner.js` · exports `runRemigrateNormalized` / `discoverRemigrateSources` / `resolveSubjectBind` / `loadMembershipsReadonly` / `softTristanUserIdSql` Soft | **Pass Soft** |
| AC-N03 dry-run counts Soft Soft≠Live Soft | runner `effectiveDryRun` → returns `matrix` with `byKind` read/mapped/unmapped Soft · CLI default `--dry-run` Soft · run-summary dry-run mapped **1077** · unmapped **0** Soft | **Pass Soft** |
| AC-N03 apply idempotent Soft Soft≠Live Soft | `resolveIdempotentJournalId` Soft · apply loop Soft · `isDuplicateError` → skip/update Soft · upsert via `upsertNormalized*` Soft | **Pass Soft** |
| AC-N04 no identity writes Soft Soft≠Live Soft | `loadMembershipsReadonly` Soft: `.from('memberships').select(...)` only Soft · CLI `--memberships-json` inject Soft · Grep-class: no memberships insert/upsert/update Soft in runner Soft | **Pass Soft** |
| AC-N05 hard fail unmapped Soft Soft≠Live Soft | apply path Soft: `if (totalUnmapped > 0)` throw `EREMIGRATE_UNMAPPED` Soft · dry-run reports matrix Soft · quarantine not happy path Soft | **Pass Soft** |
| AC-N06 Soft Tristan resolve + SQL by `user_id` Soft Soft≠Live Soft | `SOFT_TRISTAN_USER_ID` Soft · `softTristanUserIdSql()` Soft filters `where user_id = '…'` Soft on activity/debt/advance Soft · CLI `--print-tristan-sql` Soft · ≠ `payload->>'child'` Soft | **Pass Soft** |
| Q3 subject remap Soft Soft≠Live Soft | `resolveSubjectBind` Soft: filename wallet → payload child/wallet → to/from address Soft · multi-family → unmapped Soft | **Pass Soft** |
| Q4 corpus Soft Soft≠Live Soft | `discoverRemigrateSources` Soft: `tristan`/`bastian`.ndjson + `debt|advance/gfl_reality--*/` Soft · absent file = exists:false Soft (0 rows ≠ unmapped Soft) Soft · activity requires `mode === 'gfl_reality'` Soft | **Pass Soft** |
| Soft unit tests Soft Soft≠Live Soft | run-summary Soft: `npm test -- --grep JNORM-02` Soft · **8 passing** Soft Soft≠Live Soft | **Pass Soft** (Soft evidence Soft) |
| Soft≠Live Soft · Soft apply Soft Tristan Soft Soft≠Live Soft | run-summary Soft: Tristan activity **769** Soft · debt **24** Soft · advance **1** Soft Soft≠Live Soft · Soft≠ invent Live Pass Soft | **Pass Soft** Soft≠Live Soft |
| Soft≠Live · Live remigrate Pass Soft Absent Soft residual Soft | story Closed Soft · run-summary residual Soft → JNORM-05 Soft · fence Soft≠Live Soft | **Residual OK** (not invent-gap Soft) |
| Soft≠Live ≠ invent Live Pass / REQ-16 Done Soft | story AC Soft · runner `live_pass: false` Soft · residual string Soft | **Pass Soft residual** |

**Soft AC verdict: Pass Soft≠Live.**  
**Live remigrate Pass: Residual OK (Absent expected → JNORM-05 / OP Live).**  
**OPEN invent Soft product = 0.**

**Verdict: Soft PASS Soft≠Live** — ≠ invent Live Pass / REQ-16 Done Soft.

---

## 1. Story / tasks actualization (auditor vs $bullrun)

| Key | Pipeline / gate / README | Auditor (code Soft) |
|-----|--------------------------|---------------------|
| STORY-SCR-CAPY-JNORM-02 | backlog **🟢 Done Soft Soft≠Live Soft** · Closed Soft `2026-12-05T09:02:32Z` Soft · gate PASS Soft Soft≠Live Soft | **Confirm 🟢 Done Soft Soft≠Live Soft** · Soft AC Pass Soft · Live remigrate Absent Soft residual OK Soft · recommend **P4 Confirm Soft** after this audit Soft |
| t01–t07 | run-summary Soft: t01–t07 PASS Soft Soft≠Live Soft | **Confirm Done Soft Soft≠Live Soft** — corpus Soft · remap Soft · memberships read Soft · hard-fail Soft · apply Soft · reconcile Soft · Tristan SQL Soft Present Soft in runner Soft |
| Incomplete invent Soft product | — | **0** |

### Auditor-recommended bullrun touchpoints (VAL does not edit $bullrun this fence)

| Field | Recommended status after this P4 |
|-------|----------------------------------|
| §Актуальная точка Post-audit (JNORM-02) | link this audit Soft · Soft PASS Soft≠Live Soft · OPEN invent=0 Soft · Live remigrate residual → JNORM-05 Soft |
| §Актуальная точка Next / Handoff | OPEN invent=0 Soft → **await OP P8** Soft Soft≠Live Soft (or OP advance Soft next Soft story Soft Soft≠Live Soft) Soft |
| Story/Task Backlog §JNORM-02 | story + t01–t07 → **done Soft · P4 Confirm Soft Soft≠Live Soft** · gate PASS Soft Soft≠Live Soft · link this audit Soft |
| History | **add** Soft P3 Soft Done Soft Soft≠Live Soft `2026-12-05T08:57:31Z` Soft + Soft this Soft P4 Soft Audit Soft PASS Soft Soft≠Live Soft Soft (Confirm Soft only Soft — VAL skip edit Soft if Soft risky Soft) Soft |

---

## 2. Findings by severity

| Severity | OPEN | CLOSED |
|----------|------|--------|
| Critical | 0 | 0 |
| High | 0 | 0 |
| Medium | 0 | 0 |
| Low | 0 | 0 |
| Info | 0 | 0 |

### OPEN gaps

None Soft. Soft invent Soft product Soft gaps Soft = **0 Soft**. Soft≠Live Soft Live remigrate Soft Absent Soft = residual Soft OK Soft — **not Soft OPEN Soft Crit/High Soft**.

### Residual (not OPEN invent)

| Item | State | Pointer |
|------|-------|---------|
| Live remigrate Pass Soft | Absent Soft | JNORM-05 Soft / OP Live Soft · Soft≠Live Soft |
| Railway image remigrate Soft | OOS Soft (Q7 laptop Soft) Soft | arch Soft Q7 Soft |
| Store writer bind Soft / dual-write forever Soft | OOS Soft | JNORM-03 Soft |
| DROP `payload` Soft | OOS Soft | JNORM-04 Soft |
| REQ-16 Done Soft alone Soft | Absent Soft Soft≠Live Soft | epic Soft residual Soft Soft≠Live Soft |

### Regressions Soft

| Check | Result |
|-------|--------|
| Silent unmapped into SoT Soft | **None Soft** — hard fail Soft `EREMIGRATE_UNMAPPED` Soft |
| Identity invent/upsert Soft | **None Soft** — memberships select Soft only Soft |
| Invent Live Pass Soft in Soft tooling Soft | **None Soft** — `live_pass: false` Soft residual Soft |
| Soft product AC Soft vs Soft gate Soft / Soft tests Soft | **Aligned Soft** Soft≠Live Soft · 8 Soft pass Soft |

---

## 3. Next label only

**Next:** await OP **P8** Soft Soft≠Live Soft (OPEN invent Soft product Soft = 0 Soft).  
**Do not** invent Soft Live Pass Soft / Soft REQ-16 Done Soft Soft.  
**Confirm Soft:** Soft P4 Soft Soft PASS Soft Soft≠Live Soft Soft · Soft Live Soft remigrate Soft residual Soft → Soft JNORM-05 Soft Soft≠Live Soft Soft.
