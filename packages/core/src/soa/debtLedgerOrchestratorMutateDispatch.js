'use strict';

/** SOA-21 (H5) — debt mutate op dispatch (U-mod internal). */

/**
 * @param {import('./debtLedgerOrchestratorService').DebtLedgerOrchestrator} orchestrator
 * @param {string} op
 */
async function dispatchDebtOrchestratorMutateMethod(orchestrator, op) {
  switch (op) {
    case 'create':
      return orchestrator.create();
    case 'forgive':
      return orchestrator.forgive();
    case 'set-due':
      return orchestrator.setDue();
    case 'fine':
      return orchestrator.fine();
    case 'cancel-fine':
      return orchestrator.cancelFine();
    case 'repay':
      return orchestrator.repay();
    case 'reconcile':
      return orchestrator.reconcile();
    case 'sanction-add':
      return orchestrator.sanctionAdd();
    case 'sanction-cancel':
      return orchestrator.sanctionCancel();
    case 'resolve-closure':
      return orchestrator.resolveClosure();
    default:
      throw Object.assign(new Error(`unsupported debt mutate op: ${op}`), {
        code: 'ESOA_DEBT_MUTATE_OP',
      });
  }
}

module.exports = {
  dispatchDebtOrchestratorMutateMethod,
};