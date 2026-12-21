# STORY-SCR-CAPY-MHARD-16 — local mock matrix args and closure coverage

## Meta
- **Key:** `STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage`
- **source:** `backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md` · [`../../../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md`](../../../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md)
- **Epic:** `EPIC-SCR-CAPY-MHARD` (pipeline REUSE)
- **Status:** Product Done Soft≠Live · P3 continuation `2026-12-21T13:49:30Z` · evidence Present · gate PASS · [run-summary](../../../../run-reports/run-summary-20261221-1349-capy-mhard-16-p3-continuation.md) · ≠ REQ-15 Accept · ≠ Live Pass · ≠ lifecycle DONE
- **Parent REQ:** [`../../../../../requirements/15-mcp-live-hardening.md`](../../../../../requirements/15-mcp-live-hardening.md) residual Soft≠Live · MCP [`../../../../../requirements/13-mcp-family-tools-and-skill.md`](../../../../../requirements/13-mcp-family-tools-and-skill.md)
- **Architecture:** [`../../../../../architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md`](../../../../../architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md) local e2e seam
- **Siblings:** MHARD-12 BLOCKED no reopen · MHARD-15 Product Done no reopen · SOA-22 · DEBT-10
- **Depends:** hard SOA-22 · hard DEBT-10 · soft MHARD-15 Product Done Soft≠Live
- **Blocks:** honest local mock E39/E54/E41 after product wire
- **Execution skill:** `javascript-pro`
- **Package:** `pkg-000223-20261221-capy-mhard-16-local-mock-matrix-args-closure-coverage`
- **Materialized:** `2026-12-21T12:53:00Z` (backlog)
- **Scaffolded:** `2026-12-21T13:38:11Z`
- **Fence:** historical MHARD-12 / honesty 12:20 / current-code 12:31 / MHARD-15 P6 not rewritten · MHARD-12/13 Status stay BLOCKED · tip no flip · §Now stays REQ-08 · name≠create pipeline tree

## Scope
- E39: `debt.forgive` передаёт ровно один из `amount` / `percent` / `all` (schema уже есть).
- E54: `advance.forgive` передаёт `reason`.
- E41: отдельный цикл доводит card до `pendingResolve===true` (remainder 0 + unresolved sanction) и только тогда зовёт `debt.resolve_closure`. State не invent.
- Новый evidence local mock.
- Product schema/domain forgive/reason не менять.

## Out of scope
- Product wire → SOA-22 / DEBT-10
- E70 confirm precheck → MCP-12 (await proposal approve)
- Child mint → MCP-13 (await proposal approve)
- Flip MHARD-12/13 · Live Pass · tip · §Now · REQ journal

## Verified current state
Refresh `2026-12-21T13:58:24Z` · mirrors backlog SSOT post-P3 + P4 VAL · **≠** lifecycle DONE.
- E39 matrix **pass**: `forgiveArgs` `all: true` [`../../../../../../scripts/mhard12-matrix-e2e.js`](../../../../../../scripts/mhard12-matrix-e2e.js) L846–851
- E54 matrix **pass**: `reason: 'e2e-advance-forgive'` L1067–1070
- E41 matrix **skip** honest · `no pending closure state in runner` — AC allows skip; **skip ≠ Pass** · `recordE41DedicatedClosureCycle` L897+
- Gate **PASS** · evidence [`mhard16-local-mock-matrix-args-closure-coverage-evidence.md`](../../../../../manuals/evidence/mhard16-local-mock-matrix-args-closure-coverage-evidence.md) · **43** IDs
- t01–t05 P3 Done · t06 P6 Done (F-DOC-02)
- Runner deltas: `invokeResult` L102+ · `activeFines` harvest · `humanAmountFromCardField` E41 repay
- Contour outside AC: E35/E37/E40/E70 fail in evidence
- Historical current-code `12:31` / honesty `12:20` — not rewritten by MHARD-16 execute writer
- Runner vocab L16 · MHARD-12/13 **BLOCKED** unchanged

## Target / AC
- E39 больше не падает `amount, percent, and all are mutually exclusive` из‑за нуля выбранных полей
- E54: ok или честный limits fail; не `CAPYBARA_ADVANCE_REASON is required` из‑за пустого runner reason
- E41: run если `pendingResolve` true; иначе skip с причиной. skip ≠ Pass
- Новый evidence file · 43 ID · Soft≠Live
- Historical evidence files unchanged

## Code / path Facts
- [`../../../../../../scripts/mhard12-matrix-e2e.js`](../../../../../../scripts/mhard12-matrix-e2e.js)
- [`../../../../../../scripts/mhard15-execute-local-revalidate.js`](../../../../../../scripts/mhard15-execute-local-revalidate.js)
- [`../../../../../../host/mcp/toolRegistry.js`](../../../../../../host/mcp/toolRegistry.js) DEBT_COMMON_ARGS / ADVANCE_COMMON_ARGS
- [`../../../../../../packages/core/src/debt/debtPortion.js`](../../../../../../packages/core/src/debt/debtPortion.js) L37–39
- [`../../../../../../packages/core/src/soa/debtLedgerReadService.js`](../../../../../../packages/core/src/soa/debtLedgerReadService.js) L176

