'use strict';


/**
 * @param {ChargeToPoolAction} action
 */
async function dispatchPoolCharge(action) {
  return action.runCore();
}

/**
 * @param {{
 *   env: NodeJS.ProcessEnv | Record<string, string | undefined>,
 *   router: object,
 *   confirmFn?: (question: string) => Promise<string>,
 *   isTty?: boolean,
 * }} deps
 */
async function runPoolChargeOp(deps) {
  const bag = deps.env || {};
  const amountHuman = String(bag.CAPYBARA_AMOUNT ?? '').trim();
  if (!amountHuman) {
    throw new Error('🚫 CAPYBARA_AMOUNT не задан — укажите сумму списания');
  }
  const ChargeToPoolAction = require('../actions/ChargeToPoolAction');
  const action = new ChargeToPoolAction(deps.router, {
    walletName: String(bag.CAPYBARA_WALLET ?? '').trim(),
    amountHuman,
    splitRaw: bag.CAPYBARA_SPLIT ?? null,
    confirmFn: deps.confirmFn,
    isTty: deps.isTty,
  });
  return dispatchPoolCharge(action);
}

module.exports = {
  dispatchPoolCharge,
  runPoolChargeOp,
};