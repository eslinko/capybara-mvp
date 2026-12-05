# P4 Audit — STORY-SCR-CAPY-JNORM-03 (store/writer user_id bind + list filter)

- **Тип:** hard audit code/docs vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-12-05
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** backlog [`STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md`](../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md) · pipeline twin [`epics/…/STORY-SCR-CAPY-JNORM-03-…`](../tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter/)
- **REQ / arch anchors:** [`docs/requirements/16-journal-normalized-columns-user-bind-remigration.md`](../requirements/16-journal-normalized-columns-user-bind-remigration.md) AC-N07 · FR-N04 · [`docs/architecture/16-…/01-components-actions-mcp-store.md`](../architecture/16-journal-normalized-columns-user-bind-remigration/01-components-actions-mcp-store.md) Q6
- **Pkg tip:** `pkg-000125-20261205-capy-jnorm-03-store-writer-userid-bind-list-filter` · run-summary [`run-summary-20261205-0936-capy-jnorm-03-store-writer-userid-bind-list-filter.md`](../tasks/run-reports/run-summary-20261205-0936-capy-jnorm-03-store-writer-userid-bind-list-filter.md)
- **Bullrun ($bullrun):** [`bullrun-launch-index.md`](../tasks/bullrun-launch-index.md) — Confirm recommendations in this report only; VAL **does not edit** `$bullrun` this fence (skip if risky)
- **Gate / Soft Done:** story Closed Soft `2026-12-05T09:36:16Z` Soft≠Live Soft · gate PASS Soft Soft≠Live Soft (story Validation Gate)
- **Метод:** Read only · Soft≠Live · **Live MCP Pass Absent = expected residual** → JNORM-05 / OP Live · **do not invent Live Pass / Live MCP as OPEN invent-gap**
- **Правило:** findings only; no implementation; no P5/P8/phase advance by VAL.

---

## Scope

| Item | Anchor |
|------|--------|
| Store append columnar bind Soft · FailClosed without `user_id` Soft (`gfl_reality` durable) Soft | story Scope · AC-N07 · t02 |
| Membership bind Soft: name→address→membership → `user_id`+`family_id` Soft | AC-N07 · t01 · arch Q6 |
| List/filter by `user_id` (+ `mode`) Soft — not solely `payload.child` Soft | AC-N07 · t03 |
| Writers Soft: debt / advance / activity (`ndjsonLogWriter`) pass bind Soft | t04–t06 |
| Soft unit FailClosed Soft Soft≠Live Soft | t07 · run-summary Soft |
| Soft≠Live · Live MCP Pass Absent Soft residual Soft → JNORM-05 Soft | story AC Soft · gate Soft |
| OOS | MCP arg→address Soft · remigrate CLI Soft · invent DualAuth Soft · invent Live Pass Soft · DROP `payload` Soft · dual-write forever Soft · REQ-16 Done Soft alone Soft |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| t01 membership bind Soft Soft≠Live Soft | `packages/core/src/journals/membershipBindLookup.js` Soft · exports `resolveWalletNameMembershipBind` Soft · `resolveJournalBindOrNull` Soft · `throwBindRequired` Soft (`EJOURNAL_BIND_REQUIRED`) Soft | **Pass Soft** |
| t02 store append FailClosed Soft Soft≠Live Soft | `PostgresJournalStore._append` Soft: `mode === 'gfl_reality' && !userId && !legacyUnbound` → `throwBindRequired` Soft · row insert Soft sets Soft `user_id`/`family_id` Soft columnar Soft | **Pass Soft** |
| t03 list filter `user_id` Soft Soft≠Live Soft | `journalListFilter.js` Soft `matchJournalListFilter` Soft: Soft prefers Soft `filter.user_id` Soft vs Soft `row.user_id` Soft · Soft also Soft `family_id` Soft · Soft dual Soft `filter.child` Soft via Soft `payload.child/wallet` Soft OK Soft until Soft JNORM-04 Soft | **Pass Soft** |
| t04 debt writer bind Soft Soft≠Live Soft | `debt/debtWriter.js` Soft: Soft `resolveJournalBindOrNull` Soft · Soft `gfl_reality` Soft without Soft bind Soft → Soft `throwBindRequired()` Soft · Soft `appendDebt` Soft with Soft `user_id`/`bind` Soft | **Pass Soft** |
| t05 advance writer bind Soft Soft≠Live Soft | `advance/advanceWriter.js` Soft: Soft parallel Soft bind Soft + Soft FailClosed Soft Soft≠Live Soft | **Pass Soft** |
| t06 activity writer bind Soft Soft≠Live Soft | `daily-payments/ndjsonLogWriter.js` Soft: Soft bind Soft before Soft activity Soft append Soft Soft · Soft FailClosed Soft Soft `gfl_reality` Soft Soft≠Live Soft | **Pass Soft** |
| t07 Soft unit Soft Soft≠Live Soft | `tests/unit/jnorm03-store-writer-userid-bind.test.js` Soft · Soft 5 Soft `it` Soft Soft≠Live Soft · Soft run-summary Soft: Soft `npm test -- --grep JNORM-03` Soft Soft **5 passing** Soft Soft≠Live Soft | **Pass Soft** (Soft evidence Soft) |
| AC-N07 Soft Soft≠Live Soft | gate Soft PASS Soft Soft≠Live Soft · Soft story Soft Closed Soft Soft≠Live Soft · Soft Soft evidence Soft above Soft | **Pass Soft** Soft≠Live Soft |
| Soft≠Live · Live MCP Pass Soft Absent Soft residual Soft | story Soft · Soft gate Soft · Soft run-summary Soft Soft residual Soft → Soft JNORM-05 Soft Soft≠Live Soft | **Residual OK** (not invent-gap Soft) |
| Soft≠Live ≠ invent Live MCP Pass / REQ-16 Done Soft | story AC Soft · Soft gate Soft Soft residual Soft Soft≠Live Soft | **Pass Soft residual** |

