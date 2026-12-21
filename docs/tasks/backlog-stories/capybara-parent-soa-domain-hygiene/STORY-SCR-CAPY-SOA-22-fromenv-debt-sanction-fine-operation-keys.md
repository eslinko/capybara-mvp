# STORY-SCR-CAPY-SOA-22 — FromEnv maps USER-MANUAL CAPYBARA_DEBT_* sanction/fine/operation keys

## Meta
- **Key:** `STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys`
- **Epic:** `EPIC-SCR-CAPY-HYGN`
- **Status:** 🟢 Product Done Soft≠Live (unit) · P3 `2026-12-21T13:03:57Z` · P4 PASS · P6 gap doc `2026-12-21T13:10:09Z` · pipeline + [gate](../../epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys/story-acceptance-gate-STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md) PASS (unit) · **9** mocha SOA-22 · wire **Present** (unit) · ≠ REQ-21 Accept · ≠ Live Pass · ≠ lifecycle DONE
- **Parent REQ:** [`../../../requirements/21-parent-soa-domain-hygiene.md`](../../../requirements/21-parent-soa-domain-hygiene.md) H1 residual Soft≠Live · related [`../../../requirements/01-child-debt-accounting.md`](../../../requirements/01-child-debt-accounting.md) · [`../../../requirements/13-mcp-family-tools-and-skill.md`](../../../requirements/13-mcp-family-tools-and-skill.md)
- **Architecture:** [`../../../architecture/21-parent-soa-domain-hygiene/02-command-and-ledger-sot-h1-h3.md`](../../../architecture/21-parent-soa-domain-hygiene/02-command-and-ledger-sot-h1-h3.md) H1 FromEnv / thin Action
- **Source:** [`../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md`](../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md) · operator locks: new keys · FromEnv reads `CAPYBARA_DEBT_*` · `_transportEnv` stays null · no REQ journal
- **Siblings:** SOA-17 command-first · DEBT-10 fine id · MHARD-16 matrix evidence
- **Depends:** SOA-17 Product Done Soft≠Live
- **Blocks:** MHARD-16 local mock E36/E37/E40
- **Execution skill:** `javascript-pro` (`.cursor/skills/sources/jeffallan-claude-skills/skills/javascript-pro/SKILL.md`)
- **Materialized:** `2026-12-21T12:53:00Z`
- **Solution-written:** `2026-12-21T12:55:25Z`
- **Fence:** tip no flip · §Now stays REQ-08 · MHARD-12/13 BLOCKED unchanged · name≠create pipeline tree

## Scope
- `debtLedgerCommandFromEnv` заполняет `sanctionType` / `sanctionDates` / `fineId` / `sanctionId` из USER-MANUAL/MCP ключей `CAPYBARA_DEBT_SANCTION_TYPE` / `CAPYBARA_DEBT_DATES` / `CAPYBARA_DEBT_FINE_ID` / `CAPYBARA_DEBT_SANCTION_ID`.
- Fallback на уже читаемые `CAPYBARA_SANCTION_TYPE` / `CAPYBARA_SANCTION_DATES` / `CAPYBARA_FINE_ID` / `CAPYBARA_SANCTION_ID`, если DEBT_ ключ пуст и старый ключ задан.
- Command получает `operationId` из `CAPYBARA_DEBT_OPERATION_ID`.
- `reconcile()` читает `command.operationId`, не только `_transportEnv`.
- Command-only ctor по-прежнему ставит `_transportEnv = null`.

## Out of scope
- Restore `_transportEnv` на command-only ctor
- Смена MCP map на ключи без `DEBT_`
- fine id в ответе `fine()` / `debt.show` → DEBT-10
- Live Pass · REQ Accept · tip flip · MHARD-12/13 Status · REQ journal

## Verified current state
Refresh `2026-12-21T13:10:09Z` · post-P3 product Present Soft≠Live.
- MCP пишет DEBT_ keys: [`../../../../host/mcp/toolRegistry.js`](../../../../host/mcp/toolRegistry.js) L345–350
- FromEnv DEBT_* + legacy fallback + `operationId`: [`../../../../packages/core/src/soa/debtLedgerCommand.js`](../../../../packages/core/src/soa/debtLedgerCommand.js) L54–58 · L83 · `envTextDebtFirst` L14–19
- Command-only ctor `_transportEnv = null`: [`../../../../packages/core/src/soa/debtLedgerOrchestratorService.js`](../../../../packages/core/src/soa/debtLedgerOrchestratorService.js) L74–76
- `reconcile()` reads `command.operationId || transportEnvText('CAPYBARA_DEBT_OPERATION_ID')`: same file L956–958
- MCP/CLI mutate command-only: [`executeDebtAdvanceMutateFromEnv.js`](../../../../packages/core/src/soa/executeDebtAdvanceMutateFromEnv.js) L122–126
- Unit SOA-22 **9/9**: [`../../../../tests/unit/soa22-fromenv-debt-keys-soft.test.js`](../../../../tests/unit/soa22-fromenv-debt-keys-soft.test.js) · P3 `2026-12-21T13:03:57Z`
- MHARD-11 spot `2026-12-21T13:10:09Z`: **6** pass · **1** pending · **1** fail (t01 Chai `rejected` harness — pre-existing, not SOA-22 seam); t03 `sanction_add` pass
- Local mock E36/E37/E40 — **out of scope**; backlog defers to MHARD-16 after DEBT-10 (dump `2026-12-21T12:30:48Z` historical)

