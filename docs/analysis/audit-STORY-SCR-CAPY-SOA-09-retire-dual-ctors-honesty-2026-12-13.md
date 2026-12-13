# P4 Audit — STORY-SCR-CAPY-SOA-09 (`retire-dual-ctors-honesty`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **code-first**
- **Дата:** 2026-12-13
- **UTC run:** 2026-12-13T16:36:24Z (P4 VAL local)
- **builder_project:** capybara
- **ROLE:** VAL-capybara · read-only vs product code (no fix · **≠ mark story lifecycle DONE** · **≠ invent REQ-19 Accept / Live Pass**)
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MSOA/stories/STORY-SCR-CAPY-SOA-09-retire-dual-ctors-honesty/STORY-SCR-CAPY-SOA-09-retire-dual-ctors-honesty.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-money-journal-soa-strangler/STORY-SCR-CAPY-SOA-09-retire-dual-ctors-honesty.md`
- **AC:** REQ-19 in-scope recount AC-M01…M03 · dual-ctor retire MCP · honesty AC-M05…M08 · arch DP1 step 5
- **Pkg tip:** `pkg-000166-20261213-capy-soa-09-retire-dual-ctors-honesty` (active)
- **Gate (disk):** `…/story-acceptance-gate-STORY-SCR-CAPY-SOA-09-retire-dual-ctors-honesty.md` — **PASS** · `2026-12-13T16:36:00Z`
- **Run-summary:** `capybara/docs/tasks/run-reports/run-summary-20261213-1636-capy-soa-09-retire-dual-ctors-honesty.md`
- Soft≠Live: Live Pass / REQ-19 Accept / story lifecycle DONE ≠ invent

## Scope

MCP `actionInvoker` SOA-only hot path · `ESOA_DUAL_CTOR_RETIRED` fail-closed · `req19InScopeToolInventory.js` · `soaSoftHonestyLocks.js` · `soa09-retire-dual-ctors-honesty-soft.test.js`. OOS: REQ-19 Accept · Live Pass · CLI Action `runCore` thin slices (SOA-05…08).

## Commands (VAL)

```bash
cd capybara && npm test -- --grep SOA-09
# 7 passing @ 2026-12-13T16:36:24Z

cd capybara && npm test -- --grep SOA-08
# 8 passing (SOA-08 hard-dep regression)
```

## Facts (code vs AC)

| Claim | Evidence | Result |
|-------|----------|--------|
| AC-M01…M03 inventory ↔ registry | `req19InScopeToolInventory.js` L8–32 · test L35–40 vs `FAMILY_MCP_TOOLS` | Pass Soft≠Live |
| Compose recount in-scope contracts | test L43–56 · `composeSharedSoaServices.js` auto-register | Pass Soft≠Live |
| No MCP `built.instance.execute` hot path | `actionInvoker.js` L506–522 SOA branches · L519–521 default throw · test L67–75 | Pass Soft≠Live |
| Fail-closed missing debtOp/advanceOp | L240–247 · L265–271 · test L78–96 | Pass Soft≠Live |
| SOA dispatch kinds sweep/debt | test L99–117 `sweep_soa` · `debt_advance_read` | Pass Soft≠Live |
| AC-M05…M08 honesty locks disk | `soaSoftHonestyLocks.js` L7–14 · test L58–65 (partial keys) | Pass documented · **F-COV-02** |
| DP8 SOA-05…08 regression | test L120–131 `it(` count **8** each · VAL SOA-08 **8** pass | Pass proxy · **F-COV-01** |
| SOA-08 regression grep | **8** pass | No regression |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS Soft≠Live**

**Product AC/DoD (gate on disk):** **yes** (`2026-12-13T16:36:00Z`) Soft≠Live · **VAL code-backed AC:** **yes** (**7** grep SOA-09 + SOA-08 **8**).

**REQ-19 Accept / story lifecycle DONE / Live Pass:** **not asserted** (await OP **P5/P8** Soft≠Live).

## Findings counts

Crit **0** · High **0** · Med **0** · Low **5** · Info **1**

### Gaps (product · Med+)

_None._

### Gaps (Low / doc / coverage)

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-COV-01 | Low | DP8 regression = `it(` **line count** в файлах (`soa09-…-soft.test.js` L29–31 · L120–131), не VAL `npm test --grep SOA-05…08` в gate | Добавить grep regression в gate/run-summary или P5 waive as proxy |
| F-COV-02 | Low | Honesty test assert только 4/6 ключей `SOA_SOFT_HONESTY_LOCKS`; нет assert `AC_M07_CHILD_GRANTS` · `AC_M05_STATEMENT` | Расширить test L58–65 или cross-ref gate row |
| F-DOC-01 | Low | Backlog `decision_ref`: **Todo** · unchecked AC · §Verified «Full money SOA Soft: **Absent**» | backlog/INDEX reconcile с pipeline P3/P4 |
| F-DOC-02 | Low | Epic `EPIC-SCR-CAPY-MSOA.md` L11 «SOA-09 **backlog**» vs P3 wire Done | SSOT sync epic Deepened + story row 09 post-P3 |
| F-DOC-03 | Low | Run-summary t04 «mcp03/mcp04/jcut02 SOA kinds» **Absent** в `soa09-…-soft.test.js`; `executeFamilyAction` JSDoc L300 «via Action ctor» stale | Sync run-summary/gate narrative · doc-only invoker comment |

### Regressions / residual

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | Full `npm test` suite not run VAL P4 | CI / operator residual · ≠ P4 blocker |

## Task / gate alignment (disk)

| Artifact | P3 | P4 VAL |
|----------|----|--------|
| t01 dual-ctor retire MCP | Done | **confirmed** `ESOA_DUAL_CTOR_RETIRED` · no `built.instance.execute` |
| t02 inventory recount | Done | **confirmed** `req19InScopeToolInventory.js` |
| t03 honesty locks | Done | **confirmed** `soaSoftHonestyLocks.js` · **F-COV-02** |
| t04 soft unit + DP8 proxy | Done | **confirmed** **7** pass · **F-COV-01** · **F-DOC-03** |
| t05 story-acceptance-verification | Done PASS | **confirmed** gate aligns VAL |
| Gate | PASS disk | **confirmed** Soft≠Live |

## Bullrun

Обновлено: `capybara/docs/tasks/bullrun-launch-index.md` — шапка SOA-09 · chronology P4 · таблица story/t01–t05.