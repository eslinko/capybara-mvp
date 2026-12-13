'use strict';

/**
 * SOA-07 — money daily/charge/activity contract keys (U1 from toolRegistry Soft).
 */

const PAYOUT_DAILY_CONTRACT = 'payout.daily';
const POOL_CHARGE_CONTRACT = 'pool.charge';
const ACTIVITY_VALIDATE_PAYOUT_CONTRACT = 'activity.validate_payout';

const MONEY_DAILY_SERVICE_ID = 'moneyDaily';
const MONEY_CHARGE_SERVICE_ID = 'moneyCharge';
const MONEY_ACTIVITY_SERVICE_ID = 'moneyActivity';

const MONEY_TOOL_CONTRACTS = Object.freeze([
  PAYOUT_DAILY_CONTRACT,
  POOL_CHARGE_CONTRACT,
  ACTIVITY_VALIDATE_PAYOUT_CONTRACT,
]);

/**
 * @param {string} contractKey
 */
function isMoneyToolContract(contractKey) {
  return MONEY_TOOL_CONTRACTS.includes(String(contractKey || '').trim());
}

/**
 * @param {import('./SoaMappingStore').SoaMappingStore} mappingStore
 */
function registerMoneyToolsMappings(mappingStore) {
  mappingStore.register(PAYOUT_DAILY_CONTRACT, {
    serviceId: MONEY_DAILY_SERVICE_ID,
  });
  mappingStore.register(POOL_CHARGE_CONTRACT, {
    serviceId: MONEY_CHARGE_SERVICE_ID,
  });
  mappingStore.register(ACTIVITY_VALIDATE_PAYOUT_CONTRACT, {
    serviceId: MONEY_ACTIVITY_SERVICE_ID,
  });
}

/**
 * @param {import('./SoaMappingStore').SoaMappingStore} mappingStore
 * @param {string} contractKey
 */
function assertMoneyToolMapping(mappingStore, contractKey) {
  const hit = mappingStore.resolve(contractKey);
  const expected =
    contractKey === PAYOUT_DAILY_CONTRACT
      ? MONEY_DAILY_SERVICE_ID
      : contractKey === POOL_CHARGE_CONTRACT
        ? MONEY_CHARGE_SERVICE_ID
        : MONEY_ACTIVITY_SERVICE_ID;
  if (!hit || hit.serviceId !== expected) {
    throw Object.assign(
      new Error(
        `${contractKey} mapping missing — register SOA-07 money tool entry`,
      ),
      { code: 'ESOA_MONEY_MAPPING' },
    );
  }
}

module.exports = {
  PAYOUT_DAILY_CONTRACT,
  POOL_CHARGE_CONTRACT,
  ACTIVITY_VALIDATE_PAYOUT_CONTRACT,
  MONEY_DAILY_SERVICE_ID,
  MONEY_CHARGE_SERVICE_ID,
  MONEY_ACTIVITY_SERVICE_ID,
  MONEY_TOOL_CONTRACTS,
  isMoneyToolContract,
  registerMoneyToolsMappings,
  assertMoneyToolMapping,
};