# STORY-SCR-CAPY-MHARD-16 — local mock matrix args and closure coverage

## Meta
- **Key:** `STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage`
- **Epic:** `EPIC-SCR-CAPY-MHARD`
- **Status:** Product Done Soft≠Live · evidence Present · ≠ REQ-15 Accept · ≠ Live Pass · ≠ lifecycle DONE
- **Parent REQ:** [`../../../requirements/15-mcp-live-hardening.md`](../../../requirements/15-mcp-live-hardening.md) residual Soft≠Live · MCP [`../../../requirements/13-mcp-family-tools-and-skill.md`](../../../requirements/13-mcp-family-tools-and-skill.md)
- **Architecture:** [`../../../architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md`](../../../architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md) local e2e seam
- **Source:** [`../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md`](../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md) · operator locks: new keys · matrix args only for E39/E54 · cover E41 if state observed · MHARD-12 not reopen
- **Siblings:** MHARD-12 BLOCKED no reopen · MHARD-15 Product Done no reopen · SOA-22 · DEBT-10
- **Depends:** hard SOA-22 · hard DEBT-10 · soft MHARD-15 Product Done Soft≠Live
- **Blocks:** honest local mock E39/E54/E41 after product wire
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-12-21T12:53:00Z`
- **Solution-written:** `2026-12-21T12:55:25Z`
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
Refresh `2026-12-21T13:58:24Z` · post-P3 execute + P4 VAL Soft≠Live · **≠** lifecycle DONE.
- E39 matrix **pass**: `forgiveArgs` `all: true` [`../../../../scripts/mhard12-matrix-e2e.js`](../../../../scripts/mhard12-matrix-e2e.js) L846–851 · evidence E39 pass
- E54 matrix **pass**: `reason: 'e2e-advance-forgive'` L1067–1070 · evidence E54 pass
- E41 matrix **skip** honest · `no pending closure state in runner` — Target AC allows skip when `pendingResolve` not observed; **skip ≠ Pass** · dedicated `recordE41DedicatedClosureCycle` L897+
- Gate **PASS** Soft≠Live `2026-12-21T13:49:30Z` · evidence [`mhard16-local-mock-matrix-args-closure-coverage-evidence.md`](../../../manuals/evidence/mhard16-local-mock-matrix-args-closure-coverage-evidence.md) · **43** IDs · dump `/tmp/mhard16-matrix-2026-12-21T134819796Z.json`
- Runner deltas (scripts only P3): `invokeResult` gated MCP unwrap L102+ · `harvestFineId`/`activeFines` · `humanAmountFromCardField` for E41 repay amount
- Contour **outside story AC** (recorded in evidence, not AC blockers): E35/E37/E40/E70 fail · E36 pass
- Current-code evidence `2026-12-21T12:31:03Z` — **historical**; MHARD-16 writer does not overwrite honesty `12:20` / MHARD-15 P6 / MHARD-12 execute paths
- Execute writer: [`mhard16-execute-local-matrix-evidence.js`](../../../../scripts/mhard16-execute-local-matrix-evidence.js) single outfile only
- Schema MCP `amount`/`percent`/`all` (read-only): [`../../../../host/mcp/toolRegistry.js`](../../../../host/mcp/toolRegistry.js) L39–42 · product unchanged in story
- Runner vocab L16 · skip ≠ Pass · MHARD-12/13 **BLOCKED** unchanged

## Target / AC
- E39 больше не падает `amount, percent, and all are mutually exclusive` из‑за нуля выбранных полей
- E54: ok или честный limits fail; не `CAPYBARA_ADVANCE_REASON is required` из‑за пустого runner reason
- E41: run если `pendingResolve` true; иначе skip с причиной. skip ≠ Pass
- Новый evidence file · 43 ID · Soft≠Live
- Historical evidence files unchanged

## Code / path Facts
- [`../../../../scripts/mhard12-matrix-e2e.js`](../../../../scripts/mhard12-matrix-e2e.js)
- [`../../../../scripts/mhard15-execute-local-revalidate.js`](../../../../scripts/mhard15-execute-local-revalidate.js)
- [`../../../../host/mcp/toolRegistry.js`](../../../../host/mcp/toolRegistry.js) DEBT_COMMON_ARGS / ADVANCE_COMMON_ARGS
- [`../../../../packages/core/src/debt/debtPortion.js`](../../../../packages/core/src/debt/debtPortion.js) L37–39
- [`../../../../packages/core/src/soa/debtLedgerReadService.js`](../../../../packages/core/src/soa/debtLedgerReadService.js) L176

## Technical solution
Solution-written `2026-12-21T12:55:25Z` · executed P3 `2026-12-21T13:49:30Z` · Soft≠Live · evidence **Present** [`mhard16-local-mock-matrix-args-closure-coverage-evidence.md`](../../../manuals/evidence/mhard16-local-mock-matrix-args-closure-coverage-evidence.md) · **43** matrix IDs.

**Seam (closed P3 runner).** E39/E54 — runner args only (product schema unchanged). E41 — dedicated `recordE41DedicatedClosureCycle`; honest **skip** when `pendingResolve` not observed (**skip ≠ Pass**). Runner deltas: `invokeResult` gated MCP unwrap · `activeFines` harvest · `humanAmountFromCardField` for full repay amount. Product `packages/core` / `host/mcp` **unchanged** in story.

**Shipped (P3):**
1. E39: `forgiveArgs` `all: true` L846–851 · matrix pass
2. E54: `fgArgs.reason` L1067–1070 · matrix pass
3. E41: dedicated cycle L897+ → `debt.show` → resolve only if `card.pendingResolve===true`; else documented skip
4. Evidence writer: `mhard16-execute-local-matrix-evidence.js` → mhard16 evidence only (historical paths fenced)
5. P6 P5-gap doc sync `2026-12-21T13:58:24Z` — Verified/Technical solution SSOT (F-DOC-02/03/04 closed)

**Invariants.** skip ≠ Pass. documented_fail ≠ pass. Dummy UUID нет. Secrets redacted. Local mock only. `CAPY_MODE=mock`.

**Out of scope stays.** SOA-22 / DEBT-10 product wire · MCP-12/13 · MHARD-12 flip.

## T

| ID | Название | Files | Steps | Invariant | Check | Mutation | Depends |
|----|----------|-------|-------|-----------|-------|----------|---------|
| t01 | E39 portion args | `mhard12-matrix-e2e.js` L830–837 | один из amount/percent/all | Phase A/B same args | E39 не `mutually exclusive` из‑за нуля полей | local mock forgive | — |
| t02 | E54 reason arg | L986–989 | `reason` на advance.forgive | пустой runner reason не маскируется | E54 не reason-required из‑за runner | local mock advance.forgive | — |
| t03 | E41 closure cycle | `recordE41` L876–925 + новый цикл | sanction + full repay → observe card | no invent pendingResolve | E41 run или честный skip | local mock resolve_closure | SOA-22 |
| t04 | new evidence revalidate | execute writer / новый evidence file | local mock 43 ID | historical files untouched | Soft≠Live dump/evidence | local matrix run | t01–t03 · DEBT-10 · SOA-22 |

## Validation Gate / Dependencies
- Local mock matrix Soft≠Live после SOA-22 и DEBT-10
- Depends: hard SOA-22 · hard DEBT-10 · soft MHARD-15 Product Done
- Gate PASS Soft≠Live `2026-12-21T13:49:30Z` · P6 gap doc sync `2026-12-21T13:58:24Z` · F-DOC-02/03/04 **closed** · contour residual E35/E37/E40/E70 in evidence (outside story AC)
