'use strict';

/**
 * SOA-11 — advance ledger mutate facade → family orchestrator (≠ AdvanceLedgerAction wrap).
 */

const { advanceLedgerCommandFromEnv } = require('./advanceLedgerCommand');
const {
  dispatchAdvanceOrchestratorMutateMethod,
  runAdvanceLedgerMutateFromCommand,
  AdvanceLedgerOrchestrator,
} = require('./advanceLedgerOrchestratorService');

/**
 * @param {AdvanceLedgerOrchestrator} orchestrator
 * @param {string} op
 */
async function dispatchAdvanceMutateMethod(orchestrator, op) {
  return dispatchAdvanceOrchestratorMutateMethod(orchestrator, op);
}

/**
 * @param {{
 *   env?: NodeJS.ProcessEnv | Record<string, string | undefined>,
 *   command?: ReturnType<typeof advanceLedgerCommandFromEnv>,
 *   router: object,
 *   journalStore?: object | null,
 *   advanceRoot?: string,
 *   limitsPath?: string,
 *   decimals?: number | null,
 *   advanceOp: string,
 *   confirmFn?: (question: string) => Promise<string>,
 *   isTty?: boolean,
 *   transferFn?: Function,
 *   balanceFn?: Function,
 *   readReceiptFn?: Function,
 * }} deps
 */
async function runAdvanceLedgerMutateOp(deps) {
  const command =
    deps.command ??
    (deps.env ? advanceLedgerCommandFromEnv(deps.env) : undefined);
  if (!command) {
    throw Object.assign(new Error('advance mutate requires command or env bag'), {
      code: 'ESOA_ADVANCE_COMMAND',
    });
  }
  return runAdvanceLedgerMutateFromCommand({
    ...deps,
    command,
    advanceOp: deps.advanceOp,
  });
}

module.exports = {
  runAdvanceLedgerMutateOp,
  dispatchAdvanceMutateMethod,
};