## Technical solution
Solution-written `2026-12-21T12:55:25Z` · executed P3 `2026-12-21T13:49:30Z` · Soft≠Live · evidence **Present** [`mhard16-local-mock-matrix-args-closure-coverage-evidence.md`](../../../../../manuals/evidence/mhard16-local-mock-matrix-args-closure-coverage-evidence.md).

**Seam (closed P3 runner).** E39/E54 runner args shipped; E41 dedicated cycle with honest skip path; `invokeResult` / `activeFines` / `humanAmountFromCardField` deltas on scripts only. Product `packages/core` / `host/mcp` unchanged in story.

**Shipped:** E39 `all: true` L846–851 · E54 `reason` L1067–1070 · E41 `recordE41DedicatedClosureCycle` L897+ · evidence execute `mhard16-execute-local-matrix-evidence.js` · P6 doc SSOT sync `2026-12-21T13:58:24Z`.

**Invariants.** skip ≠ Pass. documented_fail ≠ pass. Dummy UUID нет. Secrets redacted. Local mock only. `CAPY_MODE=mock`.

**Out of scope stays.** SOA-22 / DEBT-10 product wire · MCP-12/13 · MHARD-12 flip.

## T

| ID | Название | Files | Steps | Invariant | Check | Mutation | Depends |
|----|----------|-------|-------|-----------|-------|----------|---------|
| t01 | E39 portion args | `mhard12-matrix-e2e.js` L830–837 | один из amount/percent/all | Phase A/B same args | E39 не `mutually exclusive` из‑за нуля полей | local mock forgive | — |
| t02 | E54 reason arg | L986–989 | `reason` на advance.forgive | пустой runner reason не маскируется | E54 не reason-required из‑за runner | local mock advance.forgive | — |
| t03 | E41 closure cycle | `recordE41` L876–925 + новый цикл | sanction + full repay → observe card | no invent pendingResolve | E41 run или честный skip | local mock resolve_closure | SOA-22 |
| t04 | new evidence revalidate | execute writer / новый evidence file | local mock 43 ID | historical files untouched | Soft≠Live dump/evidence | local matrix run | t01–t03 · DEBT-10 · SOA-22 |

## Technical subtasks (pipeline)

| Task | Backlog / plan | AC trace |
|------|----------------|----------|
| t01 | E39 `debt.forgive` portion args | Target AC 1 · Scope E39 |
| t02 | E54 `advance.forgive` reason | Target AC 2 · Scope E54 |
| t03 | E41 pending-resolve cycle | Target AC 3 · Scope E41 |
| t04 | New evidence 43 ID | Target AC 4–5 · Scope evidence |
| t05 | Story acceptance verification | all Target / AC |

## Task queue (pkg-000223)

| # | Task | Status |
|---|------|--------|
| t01 | [task-scr-capybara-t01-e39-debt-forgive-portion-args](task-scr-capybara-t01-e39-debt-forgive-portion-args/README.md) | 🟢 P3 Done |
| t02 | [task-scr-capybara-t02-e54-advance-forgive-reason-arg](task-scr-capybara-t02-e54-advance-forgive-reason-arg/README.md) | 🟢 P3 Done |
| t03 | [task-scr-capybara-t03-e41-pending-resolve-closure-cycle](task-scr-capybara-t03-e41-pending-resolve-closure-cycle/README.md) | 🟢 P3 Done · E41 honest skip |
| t04 | [task-scr-capybara-t04-local-mock-evidence-revalidate](task-scr-capybara-t04-local-mock-evidence-revalidate/README.md) | 🟢 P3 Done |
| t05 | [task-scr-capybara-t05-story-acceptance-verification](task-scr-capybara-t05-story-acceptance-verification/README.md) | Done · gate PASS Soft≠Live |
| t06 | [task-scr-capybara-t06-backlog-verified-ssot-sync](task-scr-capybara-t06-backlog-verified-ssot-sync/README.md) | 🟢 P6 Done · F-DOC-02 |
| t07 | [task-scr-capybara-t07-pipeline-verified-ssot-sync](task-scr-capybara-t07-pipeline-verified-ssot-sync/README.md) | 🟢 P6 Done · F-DOC-03 |
| t08 | [task-scr-capybara-t08-pipeline-technical-solution-evidence-sync](task-scr-capybara-t08-pipeline-technical-solution-evidence-sync/README.md) | 🟢 P6 Done · F-DOC-04 |

## Validation Gate / Dependencies
- Local mock matrix Soft≠Live после SOA-22 и DEBT-10
- Depends: hard SOA-22 · hard DEBT-10 · soft MHARD-15 Product Done
- Product Done Soft≠Live · gate PASS · P6 gap doc sync `2026-12-21T13:58:24Z` · F-DOC-* closed

**Gate:** [story-acceptance-gate-STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md](story-acceptance-gate-STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md) · **PASS** Soft≠Live