# STORY-SCR-CAPY-MHARD-15 — local mock debt repay journal revalidate

## Meta
- **Key:** `STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate`
- **source:** `backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`
- **Epic:** `EPIC-SCR-CAPY-MHARD` (REUSE)
- **Status:** 🟢 Product Done Soft≠Live · P7 r2 PASS · OPEN gaps **0** · P3 execute · P4 audit **PASS** `2026-12-21T11:08:09Z` · P6 r2 closed `2026-12-21T11:18:47Z` · gate **PASS** (local) `2026-12-21T11:05:42Z` · **≠** lifecycle DONE · **≠** Live Pass · **≠** REQ-15 Accept · MHARD-12/13 **BLOCKED** unchanged
- **P4 audit:** [`capybara-mhard-15-local-mock-debt-repay-journal-revalidate-p4-audit.md`](../../../../../analysis/capybara-mhard-15-local-mock-debt-repay-journal-revalidate-p4-audit.md)
- **Parent REQ:** [`../../../../../requirements/15-mcp-live-hardening.md`](../../../../../requirements/15-mcp-live-hardening.md) residual Soft≠Live · journal [`../../../../../requirements/17-ledger-postings-and-documents.md`](../../../../../requirements/17-ledger-postings-and-documents.md) · **no new REQ** (story-wave)
- **Architecture (Nested tech):** [`../../../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md`](../../../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md) · [`../../../../../architecture/15-mcp-live-hardening/00-overview.md`](../../../../../architecture/15-mcp-live-hardening/00-overview.md) · [`../../../../../architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md`](../../../../../architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md)
- **Related:** MHARD-12 local mock matrix · LPOST-15 repay roundtrip · REQ-01 remainder
- **Depends:** hard LPOST-15 after execute Soft≠Live · soft MHARD-12 rerun evidence Present
- **Blocks:** honest local mock `debt.summary` after repay seam · later MHARD-12 product re-gate
- **Execution skill:** `javascript-pro`
- **Package:** `pkg-000215-20261221-capy-mhard-15-local-mock-debt-repay-journal-revalidate`
- **Scaffolded:** `2026-12-21T11:00:53Z`
- **Fence:** tip no flip MHARD-12 · MHARD-13 · MHARD-14 · LPOST-14 · Soft≠Live · prod DB / Railway not mutated · historical MHARD-12 evidence not rewritten

## Problem (verified)
Rerun after LPOST-14 recorded FAIL E10 line 5, E11/E31 line 6 `EDEBT_CORRUPT` · debt amount must be an integer string. Skip E32–E41 cascade from no debtId; E39 forgive create failed; E40 no operationId; E41/E71 runner skip. Fail-closed remainder is the symptom. Owner of persist/read seam is LPOST-15. This story owns local mock runtime evidence after that seam: any remaining mock `kind=repay` with `amount_raw NULL` and a live posting get the posting amount; then summary of bastian/tristan and a new full matrix. Historical MHARD-12 files stay. MHARD-12/13 Status stay BLOCKED in this materialize wave.

## Scope
- On local `55322`, any mock `kind=repay` rows with `amount_raw NULL` and a live linked `posting.amount_raw` get that posting amount. Prod is not touched. `gfl_reality` rows are not changed.
- After LPOST-15 and that local backfill (or a recorded no-op if no NULL repay remains): `debt.summary` bastian/tristan no longer `EDEBT_CORRUPT` because of these repay rows.
- Full matrix E00–E71 on local mock is evidence. Skip E32–E40 must either run or honest FAIL with host code. E41/E71 runner skip is not Pass.
- New evidence file. Historical MHARD-12 files are not rewritten.

## Out of scope
- Live MCP
- Railway
- Restore prod dump
- Flip MHARD-12/13 in materialize
- Child Bearer invent
- Product code besides later execute
- Child REQ
- Epic pipeline trees
- Weaken `EDEBT_CORRUPT`

## Verified current state (Code Facts Soft≠Live)
- Rerun evidence [`mhard12-local-mock-mcp-e2e-rerun-after-lpost14.md`](../../../../../manuals/evidence/mhard12-local-mock-mcp-e2e-rerun-after-lpost14.md): Overall EXECUTE Soft≠Live · FAIL E10 L47 `EDEBT_CORRUPT` line 5 · E11 L48 / E31 L63 line 6 · skip E32–E41 L64–73 · E71 L83 · skip ≠ product Pass L96 · historical MHARD-12 file retained L5
- Local `55322` read-only @ materialize `2026-12-21T10:38:51Z`: `debt` **8** · `debt_event` **36** · `posting` **88**. Mock events **11**. Two mock `kind=repay` now have `amount_raw=100000000` and live posting `100000000` (ids `6d49cad9-758b-45f7-b0db-36821584effc` · `cb4d19b7-22f5-49e1-ad50-f55eaa77d10d`). Six `gfl_reality` `kind=repay` rows already have amounts. No `kind=repay` with `amount_raw NULL` on this read. Mock `set_due` amount NULL is expected (due has no amount).
- Plan-time note (not current DB): earlier session recorded two mock repay `amount_raw NULL` with posting `100000000`. Current read above supersedes that for this materialize.
- Mapper post-LPOST-15: [`section4JournalRead.js`](../../../../../../packages/core/src/journals/section4JournalRead.js) L18 `repay: 'repay-settled'` · roundtrip on read path **Present** on disk.
- P3 execute `2026-12-21T11:05:42Z`: [`mhard15-local-mock-debt-repay-journal-revalidate-evidence.md`](../../../../../manuals/evidence/mhard15-local-mock-debt-repay-journal-revalidate-evidence.md) · dump `/tmp/mhard15-matrix-2026-12-21T110529368Z.json` · **43/43** rows.
- MHARD-12 STORY Status: product BLOCKED (E24) · pipeline MHARD-12 unchanged
- MHARD-13 STORY Status: Overall BLOCKED · pipeline MHARD-13 unchanged
- LPOST-15: **Done** Soft≠Live · P7 gap PASS · unit + mapper seam on disk
- Prod DB / Railway mutate in this materialize: **not done**

