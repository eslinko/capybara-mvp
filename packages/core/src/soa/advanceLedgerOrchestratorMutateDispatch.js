'use strict';

/** SOA-21 (H5) — advance mutate op dispatch (U-mod internal). */

/**
 * @param {import('./advanceLedgerOrchestratorService').AdvanceLedgerOrchestrator} orchestrator
 * @param {string} op
 */
async function dispatchAdvanceOrchestratorMutateMethod(orchestrator, op) {
  switch (op) {
    case 'issue':
      return orchestrator.issue();
    case 'settle':
      return orchestrator.settle();
    case 'forgive':
      return orchestrator.forgive();
    default:
      throw Object.assign(new Error(`unsupported advance mutate op: ${op}`), {
        code: 'ESOA_ADVANCE_MUTATE_OP',
      });
  }
}

module.exports = {
  dispatchAdvanceOrchestratorMutateMethod,
};