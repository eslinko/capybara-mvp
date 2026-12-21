# P4 Audit — STORY-SCR-CAPY-MHARD-16 (`local-mock-matrix-args-closure-coverage`)

- **Тип:** hard audit Soft≠Live · analysis.mdc · **evidence + runner-first** (product `packages/core` / `host/mcp` **OOS** edits)
- **UTC run:** `2026-12-21T13:54:19Z`
- **builder_project:** capybara
- **ROLE:** VAL-capybara · RO · **≠** lifecycle DONE · **≠** Live Pass · **≠** REQ-15 Accept
- **Story (pipeline):** `capybara/docs/tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md`
- **Pkg tip:** `pkg-000223-20261221-capy-mhard-16-local-mock-matrix-args-closure-coverage` (active)
- **Evidence:** `capybara/docs/manuals/evidence/mhard16-local-mock-matrix-args-closure-coverage-evidence.md`
- **Dump (not committed):** `/tmp/mhard16-matrix-2026-12-21T134819796Z.json` · **43** IDs
- **Run-summaries:** `run-summary-20261221-1342-capy-mhard-16-p3.md` (gate OPEN @ E41 fail) · `run-summary-20261221-1349-capy-mhard-16-p3-continuation.md` (gate PASS)
- **Historical hashes @ P4:** honesty `f8d4ea6a…` · MHARD-15 P6 `387c86b5…` (SHA-256; paths under `docs/manuals/evidence/`)

## Scope (AC verbatim judge)

| AC | Evidence | P4 VAL |
|----|----------|--------|
| E39 не `mutually exclusive` из‑за нуля portion fields | Dump E39 **pass** `forgive ok` · runner `forgiveArgs` `all: true` L846–851 · no `mutually exclusive` in dump | **Pass** |
| E54 ok или limits fail; не `CAPYBARA_ADVANCE_REASON` от пустого runner | Dump E54 **pass** · `fgArgs.reason` L1067–1070 · no reason-required in dump | **Pass** |
| E41: run if `pendingResolve`; else skip + reason; skip ≠ Pass | Dump E41 **skip** `no pending closure state in runner` · `recordE41DedicatedClosureCycle` L897–959 · `recordResolveClosureForCard` L973–977 (no invent) · evidence notes contour: sanction not on card after repay | **Pass** (verbatim AC; **≠** Scope bullet «доводит до pendingResolve») |
| Новый evidence · 43 ID · Soft≠Live | `mhard16-*-evidence.md` · jq length **43** · `CAPY_MODE=mock` E05 | **Pass** |
| Historical evidence unchanged | `mhard16-execute-local-matrix-evidence.js` L5–6 single outfile · honesty/MHARD-15 paths not writer targets | **Pass** |

**Contour (outside AC, recorded):** E35/E37/E40/E70 **fail** in dump/evidence · E36 pass · **≠** invent story AC requiring 43 pass.

**Locks:** MHARD-12/13 **BLOCKED** in evidence L25–26 · §Now REQ-08 · Bearer **not** logged (evidence L15) · dual-auth mint redacted.

## Disk vs backlog (contradictions)

| Artifact | Claim | P4 on disk |
|----------|-------|------------|
| Meta / gate | Product Done · gate PASS `13:49:30Z` | aligned with continuation run-summary |
| Backlog **Verified** L31–40 | pre-P3 E39/E54/E41 failures | **stale** vs runner L846+ / evidence |
| Pipeline **Verified** L33–42 | duplicate pre-P3 | **stale** |
| Pipeline **Technical solution** L61 | `evidence Absent until execute` | **stale** vs evidence Present |
| P3 first summary | E41 **fail** sanctionType | superseded by continuation → honest **skip** |

## Runner facts (scripts only)

| Task | Path | Check |
|------|------|-------|
| t01 E39 | `scripts/mhard12-matrix-e2e.js` L846–855 | `all: true` single portion |
| t02 E54 | L1067–1076 | `reason: 'e2e-advance-forgive'` |
| t03 E41 | L897–959 dedicated cycle; L967–1001 resolve if `pendingResolve` | dedicated **sanB ok** path; skip when `card.pendingResolve !== true` |
| t04 evidence | `scripts/mhard16-execute-local-matrix-evidence.js` | writes mhard16 evidence only |

**E41 honesty (VAL):** Cycle executes create → sanction_add → full repay → `debt.show` → observes card. Skip reason matches code branch L975–976. Evidence attributes `pendingResolve` absence to **sanction not on card after repay** on local contour — **≠** dummy `pendingResolve`; **≠** skip recorded as pass in matrix vocab.

**Regression note:** P3 tranche 1 (`13:42:40Z`) recorded E41 **fail** before host restart + `invokeResult`/`remainder_human` fixes — documented; final evidence tranche authoritative.

## Findings counts

Crit **0** · High **0** · Med **0** · Low **3** · Info **2**

### Gaps

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-DOC-02 | Low | Backlog **Verified current state** L31–40 still pre-P3 | P5 backlog Verified sync post-P3 |
| F-DOC-03 | Low | Pipeline story **Verified** L33–42 stale | P5 pipeline Verified sync |
| F-DOC-04 | Low | Pipeline **Technical solution** still «evidence Absent until execute» L61 | P5 mirror shipped evidence + runner deltas |

### Info

| ID | Sev | Finding | How to close |
|----|-----|---------|--------------|
| F-INFO-01 | Info | E41 **resolve_closure run** path not observed in final matrix (only skip) | Accept per AC; follow-up story if Scope «довести pendingResolve» required |
| F-INFO-02 | Info | E35 `fine not found` on contour after E34 pass | Outside MHARD-16 AC; matrix contour residual |

**OPEN invent product code (Crit/High/Med) = 0**

**Verdict: PASS** Soft≠Live (verbatim AC + evidence on disk) · **≠** Live Pass · **≠** REQ-15 Accept · **≠** lifecycle DONE · gate PASS **confirmed** with **F-DOC-*** doc desync

## Commands (VAL)

```bash
jq '.matrix | length' /tmp/mhard16-matrix-2026-12-21T134819796Z.json   # 43
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates  # ok 5 paths pkg-000223
```

## Bullrun (`capybara/docs/tasks/bullrun-launch-index.md`)

| Key | Post-P4 VAL |
|-----|-------------|
| STORY-SCR-CAPY-MHARD-16 | P4 **PASS** Soft≠Live `13:54:19Z` · [audit](./capybara-mhard-16-local-mock-matrix-args-closure-coverage-p4-audit.md) · ≠ DONE |
| GATE | PASS (unit/matrix AC) · F-DOC-* open |
| t01–t05 | P4 **confirmed** on evidence dump |
| pkg-000223 | active |
| §Now | **REQ-08** |
| MHARD-12/13 | **BLOCKED** |

**Next (label only):** P5 doc gaps **or** P8 lifecycle — not executed here.