'use strict';

const { dispatchDebtOrchestratorMutateMethod } = require('./debtLedgerOrchestratorMutateDispatch');
const {
  runDebtSummaryRead,
  runDebtShowRead,
} = require('./debtLedgerReadService');

/**
 * SOA-21 (H5) — debt `run*FromCommand` legs (U-mod internal).
 */

/**
 * @param {{
 *   command: object,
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
async function runDebtLedgerMutateFromCommand(deps) {
  // Lazy require breaks debt service ↔ fromCommand cycle after class export.
  const { DebtLedgerOrchestrator } = require('./debtLedgerOrchestratorService');
  const op = String(deps.debtOp ?? '').trim();
  const orchestrator = new DebtLedgerOrchestrator(deps.router, {
    command: deps.command,
    debtRoot: deps.debtRoot,
    limitsPath: deps.limitsPath,
    confirmFn: deps.confirmFn,
    isTty: deps.isTty,
    now: deps.now,
    journalStore: deps.journalStore ?? null,
    decimals: deps.decimals ?? null,
    balanceFn: deps.balanceFn,
    transferFn: deps.transferFn,
    receiptFn: deps.receiptFn,
    afterPending: deps.afterPending,
  });
  await orchestrator.prepareJournal(orchestrator.childName());
  return dispatchDebtOrchestratorMutateMethod(orchestrator, op);
}

/**
 * Fold read+write public orchestrator API (AC-D02).
 */
async function runDebtLedgerOpFromCommand(deps) {
  const op = String(deps.command?.op ?? '').trim();
  if (op === 'summary') {
    return runDebtSummaryRead(deps);
  }
  if (op === 'show') {
    return runDebtShowRead(deps);
  }
  return runDebtLedgerMutateFromCommand({
    ...deps,
    debtOp: op,
  });
}

module.exports = {
  runDebtLedgerMutateFromCommand,
  runDebtLedgerOpFromCommand,
};