## Target / AC
- IsolatedEnv с `CAPYBARA_DEBT_SANCTION_TYPE=gadget` и dates даёт непустой `command.sanctionType`
- IsolatedEnv с `CAPYBARA_DEBT_FINE_ID` / `CAPYBARA_DEBT_SANCTION_ID` / `CAPYBARA_DEBT_OPERATION_ID` заполняет command
- `reconcile` с harvested `operationId` не падает `CAPYBARA_DEBT_OPERATION_ID is required` только из‑за null `_transportEnv`
- `_transportEnv` на command-only пути остаётся null
- Unit/caller, которые передают `CAPYBARA_SANCTION_TYPE`, не ломаются

## Code / path Facts
- [`../../../../packages/core/src/soa/debtLedgerCommand.js`](../../../../packages/core/src/soa/debtLedgerCommand.js)
- [`../../../../packages/core/src/soa/debtLedgerOrchestratorService.js`](../../../../packages/core/src/soa/debtLedgerOrchestratorService.js)
- [`../../../../packages/core/src/soa/executeDebtAdvanceMutateFromEnv.js`](../../../../packages/core/src/soa/executeDebtAdvanceMutateFromEnv.js)
- [`../../../../host/mcp/toolRegistry.js`](../../../../host/mcp/toolRegistry.js) (ключи уже DEBT_)

## Technical solution
Solution-written UTC: `2026-12-21T12:55:25Z` · executed P3 `2026-12-21T13:03:57Z` · Soft≠Live · wire **Present** (unit).

**Seam.** MCP и CLI уже кладут USER-MANUAL ключи в isolatedEnv. Command-only ctor обнуляет `_transportEnv`. FromEnv читает другие имена. Arch-21 H1: mapping bag→command только на FromEnv.

**Order at execution time (not this dialog):**
1. Расширить typedef command L10–24 полем `operationId`. Это новое command-поле, потому что текущего id в command нет; MCP/USER-MANUAL ключ уже есть.
2. FromEnv L39–42: сначала `CAPYBARA_DEBT_*`, fallback на текущие `CAPYBARA_SANCTION_*` / `CAPYBARA_FINE_ID` / `CAPYBARA_SANCTION_ID`.
3. Shim L63–66: добавить `CAPYBARA_DEBT_OPERATION_ID` из `operationId`, старые shim-ключи не снимать.
4. `reconcile()` L956–958: `String(this.command.operationId || this.transportEnvText('CAPYBARA_DEBT_OPERATION_ID')).trim()`. Fallback нужен env-ctor тестам.
5. Не возвращать `_transportEnv` на command-only ctor. MCP map не переписывать.

**Invariants.** `_transportEnv === null` на command-only. Domain `SANCTION_TYPES` L1234 не ослаблять. Старые unit с `CAPYBARA_SANCTION_TYPE` живы.

**Out of scope stays.** DEBT-10 · MCP-12/13 · Live Pass · restore transport bag.

## T

| ID | Название | Files | Steps | Invariant | Check | Mutation | Depends |
|----|----------|-------|-------|-----------|-------|----------|---------|
| t01 | FromEnv DEBT_ keys | `debtLedgerCommand.js` L10–45 | Map DEBT_ keys + fallback; typedef `operationId` | command-first; FromEnv only mapper | unit FromEnv: `CAPYBARA_DEBT_SANCTION_TYPE=gadget` → `sanctionType` | нет | — |
| t02 | operationId on command | `debtLedgerCommand.js` · `reconcile()` L956–958 | command.operationId; shim DEBT_OPERATION_ID | `_transportEnv` null on command-only | unit command-only reconcile не `OPERATION_ID is required` из‑за null transport | нет | t01 |
| t03 | unit command-only path | `executeDebtAdvanceMutateFromEnv.js` L122–126 · MHARD-11 L177 | sanction_add/cancel через FromEnv с DEBT_ keys | fallback SANCTION_ keys | MHARD-11 всё ещё fail-closed limits | нет | t01 |

## Validation Gate / Dependencies
- [x] Unit FromEnv + command-only mutate Soft≠Live — **9** SOA-22 mocha PASS `2026-12-21T13:03:57Z`
- [x] Gate PASS (unit) on disk — pipeline story-acceptance-gate
- [ ] Local mock E36/E37/E40 — после DEBT-10, evidence MHARD-16 (not this story)
- Depends: SOA-17 Product Done Soft≠Live
- **≠** lifecycle DONE · **≠** REQ-21 Accept · **≠** Live Pass · MHARD-12/13 **BLOCKED** unchanged
