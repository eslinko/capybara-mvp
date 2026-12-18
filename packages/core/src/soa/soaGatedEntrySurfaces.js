'use strict';

/**
 * SOA-20 (H6) — gated entry surface honesty (DP-7).
 *
 * Soft-allowed paths to parent-money `run*FromCommand` orchestrator legs:
 * - **MCP facade:** `host/mcp/*` → family facade `*Service.js` / mapping (no direct orch import on host)
 * - **CLI thin:** `*Action.js` → `run*FromCommand`
 * - **CLI FromEnv:** `executeMoneyToolsFromEnv.js` / `executeSweepFromEnv.js` → `*Op` facades;
 *   `executeDebtAdvanceReadFromEnv.js` → read `OpFromCommand` where documented
 * - **SOA-21 internal legs:** `*OrchestratorFromCommand.js` — same-family command wiring, not new entry
 *
 * Ungated-invoke Soft scan: **`packages/core/src` only** (product). `tests/**` may import
 * `run*FromCommand` for behavioral smoke — excluded from allowlist (F-COV-01 · not a new entry surface).
 *
 * Soft≠Live · consume arch-21 `03-confirm-gated-entry-h2-h6.md` H6 · ≠ REQ-21 Accept / Live Pass.
 */

/** @type {true} Contract marker for Soft verify (AC-H06 baseline). */
const SOA_H6_GATED_ENTRY_SURFACE_CONTRACT = true;

/** @type {true} DualAuth / RoleGate stay on MCP facade, not domain orch (AC-H08). */
const SOA_H6_DUALAUTH_FACADE_ONLY = true;

/** @readonly Canonical `run*FromCommand` entrypoints (orchestrator exports). */
const PARENT_MONEY_RUN_FROM_COMMAND_EXPORTS = Object.freeze([
  'runPayoutDailyFromCommand',
  'runActivityPayoutFromCommand',
  'runPoolChargeFromCommand',
  'runSweepFromCommand',
  'runDebtLedgerMutateFromCommand',
  'runDebtLedgerOpFromCommand',
  'runAdvanceLedgerMutateFromCommand',
  'runAdvanceLedgerOpFromCommand',
]);

/**
 * Basenames allowed to **invoke** (not define) `run*FromCommand` — gated surfaces only.
 * Orchestrator modules define exports; internal op→mutate calls stay inside orch files.
 * @readonly {readonly string[]}
 */
const ALLOWED_RUN_FROM_COMMAND_CALLER_BASENAMES = Object.freeze([
  'DailyPaymentsAction.js',
  'ChargeToPoolAction.js',
  'ActivityPayoutAction.js',
  'SweepToParentAction.js',
  'DebtLedgerAction.js',
  'AdvanceLedgerAction.js',
  'payoutDailyService.js',
  'poolChargeService.js',
  'activityValidatePayoutService.js',
  'sweepSoaService.js',
  'debtLedgerMutateService.js',
  'advanceLedgerMutateService.js',
  'executeDebtAdvanceReadFromEnv.js',
  'debtLedgerOrchestratorFromCommand.js',
  'advanceLedgerOrchestratorFromCommand.js',
]);

/**
 * @param {string} basename File basename under `packages/core/src`
 * @returns {boolean}
 */
function isAllowedRunFromCommandCallerBasename(basename) {
  return ALLOWED_RUN_FROM_COMMAND_CALLER_BASENAMES.includes(basename);
}

module.exports = {
  SOA_H6_GATED_ENTRY_SURFACE_CONTRACT,
  SOA_H6_DUALAUTH_FACADE_ONLY,
  PARENT_MONEY_RUN_FROM_COMMAND_EXPORTS,
  ALLOWED_RUN_FROM_COMMAND_CALLER_BASENAMES,
  isAllowedRunFromCommandCallerBasename,
};