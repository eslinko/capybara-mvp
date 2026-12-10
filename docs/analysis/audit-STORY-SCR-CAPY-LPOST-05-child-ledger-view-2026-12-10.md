# P4 Audit — STORY-SCR-CAPY-LPOST-05 (`v_child_ledger_columns` читает проводки)

- **Тип:** hard audit Soft≠Live · analysis.mdc claims-from-disk only · **code-first**
- **Дата:** 2026-12-10
- **UTC run:** 2026-12-10T17:14:59Z
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · no invent AC · **≠ mark story lifecycle DONE**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-05-child-ledger-view/STORY-SCR-CAPY-LPOST-05-child-ledger-view.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-05-child-ledger-view.md`
- **AC:** AC-LPOST-05a–c · REQ-17 §2 · `01-target-store-and-seams.md`
- **Pkg tip:** `pkg-000150-20261210-capy-lpost-05-child-ledger-view` (`capybara-active-package.current.yaml` **active**)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-LPOST-05-child-ledger-view.md` — PASS Soft≠Live · `2026-12-10T17:13:51Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261210-1713-capy-lpost-05-child-ledger-view.md`
- Soft≠Live: Live migrate/view apply ≠ invent Pass · REQ-17 Done ≠ invent · `--drop-old` / DROP ≠ invent

## Scope

Новая миграция `CREATE OR REPLACE VIEW public.v_child_ledger_columns` из `posting` + подписи документов; `20261208152533_jnorm13_v_child_ledger_columns.sql` не редактируется. OOS: LPOST-06 drop-old · Live Supabase apply · обновление `childLedgerColumnsViewSoft.js`.

## Commands (VAL)

```bash
cd capybara && npm test -- --grep LPOST-05
# 4 passing @ 2026-12-10T17:14:59Z
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-LPOST-05a one view · posting · child · gfl_reality | `20261210171324_lpost05_v_child_ledger_columns.sql` L4–63 · `FROM posting` L43 · `m.role = 'child'` L45 · `p.mode = 'gfl_reality'` L63 | Pass Soft≠Live |
| AC-LPOST-05b daily_payout caption from allowance | `LEFT JOIN allowance` L51–53 · `CASE` L34 when `daily_payout` → `alw.comment` | Pass Soft≠Live |
| AC-LPOST-05b activity_payout caption from assessment | `LEFT JOIN assessment` L54–56 · `CASE` L35 when `activity_payout` → `asm.comment` | Pass Soft≠Live |
| AC-LPOST-05b day / assessment без проводки excluded | view selects **only** `posting` rows (no `allowance_line` / bare `assessment` in FROM) | Pass (structural) Soft≠Live |
| AC-LPOST-05c LPOST-05 body no legacy journal names | migration grep — 0× `*_journal_entries` · test t05 | Pass Soft≠Live |
| AC-LPOST-05c effective view after migrate chain | jnorm13 creates legacy body L31+; LPOST-05 `CREATE OR REPLACE` supersedes on apply | Pass repo-intent Soft≠Live |
| t01 jnorm13 history untouched | `20261208152533_jnorm13_v_child_ledger_columns.sql` still unions journals · test t01 | Pass Soft≠Live |
| Gate vs VAL | gate PASS · doc SSOT drift Low | Partial (docs) |
| Live PG view apply | residual · not run VAL | Residual OK · ≠ invent |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-10T17:13:51Z`) Soft≠Live · **VAL code-backed AC:** **yes** (migration + soft tests).  
**Story lifecycle DONE:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **2**

### Gaps (doc / test · Low)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-01 | Low | Backlog `STORY-SCR-CAPY-LPOST-05-child-ledger-view.md` Status **Todo**, AC `[ ]`, §Verified still pre-P3 (jnorm13-only) | P5 backlog/INDEX sync or WAIVE |
| F-DOC-02 | Low | Pipeline story §Verified current state L25–26 still описывает jnorm13-only (не обновлено под P3) | SSOT text fix |
| F-TEST-01 | Low | `lpost05-child-ledger-view-soft.test.js` — regex on SQL file only · нет Live PG / fixture query · AC-05b exclusion не негатив-тест | P5 broaden tests or document SQL-scan scope |

| ID | Sev | Finding | Note |
|----|-----|---------|------|
| F-INFO-01 | Info | `20261208152533_jnorm13_v_child_ledger_columns.sql` в истории миграций всё ещё содержит legacy journal names | Expected history · LPOST-06 drop-old gate reads **deployed** view body |
| F-INFO-02 | Info | `packages/core/src/journals/childLedgerColumnsViewSoft.js` по-прежнему проецирует journal-shaped rows, не `posting` seam | Out of LPOST-05 scope (JNORM soft helper) · ≠ блокер AC-05 |

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-GATE-01 | Low | Gate PASS aligns with migration; backlog SSOT lag vs gate | Reconcile with F-DOC-01 in P5 |

### SQL note (non-blocking)

- `advance` `LEFT JOIN` L60–62 без `AND p.purpose IN ('advance_issue','advance_settle')` — при целостности `posting.id` риск низкий; при желании сузить join в follow-up (не Med без доказательства дублей).

## Regressions

- **Column `attrs`:** LPOST-05 view `null::jsonb` L42 vs jnorm13 journal `attrs` populated — ожидаемый сдвиг к column-only posting read (метаданные в §4 таблицах). Не OPEN без контракта потребителя вне REQ §2.
- **jnorm13 file:** не переписан — prior migration chain intact.

## Bullrun touchpoints (P4 · `$bullrun`)

| Key | VAL audit status |
|-----|------------------|
| STORY-SCR-CAPY-LPOST-05 | P3 Done confirmed · **P4 this file PASS** · await **OP P5** |
| GATE | Disk **PASS** · VAL **yes** · F-DOC/GATE Low lag |
| t01–t07 | P3 Done · **P4 confirmed** (migration + 4 tests) |

## Disposition readiness

- OPEN invent product Med+ = **0** → **PASS** Soft≠Live
- Low OPEN: F-DOC-01/02 · F-TEST-01 · F-GATE-01
- **Next (VAL does not advance phase):** OP **P5** gap disposition LPOST-05 Soft≠Live