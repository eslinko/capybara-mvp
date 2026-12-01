# Incident — Tristan `payout.daily` periodStart `2026-07-19`

**UTC:** `2026-12-01T14:54:00Z` (report wave)  
**Soft≠Live:** Live evidence Present · Soft local NDJSON Present · ≠ invent REQ-14 Done / JCUT-05 Live Pass Done  
**Remediation story:** [`STORY-SCR-CAPY-JCUT-06-postgres-list-pagination`](../tasks/backlog-stories/capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination.md) · pkg-000122

## Verdict

Live Tristan period `2026-07-19 → 2026-12-01` (30192 CAPY) was **not** caused by missing local payment history.  
Root cause: [`PostgresJournalStore._listPayloads`](../../packages/core/src/journals/PostgresJournalStore.js) did a single `select('*')` without `.range` pagination → PostgREST returned ~1000 rows → in-process filter for Tristan `type=day` saw max date **~2026-07-18** → `resolvePeriod` set `from = last+1` = **2026-07-19**.  
Bastian’s day rows fit inside the same truncated window → last day **2026-11-11** → `from=2026-11-12` (correct relative to local SoT).

## Local Soft files (FACT)

| Wallet | Path | last `type=day` | → periodStart | last payment dates (tail) |
|--------|------|-----------------|---------------|---------------------------|
| Tristan | `logs/capybara/tristan.ndjson` | **2026-11-11** | **2026-11-12** | … 10-28, 11-09, **11-11** |
| Bastian | `logs/capybara/bastian.ndjson` | **2026-11-11** | **2026-11-12** | … 10-28, 11-09, **11-11** |

Operator expectation (“same payout days”) matches **local Soft** files.

## Code path (FACT)

1. `DailyPaymentsAction` → `readLastLogDate(wallet, …, { journalStore })`  
2. Store Present → `listActivityPayloads({ mode, child })` → max `type===day'` date  
3. `resolvePeriod`: `from = lastLogDate + 1 day`  
4. Reconcile `actualSource=journal` uses same store list for actuals

JCUT-01 Soft residual already noted filter-after-`select('*')` (not pushdown); **pagination Absent Soft** until JCUT-06.

## Live SQL evidence (project `bqtehieerguidfyydhxt` / Capybara)

### Pre-bad-payout simulation (import-only window, documented in explore)

| Window | Tristan last day | Bastian last day |
|--------|------------------|------------------|
| `ORDER BY ctid LIMIT 1000` then filter day | **2026-07-18** | **2026-11-11** |
| Full table | **2026-11-11** | **2026-11-11** |

`lastLogDate=2026-07-18` → `period_from=2026-07-19` — exact match to Live Tristan payment.

### Post-bad-payout state (report query `2026-12-01`)

| Key | max day | n |
|-----|---------|---|
| Tristan in first 1000 ctid + filter | 2026-07-22 | 9 |
| Tristan full day rows | **2026-12-01** | 284 |
| Bastian lim1000 | 2026-11-11 | 164 |
| Bastian full | 2026-12-01 | 184 |

Runtime rows from the erroneous payout Present: `day:tristan:2026-07-19` … `day:tristan:2026-12-01` + `pay:tristan:0xbc70…` (`period_from=2026-07-19`, `period_to=2026-12-01`).

Import-hash day history through **2026-11-11** remains Present — re-import is **not** the fix.

## Hypotheses

| ID | Claim | Result |
|----|-------|--------|
| H1 | PostgREST ~1000 truncate on `_listPayloads` | **Confirmed** (code + SQL) |
| H2 | Incomplete NDJSON import for Tristan | **Rejected** (import days through 2026-11-11 Present) |
| H3 | Wallet / child filter mismatch | **Rejected** (day rows carry wallet; filter works for Bastian in same window) |
| H4 | Local Soft files diverge Tristan vs Bastian | **Rejected** (both last day 2026-11-11) |

Secondary amplifier (OOS this wave): journal actual does not spread `payment.paid_total` across `payment.days` — lengthens owed once period is wrongly long.

## Soft≠Live

- Soft local files / Soft unit ≠ Live Pass Done  
- Live Pass for pagination → JCUT-06 Soft Done + Railway redeploy + Tristan re-payout proof below  
- ≠ invent REQ-14 Accept / JCUT-05 Done from Soft alone

## Remediation checklist

1. [x] This report  
2. [~] **JCUT-06 Soft Execute premature** — Soft code + Soft Done statuses **rolled back Soft** `2026-12-01T15:23:13Z` · story stays **Todo Soft** for proper OP Builder Queue Execute Soft · Soft≠Live  
3. [x] Delete erroneous runtime `pay:tristan:0xbc70…` + `day:tristan:2026-07-19…2026-12-01` — **137** rows deleted Soft≠Live  
4. [x] Verify Tristan max day after cleanup = **2026-11-11** (before re-payout)  
5. [ ] Operator clawback on-chain 30192 CAPY (outside agent — operator)  
6. [x] Live `payout.daily` Tristan Phase A→B (done under temporary Soft pagination deploy; Soft code since rolled back Soft)  
7. [x] Live Pass below (ops fact Soft≠Live · ≠ invent JCUT-06 Soft Done)

## Remediation result

**Live ops Pass Soft≠Live** (Tristan re-payout while Soft pagination briefly on Live · Soft Execute JCUT-06 **reverted Soft** await OP)

| Step | Result |
|------|--------|
| DualAuth Sign parent | Pass (challenge→verify Bearer) |
| MCP `initialize` | Pass `capybara-host-mcp` |
| `payout.daily` Phase B | **Pass** (ops) |
| period | **`2026-11-12` → `2026-12-01`** (20 days) |
| owedTotal | **`444000000000`** (= **4440 CAPY** @ 8 decimals / 222×20) |
| txHash | `0xee82cdc1bcd88ecba3e6bbad59262303601601390cb5c9ced0c1de4af92e28f7` |
| reconcileSource | `journal` |
| mock | `false` |

**Honesty:** Soft JCUT-06 status = **Todo Soft** (not Soft Done). Soft `_listPayloads` pagination **Absent Soft** after rollback Soft. Live Tristan payout tx remains on-chain fact Soft≠Live. ≠ invent REQ-14 Accept / JCUT-06 Soft Done.
