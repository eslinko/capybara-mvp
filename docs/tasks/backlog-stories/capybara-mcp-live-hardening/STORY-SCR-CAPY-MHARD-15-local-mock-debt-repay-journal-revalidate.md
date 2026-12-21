# STORY-SCR-CAPY-MHARD-15 — local mock debt repay journal revalidate

## Meta
- **Key:** `STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate`
- **Epic:** `EPIC-SCR-CAPY-MHARD`
- **Status:** 🟢 Product Done Soft≠Live · P7 r2 PASS · OPEN gaps **0** · gate **PASS** (local) `2026-12-21T11:05:42Z` · P6 r2 `2026-12-21T11:18:47Z` · **pkg-000215** · **≠** lifecycle DONE · **≠** Live Pass · **≠** REQ-15 Accept · MHARD-12/13 **BLOCKED** unchanged
- **Parent REQ:** [`../../../requirements/15-mcp-live-hardening.md`](../../../requirements/15-mcp-live-hardening.md) residual Soft≠Live · journal [`../../../requirements/17-ledger-postings-and-documents.md`](../../../requirements/17-ledger-postings-and-documents.md) · **no new REQ** (story-wave)
- **Architecture (Nested tech):** [`../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md`](../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md) · [`../../../architecture/15-mcp-live-hardening/00-overview.md`](../../../architecture/15-mcp-live-hardening/00-overview.md) · [`../../../architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md`](../../../architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md)
- **Related:** MHARD-12 local mock matrix · LPOST-15 repay roundtrip · REQ-01 remainder
- **Depends:** hard LPOST-15 after execute Soft≠Live · soft MHARD-12 rerun evidence Present
- **Blocks:** honest local mock `debt.summary` after repay seam · later MHARD-12 product re-gate
- **Execution skill:** `javascript-pro`
- **Materialized:** `2026-12-21T10:38:51Z`
- **Pipeline:** [STORY pipeline](../../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate/) · **pkg-000215** · gate **PASS** (local) `2026-12-21T11:05:42Z` · P5 gap t07–t09 · **pkg-000216** satellite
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
- MHARD-15 evidence [`mhard15-local-mock-debt-repay-journal-revalidate-evidence.md`](../../../manuals/evidence/mhard15-local-mock-debt-repay-journal-revalidate-evidence.md): P3 execute `2026-12-21T11:05:42Z` · backfill **no-op** · matrix E10/E11 **pass** · no `EDEBT_CORRUPT` repay residual · 43/43 rows · historical MHARD-12 rerun-after-lpost14 **not rewritten** by MHARD-15 runner
- Mapper L18 `repay-settled` (LPOST-15 P8): [`section4JournalRead.js`](../../../../packages/core/src/journals/section4JournalRead.js) — roundtrip seam on disk
- LPOST-15: Product Done Soft≠Live · P6/P7 gap closed · gate PASS unit · **pkg-000213**
- Local contour: `127.0.0.1:18080` · `55322` · `CAPYBARA_ENV_PATH=.env.local-e2e` · prod **not mutated**
- MHARD-12 STORY Status: product **BLOCKED** (E24) · unchanged
- MHARD-13 STORY Status: Overall **BLOCKED** · unchanged
- P4 audit gaps: doc desync closed **t07** · F-SCOPE-01 **t08** · F-REG-01/F-EVID-01 **t09** · F-INFO-01 WAIVED info-nonblocking

## Acceptance Criteria
- [x] AC-H15-01: backfill only local mock `55322`, only `repay` with NULL and live posting; `gfl_reality` rows not changed. If no such NULL row remains, record no-op and do not mutate filled amounts
- [x] AC-H15-02: after LPOST-15 + backfill (or recorded no-op) summary of the two wallets does not fail on these repay
- [x] AC-H15-03: new matrix evidence; residual/`EDEBT_CORRUPT` ≠ Pass
- [x] AC-H15-04: MHARD-12/13 Status not flipped in materialize; re-gate only after execute
- [x] AC-H15-05: prod DB / Railway not mutated
- [x] tip no flip: MHARD-12 · MHARD-13 stay BLOCKED in this materialize

## Nested tech (слой 2 · arch sibling/extend)

Sibling (shared with LPOST-15):
- [`05-repay-settled-amount-kind-roundtrip.md`](../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md)

Extend:
- [`15/00-overview.md`](../../../architecture/15-mcp-live-hardening/00-overview.md) — siblings / follow-on pointer
- [`15/04-runtime-image-host-e2e-orphan-disposition.md`](../../../architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md) — MHARD-15 pointer

No second REQ. Local backfill is runtime evidence, not the code seam. Persist implementation stays in LPOST-15 execute.

## Nested T + Code Facts (слой 3 · в этой STORY)

| ID | Название | Кратко | Code Facts |
|----|----------|--------|------------|
| t01 | Local mock backfill | Only local `55322` mock `repay` with NULL and live posting get posting amount; `gfl_reality` untouched. Current read: two mock repay already `100000000` | Materialize read above · DDL repay requires posting L124 · AC-H15-01 |
| t02 | Summary after seam+backfill | After LPOST-15 and t01/no-op, bastian/tristan summary does not fail on these repay | P3/P6 matrix E10/E11 **pass** · mapper L17–18 `repay` → `repay-settled` [`section4JournalRead.js`](../../../../packages/core/src/journals/section4JournalRead.js) · **≠** pre-LPOST-14 `EDEBT_CORRUPT` residual on repay rows |
| t03 | Full matrix evidence | New file; historical MHARD-12 files not rewritten | [`mhard15-…-evidence.md`](../../../manuals/evidence/mhard15-local-mock-debt-repay-journal-revalidate-evidence.md) · AC-H15-03 |
| t04 | Skip/fail honesty | E32–E40 run or honest FAIL with host code; E41/E71 not Pass | P6 E32–E40 **9/9** pass/fail · E41/E71 skip ≠ Pass |
| t05 | Tip lock / prod untouched | MHARD-12/13 Status no flip in materialize; prod DB / Railway not mutated | STORY MHARD-12/13 BLOCKED Present · AC-H15-04 · AC-H15-05 |

## Dependencies
Hard: LPOST-15 after execute. Soft: MHARD-12 rerun evidence Present. Soft≠Live: local mock ≠ `gfl_reality` Live Pass / REQ-15 Accept.

## Validation Gate
- [x] AC above Soft≠Live after P3 execute
- [x] No claim Live Pass / REQ-15 Accept
- [x] MHARD-12/13 Status unchanged (BLOCKED)
- [x] MHARD-15 does not rewrite historical MHARD-12 matrix files (execute-evidence dirty = MHARD-14 leftover — see t09)
- [x] P3 execute Present · **pkg-000215** · **≠** lifecycle DONE

## Handoff
P3 gate PASS local · P6 gap waves closed (incl. r2 F-DOC-01 Nested T) · **≠** REQ-15 Accept · MHARD-12 re-gate **not** flipped · await P8 lifecycle
