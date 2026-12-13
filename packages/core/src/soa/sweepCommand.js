'use strict';

/**
 * SOA-13 — structured sweep command (U2 · Soft≠Live).
 */

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} env
 */
function sweepCommandFromEnv(env = {}) {
  const bag = env || {};
  const amount = bag.CAPYBARA_AMOUNT;
  return {
    wallet: String(bag.CAPYBARA_WALLET ?? '').trim().toLowerCase(),
    amountHuman:
      amount === undefined || amount === null ? null : String(amount).trim() || null,
  };
}

/**
 * @param {ReturnType<typeof sweepCommandFromEnv>} command
 */
function sweepCommandToEnvShim(command) {
  const c = command || {};
  return {
    CAPYBARA_WALLET: c.wallet || undefined,
    CAPYBARA_AMOUNT: c.amountHuman ?? undefined,
  };
}

module.exports = {
  sweepCommandFromEnv,
  sweepCommandToEnvShim,
};