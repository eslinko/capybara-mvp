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
  const actionOptions = deps.actionOptions && typeof deps.actionOptions === 'object'
    ? deps.actionOptions
    : {};
  /** @type {Record<string, unknown>} */
  const ctorOptions = {
    ...parsed,
    ...actionOptions,
    actor:
      actionOptions.actor !== undefined
        ? actionOptions.actor
        : deps.actor !== undefined
          ? deps.actor
          : null,
    confirmFn: deps.confirmFn,
    isTty: deps.isTty,
    advanceId: bag.CAPYBARA_ADVANCE_ID ?? actionOptions.advanceId,
  };
  if (deps.journalStore !== undefined && deps.journalStore !== null) {
    ctorOptions.journalStore = deps.journalStore;
  }
  const action = new ActivityPayoutAction(deps.router, ctorOptions);
  return dispatchActivityValidatePayout(action);
}

module.exports = {
  dispatchActivityValidatePayout,
  runActivityValidatePayoutOp,
};