'use strict';

/**
 * SOA-06 — advance ledger mutate domain under SOA (excludes summary/show reads).
 */

const { AdvanceLedgerAction } = require('../actions/AdvanceLedgerAction');

/**
 * @param {AdvanceLedgerAction} action
 * @param {string} op
 */
async function dispatchAdvanceMutateMethod(action, op) {
  switch (op) {
    case 'issue':
      return action.issue();
    case 'settle':
      return action.settle();
    case 'forgive':
      return action.forgive();
    default:
      throw Object.assign(new Error(`unsupported advance mutate op: ${op}`), {
        code: 'ESOA_ADVANCE_MUTATE_OP',
      });
  }
}

/**
 * @param {{
 *   env: NodeJS.ProcessEnv | Record<string, string | undefined>,
 *   router: object,
 *   journalStore?: object | null,
 *   advanceRoot?: string,
 *   limitsPath?: string,
 *   decimals?: number | null,
 *   advanceOp: string,
 *   confirmFn?: (question: string) => Promise<string>,
 *   isTty?: boolean,
 * }} deps
 */
async function runAdvanceLedgerMutateOp(deps) {
  const op = String(deps.advanceOp ?? '').trim();
  const action = new AdvanceLedgerAction(deps.router, {
    env: deps.env,
    advanceRoot: deps.advanceRoot,
    limitsPath: deps.limitsPath,
    confirmFn: deps.confirmFn,
    isTty: deps.isTty,
    journalStore: deps.journalStore ?? null,
    decimals: deps.decimals ?? null,
  });
  return dispatchAdvanceMutateMethod(action, op);
}

module.exports = {
  runAdvanceLedgerMutateOp,
  dispatchAdvanceMutateMethod,
};