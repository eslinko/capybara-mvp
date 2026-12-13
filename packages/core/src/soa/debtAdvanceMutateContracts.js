'use strict';

/**
 * SOA-06 — debt/advance mutate contract keys (U1 from toolRegistry Soft).
 * Soft≠Live · ≠ invent tool names.
 */

const DEBT_CREATE_CONTRACT = 'debt.create';
const DEBT_REPAY_CONTRACT = 'debt.repay';
const DEBT_FORGIVE_CONTRACT = 'debt.forgive';
const DEBT_FINE_CONTRACT = 'debt.fine';
const DEBT_CANCEL_FINE_CONTRACT = 'debt.cancel_fine';
const DEBT_SANCTION_ADD_CONTRACT = 'debt.sanction_add';
const DEBT_SANCTION_CANCEL_CONTRACT = 'debt.sanction_cancel';
const DEBT_SET_DUE_CONTRACT = 'debt.set_due';
const DEBT_RECONCILE_CONTRACT = 'debt.reconcile';
const DEBT_RESOLVE_CLOSURE_CONTRACT = 'debt.resolve_closure';

const ADVANCE_ISSUE_CONTRACT = 'advance.issue';
const ADVANCE_FORGIVE_CONTRACT = 'advance.forgive';
const ADVANCE_SETTLE_CONTRACT = 'advance.settle';

const DEBT_LEDGER_MUTATE_SERVICE_ID = 'debtLedgerMutate';
const ADVANCE_LEDGER_MUTATE_SERVICE_ID = 'advanceLedgerMutate';

/** @type {Readonly<Record<string, string>>} */
const DEBT_CONTRACT_TO_OP = Object.freeze({
  [DEBT_CREATE_CONTRACT]: 'create',
  [DEBT_REPAY_CONTRACT]: 'repay',
  [DEBT_FORGIVE_CONTRACT]: 'forgive',
  [DEBT_FINE_CONTRACT]: 'fine',
  [DEBT_CANCEL_FINE_CONTRACT]: 'cancel-fine',
  [DEBT_SANCTION_ADD_CONTRACT]: 'sanction-add',
  [DEBT_SANCTION_CANCEL_CONTRACT]: 'sanction-cancel',
  [DEBT_SET_DUE_CONTRACT]: 'set-due',
  [DEBT_RECONCILE_CONTRACT]: 'reconcile',
  [DEBT_RESOLVE_CLOSURE_CONTRACT]: 'resolve-closure',
});

/** @type {Readonly<Record<string, string>>} */
const ADVANCE_CONTRACT_TO_OP = Object.freeze({
  [ADVANCE_ISSUE_CONTRACT]: 'issue',
  [ADVANCE_FORGIVE_CONTRACT]: 'forgive',
  [ADVANCE_SETTLE_CONTRACT]: 'settle',
});

/** @type {Readonly<Record<string, string>>} */
const DEBT_OP_TO_CONTRACT = Object.freeze(
  Object.fromEntries(
    Object.entries(DEBT_CONTRACT_TO_OP).map(([contract, op]) => [op, contract]),
  ),
);

/** @type {Readonly<Record<string, string>>} */
const ADVANCE_OP_TO_CONTRACT = Object.freeze(
  Object.fromEntries(
    Object.entries(ADVANCE_CONTRACT_TO_OP).map(([contract, op]) => [
      op,
      contract,
    ]),
  ),
);

const DEBT_MUTATE_CONTRACTS = Object.freeze(Object.keys(DEBT_CONTRACT_TO_OP));
const ADVANCE_MUTATE_CONTRACTS = Object.freeze(
  Object.keys(ADVANCE_CONTRACT_TO_OP),
);

/**
 * @param {import('./SoaMappingStore').SoaMappingStore} mappingStore
 */
function registerDebtAdvanceMutateMappings(mappingStore) {
  for (const key of DEBT_MUTATE_CONTRACTS) {
    mappingStore.register(key, {
      serviceId: DEBT_LEDGER_MUTATE_SERVICE_ID,
    });
  }
  for (const key of ADVANCE_MUTATE_CONTRACTS) {
    mappingStore.register(key, {
      serviceId: ADVANCE_LEDGER_MUTATE_SERVICE_ID,
    });
  }
}

/**
 * @param {import('./SoaMappingStore').SoaMappingStore} mappingStore
 * @param {string} contractKey
 */
function assertDebtAdvanceMutateMapping(mappingStore, contractKey) {
  const hit = mappingStore.resolve(contractKey);
  const debtFamily = DEBT_MUTATE_CONTRACTS.includes(contractKey);
  const advanceFamily = ADVANCE_MUTATE_CONTRACTS.includes(contractKey);
  const expectedService = debtFamily
    ? DEBT_LEDGER_MUTATE_SERVICE_ID
    : ADVANCE_LEDGER_MUTATE_SERVICE_ID;
  if (!hit || hit.serviceId !== expectedService) {
    throw Object.assign(
      new Error(
        `${contractKey} mapping missing — register SOA-06 debt/advance mutate entry`,
      ),
      { code: 'ESOA_MUTATE_MAPPING' },
    );
  }
}

/**
 * @param {string} toolId
 * @returns {boolean}
 */
function isDebtAdvanceMutateContract(toolId) {
  const key = String(toolId || '').trim();
  return (
    DEBT_MUTATE_CONTRACTS.includes(key) ||
    ADVANCE_MUTATE_CONTRACTS.includes(key)
  );
}

module.exports = {
  DEBT_CREATE_CONTRACT,
  DEBT_REPAY_CONTRACT,
  DEBT_FORGIVE_CONTRACT,
  DEBT_FINE_CONTRACT,
  DEBT_CANCEL_FINE_CONTRACT,
  DEBT_SANCTION_ADD_CONTRACT,
  DEBT_SANCTION_CANCEL_CONTRACT,
  DEBT_SET_DUE_CONTRACT,
  DEBT_RECONCILE_CONTRACT,
  DEBT_RESOLVE_CLOSURE_CONTRACT,
  ADVANCE_ISSUE_CONTRACT,
  ADVANCE_FORGIVE_CONTRACT,
  ADVANCE_SETTLE_CONTRACT,
  DEBT_LEDGER_MUTATE_SERVICE_ID,
  ADVANCE_LEDGER_MUTATE_SERVICE_ID,
  DEBT_CONTRACT_TO_OP,
  ADVANCE_CONTRACT_TO_OP,
  DEBT_OP_TO_CONTRACT,
  ADVANCE_OP_TO_CONTRACT,
  DEBT_MUTATE_CONTRACTS,
  ADVANCE_MUTATE_CONTRACTS,
  registerDebtAdvanceMutateMappings,
  assertDebtAdvanceMutateMapping,
  isDebtAdvanceMutateContract,
};