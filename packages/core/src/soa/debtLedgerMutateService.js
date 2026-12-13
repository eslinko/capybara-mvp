'use strict';

/**
 * SOA-06 — debt ledger mutate domain under SOA (excludes summary/show reads).
 * Dispatches to DebtLedgerAction op methods — does not call Action.execute().
 */

const { DebtLedgerAction } = require('../actions/DebtLedgerAction');

/**
 * @param {DebtLedgerAction} action
 * @param {string} op
 */
async function dispatchDebtMutateMethod(action, op) {
  switch (op) {
    case 'create':
      return action.create();
    case 'forgive':
      return action.forgive();
    case 'set-due':
      return action.setDue();
    case 'fine':
      return action.fine();
    case 'repay':
      return action.repay();
    case 'reconcile':
      return action.reconcile();
    case 'sanction-add':
      return action.sanctionAdd();
    case 'sanction-cancel':
      return action.sanctionCancel();
    case 'resolve-closure':
      return action.resolveClosure();
    case 'cancel-fine':
      return action.cancelFine();
    default:
      throw Object.assign(new Error(`unsupported debt mutate op: ${op}`), {
        code: 'ESOA_DEBT_MUTATE_OP',
      });
  }
}

/**
 * @param {{
 *   env: NodeJS.ProcessEnv | Record<string, string | undefined>,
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
  const op = String(deps.debtOp ?? '').trim();
  const action = new DebtLedgerAction(deps.router, {
    env: deps.env,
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
  await action.prepareJournal(action.childName());
  return dispatchDebtMutateMethod(action, op);
}

module.exports = {
  runDebtLedgerMutateOp,
  dispatchDebtMutateMethod,
};