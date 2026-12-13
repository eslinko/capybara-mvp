'use strict';

/**
 * @param {import('../actions/SweepToParentAction')} action
 */
async function dispatchSweep(action) {
  return action.runCore();
}

/**
 * @param {{
 *   env: NodeJS.ProcessEnv | Record<string, string | undefined>,
 *   router: object,
 *   journalStore?: object | null,
 * }} deps
 */
async function runSweepOp(deps) {
  const bag = deps.env || {};
  const SweepToParentAction = require('../actions/SweepToParentAction');
  const action = new SweepToParentAction(deps.router, {
    walletName: String(bag.CAPYBARA_WALLET ?? '').trim(),
    amountHuman: bag.CAPYBARA_AMOUNT ?? null,
    journalStore: deps.journalStore ?? null,
  });
  return dispatchSweep(action);
}

module.exports = {
  dispatchSweep,
  runSweepOp,
};