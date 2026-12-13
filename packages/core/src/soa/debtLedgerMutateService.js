'use strict';

/**
 * SOA-10 — debt ledger mutate facade → family orchestrator (≠ DebtLedgerAction wrap).
 */

const { debtLedgerCommandFromEnv } = require('./debtLedgerCommand');
const {
  dispatchDebtOrchestratorMutateMethod,
  runDebtLedgerMutateFromCommand,
  DebtLedgerOrchestrator,
} = require('./debtLedgerOrchestratorService');

/**
 * @param {DebtLedgerOrchestrator} orchestrator
 * @param {string} op
 */
async function dispatchDebtMutateMethod(orchestrator, op) {
  return dispatchDebtOrchestratorMutateMethod(orchestrator, op);
}

/**
 * @param {{
 *   env?: NodeJS.ProcessEnv | Record<string, string | undefined>,
 *   command?: ReturnType<typeof debtLedgerCommandFromEnv>,
 *   router: object,
 *   journalStore?: object | null,
 *   debtRoot?: string,
 *   limitsPath?: string,
 *   decimals?: number | null,
 *   now?: Date,
 *   debtOp: string,
 *   confirmFn?: (question: string) => Promise<string>,
 *   isTty?: boolean,
 *   balanceFn?: Function,
 *   transferFn?: Function,
 *   receiptFn?: Function,
 *   afterPending?: Function,
 * }} deps
 */
async function runDebtLedgerMutateOp(deps) {
  const command =
    deps.command ??
    (deps.env ? debtLedgerCommandFromEnv(deps.env) : undefined);
  if (!command) {
    throw Object.assign(new Error('debt mutate requires command or env bag'), {
      code: 'ESOA_DEBT_COMMAND',
    });
  }
  return runDebtLedgerMutateFromCommand({
    ...deps,
    command,
    debtOp: deps.debtOp,
  });
}

module.exports = {
  runDebtLedgerMutateOp,
  dispatchDebtMutateMethod,
};