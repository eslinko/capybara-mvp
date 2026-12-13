'use strict';


/**
 * @param {ActivityPayoutAction} action
 */
async function dispatchActivityValidatePayout(action) {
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
async function runActivityValidatePayoutOp(deps) {
  const ActivityPayoutAction = require('../actions/ActivityPayoutAction');
  const bag = deps.env || {};
  const parsed = ActivityPayoutAction.parseActivityPayoutEnv(bag);
  const action = new ActivityPayoutAction(deps.router, {
    ...parsed,
    confirmFn: deps.confirmFn,
    isTty: deps.isTty,
    journalStore: deps.journalStore ?? null,
    advanceId: bag.CAPYBARA_ADVANCE_ID,
  });
  return dispatchActivityValidatePayout(action);
}

module.exports = {
  dispatchActivityValidatePayout,
  runActivityValidatePayoutOp,
};