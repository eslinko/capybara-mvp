'use strict';

/**
 * SOA-08 — capy.sweep contract key (U1 from toolRegistry Soft).
 */

const CAPY_SWEEP_CONTRACT = 'capy.sweep';
const MONEY_SWEEP_SERVICE_ID = 'moneySweep';

/**
 * @param {string} contractKey
 */
function isSweepContract(contractKey) {
  return String(contractKey || '').trim() === CAPY_SWEEP_CONTRACT;
}

/**
 * @param {import('./SoaMappingStore').SoaMappingStore} mappingStore
 */
function registerSweepMapping(mappingStore) {
  mappingStore.register(CAPY_SWEEP_CONTRACT, {
    serviceId: MONEY_SWEEP_SERVICE_ID,
  });
}

/**
 * @param {import('./SoaMappingStore').SoaMappingStore} mappingStore
 */
function assertSweepMapping(mappingStore) {
  const hit = mappingStore.resolve(CAPY_SWEEP_CONTRACT);
  if (!hit || hit.serviceId !== MONEY_SWEEP_SERVICE_ID) {
    throw Object.assign(
      new Error('capy.sweep mapping missing — register SOA-08 sweep entry'),
      { code: 'ESOA_SWEEP_MAPPING' },
    );
  }
}

module.exports = {
  CAPY_SWEEP_CONTRACT,
  MONEY_SWEEP_SERVICE_ID,
  isSweepContract,
  registerSweepMapping,
  assertSweepMapping,
};