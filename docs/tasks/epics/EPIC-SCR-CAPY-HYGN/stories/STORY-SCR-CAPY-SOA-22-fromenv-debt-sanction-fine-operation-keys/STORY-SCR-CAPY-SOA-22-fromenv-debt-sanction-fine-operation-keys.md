# STORY-SCR-CAPY-SOA-22 — FromEnv maps USER-MANUAL CAPYBARA_DEBT_* sanction/fine/operation keys

## Meta
- **Key:** `STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys`
- **source:** `backlog-stories/capybara-parent-soa-domain-hygiene/STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-parent-soa-domain-hygiene/STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md` · [`../../../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md`](../../../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md)
- **Epic:** `EPIC-SCR-CAPY-HYGN` (pipeline REUSE)
- **Status:** 🟢 Product Done Soft≠Live (unit) · P3 `2026-12-21T13:03:57Z` · **9** mocha · [run-summary](../../../../run-reports/run-summary-20261221-1303-capy-soa-22-p3.md) · gate PASS (unit) · ≠ REQ-21 Accept · ≠ Live Pass · ≠ lifecycle DONE
- **Parent REQ:** [`../../../../../requirements/21-parent-soa-domain-hygiene.md`](../../../../../requirements/21-parent-soa-domain-hygiene.md) H1 residual Soft≠Live · related [`../../../../../requirements/01-child-debt-accounting.md`](../../../../../requirements/01-child-debt-accounting.md) · [`../../../../../requirements/13-mcp-family-tools-and-skill.md`](../../../../../requirements/13-mcp-family-tools-and-skill.md)
- **Architecture:** [`../../../../../architecture/21-parent-soa-domain-hygiene/02-command-and-ledger-sot-h1-h3.md`](../../../../../architecture/21-parent-soa-domain-hygiene/02-command-and-ledger-sot-h1-h3.md) H1 FromEnv / thin Action
- **Siblings:** SOA-17 command-first · DEBT-10 fine id · MHARD-16 matrix evidence
- **Depends:** SOA-17 Product Done Soft≠Live
- **Blocks:** MHARD-16 local mock E36/E37/E40
- **Execution skill:** `javascript-pro`
- **Package:** `pkg-000218-20261221-capy-soa-22-fromenv-debt-sanction-fine-operation-keys`
- **Materialized:** `2026-12-21T12:53:00Z` (backlog)
- **Scaffolded:** `2026-12-21T12:59:43Z`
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
Refresh `2026-12-21T13:10:09Z` · post-P3 + P6 gap doc sync.
- MCP DEBT_ keys: [`../../../../../../host/mcp/toolRegistry.js`](../../../../../../host/mcp/toolRegistry.js) L345–350
- FromEnv DEBT_* + fallback + `operationId`: [`../../../../../../packages/core/src/soa/debtLedgerCommand.js`](../../../../../../packages/core/src/soa/debtLedgerCommand.js) L54–58 · L83
- Command-only `_transportEnv = null` · `reconcile` command-first L956–958: [`debtLedgerOrchestratorService.js`](../../../../../../packages/core/src/soa/debtLedgerOrchestratorService.js)
- Unit SOA-22 **9/9**: [`soa22-fromenv-debt-keys-soft.test.js`](../../../../../../tests/unit/soa22-fromenv-debt-keys-soft.test.js)
- MHARD-11 spot P6: **6** pass · **1** pending · **1** fail (t01 Chai harness; unrelated to SOA-22 DEBT_ mapping)
- E36/E37/E40 matrix → MHARD-16 after DEBT-10 (out of scope)

## Target / AC
- IsolatedEnv с `CAPYBARA_DEBT_SANCTION_TYPE=gadget` и dates даёт непустой `command.sanctionType`
- IsolatedEnv с `CAPYBARA_DEBT_FINE_ID` / `CAPYBARA_DEBT_SANCTION_ID` / `CAPYBARA_DEBT_OPERATION_ID` заполняет command
- `reconcile` с harvested `operationId` не падает `CAPYBARA_DEBT_OPERATION_ID is required` только из‑за null `_transportEnv`
- `_transportEnv` на command-only пути остаётся null
- Unit/caller, которые передают `CAPYBARA_SANCTION_TYPE`, не ломаются

## Code / path Facts
- [`../../../../../../packages/core/src/soa/debtLedgerCommand.js`](../../../../../../packages/core/src/soa/debtLedgerCommand.js)
- [`../../../../../../packages/core/src/soa/debtLedgerOrchestratorService.js`](../../../../../../packages/core/src/soa/debtLedgerOrchestratorService.js)
- [`../../../../../../packages/core/src/soa/executeDebtAdvanceMutateFromEnv.js`](../../../../../../packages/core/src/soa/executeDebtAdvanceMutateFromEnv.js)
- [`../../../../../../host/mcp/toolRegistry.js`](../../../../../../host/mcp/toolRegistry.js) (ключи уже DEBT_)

## Technical solution
Solution-written UTC: `2026-12-21T12:55:25Z` · executed P3 · Soft≠Live · wire **Present** (unit).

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

## Technical subtasks (pipeline)

| Task | Backlog / plan | AC trace |
|------|----------------|----------|
| t01 | FromEnv DEBT_* + fallback · typedef `operationId` | Target AC 1–2 · 5 |
| t02 | Shim · `reconcile()` command.operationId | Target AC 3–4 |
| t03 | Unit FromEnv isolated env | Target AC 1–2 |
| t04 | command-only mutate · MHARD-11 regression | Target AC 4–5 |
| t05 | Story acceptance verification | all Target / AC |

## Validation Gate / Dependencies
- Unit FromEnv + command-only mutate Soft≠Live
- Local mock E36/E37/E40 — после этой стори и DEBT-10, evidence в MHARD-16
- Depends: SOA-17 Product Done Soft≠Live
- P3 unit PASS · P4 PASS · P6 gap doc closed `2026-12-21T13:10:09Z` · OPEN P4 doc gaps **0** · matrix E36/E37/E40 → MHARD-16 after DEBT-10