## Acceptance Criteria
- [x] AC-H15-01: backfill only local mock `55322`, only `repay` with NULL and live posting; `gfl_reality` rows not changed. If no such NULL row remains, record no-op and do not mutate filled amounts
- [x] AC-H15-02: after LPOST-15 + backfill (or recorded no-op) summary of the two wallets does not fail on these repay
- [x] AC-H15-03: new matrix evidence; residual/`EDEBT_CORRUPT` ≠ Pass
- [x] AC-H15-04: MHARD-12/13 Status not flipped in materialize; re-gate only after execute
- [x] AC-H15-05: prod DB / Railway not mutated
- [x] tip no flip: MHARD-12 · MHARD-13 stay BLOCKED in this materialize

## Nested tech (слой 2 · arch sibling/extend)

Sibling (shared with LPOST-15):
- [`05-repay-settled-amount-kind-roundtrip.md`](../../../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md)

Extend:
- [`15/00-overview.md`](../../../../../architecture/15-mcp-live-hardening/00-overview.md) — siblings / follow-on pointer
- [`15/04-runtime-image-host-e2e-orphan-disposition.md`](../../../../../architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md) — MHARD-15 pointer

No second REQ. Local backfill is runtime evidence, not the code seam. Persist implementation stays in LPOST-15 execute.

## Technical subtasks (pipeline)

| ID | Path | Status |
|----|------|--------|
| t01 | task-scr-capybara-t01-local-mock-repay-amount-backfill | 🟢 P3 Done · P4 **confirmed** |
| t02 | task-scr-capybara-t02-debt-summary-bastian-tristan-after-seam | 🟢 P3 Done · P4 **confirmed** (E10/E11) |
| t03 | task-scr-capybara-t03-full-matrix-evidence-new-file | 🟢 P3 Done · P4 **confirmed** |
| t04 | task-scr-capybara-t04-matrix-skip-fail-honesty-e32-e71 | 🟢 P3 Done · P4 **confirmed** partial F-SCOPE-01 |
| t05 | task-scr-capybara-t05-mhard12-13-tip-lock-prod-untouched | 🟢 P3 Done · P4 **confirmed** F-REG-01 caveat |
| t06 | task-scr-capybara-t06-story-acceptance-verification | 🟢 P3 Done · P4 **confirmed** |
| t07 | task-scr-capybara-t07-backlog-dashboard-ssot-sync | 🟢 P6 Done `2026-12-21T11:14:31Z` |
| t08 | task-scr-capybara-t08-matrix-e32-e40-preconditions | 🟢 P6 Done · E32–E40 9/9 pass/fail |
| t09 | task-scr-capybara-t09-evidence-hygiene-auth-wording | 🟢 P6 Done · F-REG-01/F-EVID-01 |
| t10 | task-scr-capybara-t10-backlog-nested-t-mapper-sync | 🟢 P6 r2 Done `2026-12-21T11:18:47Z` |

## P5/P6 gap wave (post-P4 audit)

- **Pkg satellite:** `pkg-000216` · **`pkg-000217`** r2 · tip **`pkg-000215`** active
- **run_mode r1:** `capymhard15_dec21_p5_gap` · P6 `2026-12-21T11:14:31Z`
- **run_mode r2:** `capymhard15_dec21_p5_gap_r2` · P6 r2 closed `2026-12-21T11:18:47Z` · OPEN VAL gaps **0**

## Validation Gate
- [x] AC above Soft≠Live after execute
- [x] No claim Live Pass / REQ-15 Accept
- [x] MHARD-12/13 Status unchanged (BLOCKED)
- [x] Historical MHARD-12 **rerun-after-lpost14** unchanged @ P4 git diff **0** · execute-evidence dirty left-over **MHARD-14** (F-REG-01)
- [x] P3 execute: `scripts/mhard15-execute-local-revalidate.js` + evidence (was scaffold-only at P1)

## Acceptance Gate
- Gate file: [`story-acceptance-gate-STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md`](./story-acceptance-gate-STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md) **PASS** Soft≠Live · Verified `2026-12-21T11:05:42Z`