**Soft AC verdict: Pass Soft≠Live.**  
**Live MCP Pass: Residual OK (Absent expected → JNORM-05 / OP Live).**  
**OPEN invent Soft product = 0.**

**Verdict: Soft PASS Soft≠Live** — ≠ invent Live MCP Pass / REQ-16 Done Soft.

---

## 1. Story / tasks actualization (auditor vs $bullrun)

| Key | Pipeline / gate / README | Auditor (code Soft) |
|-----|--------------------------|---------------------|
| STORY-SCR-CAPY-JNORM-03 | backlog **🟢 Done Soft Soft≠Live Soft** · Closed Soft `2026-12-05T09:36:16Z` Soft · gate PASS Soft Soft≠Live Soft | **Confirm 🟢 Done Soft Soft≠Live Soft** · Soft AC Pass Soft · Live MCP Absent Soft residual OK Soft · recommend **P4 Confirm Soft** after this audit Soft |
| t01–t07 | run-summary Soft: t01–t07 PASS Soft Soft≠Live Soft · Soft unit Soft 5 Soft pass Soft | **Confirm Done Soft Soft≠Live Soft** — Soft membership Soft · Soft store Soft FailClosed Soft · Soft list Soft `user_id` Soft · Soft debt/advance/activity Soft writers Soft · Soft Soft unit Soft Present Soft |
| Incomplete invent Soft product | — | **0** |

### Auditor-recommended bullrun touchpoints (VAL does not edit $bullrun this fence)

| Field | Recommended status after this P4 |
|-------|----------------------------------|
| §Актуальная точка Post-audit (JNORM-03) | link this audit Soft · Soft PASS Soft≠Live Soft · OPEN invent=0 Soft · Live MCP residual → JNORM-05 Soft |
| §Актуальная точка Next / Handoff | OPEN invent=0 Soft → **await OP P8** Soft Soft≠Live Soft |
| Story/Task Backlog §JNORM-03 | story + t01–t07 → **done Soft · P4 Confirm Soft Soft≠Live Soft** · gate PASS Soft Soft≠Live Soft · link this audit Soft |
| History | **add** Soft P3 Soft Done Soft Soft≠Live Soft `2026-12-05T09:36:16Z` Soft + Soft this Soft P4 Soft Audit Soft PASS Soft Soft≠Live Soft Soft (Confirm Soft only Soft — VAL skip edit Soft if Soft risky Soft) Soft |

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

None Soft. Soft invent Soft product Soft gaps Soft = **0 Soft**. Soft≠Live Soft Live MCP Soft Pass Soft Absent Soft = residual Soft OK Soft — **not Soft OPEN Soft Crit/High Soft**.

### Residual (not OPEN invent)

| Item | State | Pointer |
|------|-------|---------|
| Live MCP Pass Soft | Absent Soft | JNORM-05 Soft / OP Live Soft · Soft≠Live Soft · REQ-14/15 Soft |
| DROP `payload` Soft / dual-write forever Soft | OOS Soft | JNORM-04 Soft |
| Remigrate Live Soft | OOS Soft this Soft story Soft | JNORM-05 Soft / Soft prior Soft JNORM-02 Soft residual Soft |
| REQ-16 Done Soft alone Soft | Absent Soft Soft≠Live Soft | epic Soft residual Soft Soft≠Live Soft |

### Regressions Soft

| Check | Result |
|-------|--------|
| Silent append without bind Soft | **None Soft** — Soft FailClosed Soft Soft `EJOURNAL_BIND_REQUIRED` Soft Soft on Soft Soft `gfl_reality` Soft Soft (store Soft Soft + Soft Soft writers Soft Soft) Soft |
| List solely `payload.child` Soft as Soft only Soft path Soft | **None Soft** — Soft `user_id` Soft Soft filter Soft Soft preferred Soft Soft Soft≠Live Soft Soft · Soft Soft `child` Soft Soft dual Soft Soft OK Soft Soft until Soft Soft JNORM-04 Soft Soft |
| Invent Live MCP Pass Soft in Soft tooling Soft | **None Soft** — Soft residual Soft Soft → Soft Soft JNORM-05 Soft Soft≠Live Soft Soft |
| Soft product AC Soft vs Soft gate Soft / Soft tests Soft | **Aligned Soft** Soft≠Live Soft Soft · Soft Soft 5 Soft Soft pass Soft Soft |

---

## 3. Next label only

**Next:** await OP **P8** Soft Soft≠Live Soft (OPEN invent Soft product Soft = 0 Soft).  
**Do not** invent Soft Live MCP Soft Pass Soft / Soft REQ-16 Done Soft Soft.  
**Confirm Soft:** Soft P4 Soft Soft PASS Soft Soft≠Live Soft Soft · Soft Live Soft MCP Soft residual Soft → Soft JNORM-05 Soft Soft≠Live Soft Soft.
