'use strict';

/**
 * SOA-05 — debt/advance read contract keys (U1 from toolRegistry Soft).
 * Soft≠Live · ≠ invent tool names.
 */

const DEBT_SUMMARY_CONTRACT = 'debt.summary';
const DEBT_SHOW_CONTRACT = 'debt.show';
const ADVANCE_SUMMARY_CONTRACT = 'advance.summary';
const ADVANCE_SHOW_CONTRACT = 'advance.show';

const DEBT_LEDGER_READ_SERVICE_ID = 'debtLedgerRead';
const ADVANCE_LEDGER_READ_SERVICE_ID = 'advanceLedgerRead';

const DEBT_READ_OPS = Object.freeze(['summary', 'show']);
const ADVANCE_READ_OPS = Object.freeze(['summary', 'show']);

/**
 * @param {import('./SoaMappingStore').SoaMappingStore} mappingStore
 */
function registerDebtAdvanceReadMappings(mappingStore) {
  mappingStore.register(DEBT_SUMMARY_CONTRACT, {
    serviceId: DEBT_LEDGER_READ_SERVICE_ID,
  });
  mappingStore.register(DEBT_SHOW_CONTRACT, {
    serviceId: DEBT_LEDGER_READ_SERVICE_ID,
  });
  mappingStore.register(ADVANCE_SUMMARY_CONTRACT, {
    serviceId: ADVANCE_LEDGER_READ_SERVICE_ID,
  });
  mappingStore.register(ADVANCE_SHOW_CONTRACT, {
    serviceId: ADVANCE_LEDGER_READ_SERVICE_ID,
  });
}

/**
 * @param {import('./SoaMappingStore').SoaMappingStore} mappingStore
 * @param {string} contractKey
 */
function assertDebtAdvanceReadMapping(mappingStore, contractKey) {
  const hit = mappingStore.resolve(contractKey);
  const debtFamily =
    contractKey === DEBT_SUMMARY_CONTRACT || contractKey === DEBT_SHOW_CONTRACT;
  const advanceFamily =
    contractKey === ADVANCE_SUMMARY_CONTRACT ||
    contractKey === ADVANCE_SHOW_CONTRACT;
  const expectedService = debtFamily
    ? DEBT_LEDGER_READ_SERVICE_ID
    : ADVANCE_LEDGER_READ_SERVICE_ID;
  if (!hit || hit.serviceId !== expectedService) {
    throw Object.assign(
      new Error(
        `${contractKey} mapping missing — register SOA-05 debt/advance read entry`,
      ),
      { code: 'ESOA_READ_MAPPING' },
    );
  }
}

/**
 * @param {string} toolId
 * @returns {boolean}
 */
function isDebtAdvanceReadContract(toolId) {
  const key = String(toolId || '').trim();
  return (
    key === DEBT_SUMMARY_CONTRACT ||
    key === DEBT_SHOW_CONTRACT ||
    key === ADVANCE_SUMMARY_CONTRACT ||
    key === ADVANCE_SHOW_CONTRACT
  );
}

module.exports = {
  DEBT_SUMMARY_CONTRACT,
  DEBT_SHOW_CONTRACT,
  ADVANCE_SUMMARY_CONTRACT,
  ADVANCE_SHOW_CONTRACT,
  DEBT_LEDGER_READ_SERVICE_ID,
  ADVANCE_LEDGER_READ_SERVICE_ID,
  DEBT_READ_OPS,
  ADVANCE_READ_OPS,
  registerDebtAdvanceReadMappings,
  assertDebtAdvanceReadMapping,
  isDebtAdvanceReadContract,
};