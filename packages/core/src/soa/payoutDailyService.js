'use strict';


/**
 * @param {DailyPaymentsAction} action
 */
async function dispatchPayoutDaily(action) {
  return action.runCore();
}

/**
 * @param {{
 *   env: NodeJS.ProcessEnv | Record<string, string | undefined>,
 *   router: object,
 *   journalStore?: object | null,
 *   confirmFn?: (question: string) => Promise<string>,
 *   isTty?: boolean,
 * }} deps
 */
async function runPayoutDailyOp(deps) {
  const bag = deps.env || {};
  const DailyPaymentsAction = require('../actions/DailyPaymentsAction');
  const action = new DailyPaymentsAction(deps.router, {
    walletName: String(bag.CAPYBARA_WALLET ?? '').trim(),
    from: bag.CAPYBARA_FROM ?? null,
    to: bag.CAPYBARA_TO ?? null,
    confirmFn: deps.confirmFn,
    isTty: deps.isTty,
    journalStore: deps.journalStore ?? null,
  });
  return dispatchPayoutDaily(action);
}

module.exports = {
  dispatchPayoutDaily,
  runPayoutDailyOp,
};