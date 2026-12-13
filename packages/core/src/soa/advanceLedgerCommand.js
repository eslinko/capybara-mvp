'use strict';

/**
 * SOA-11 — structured advance family command (U2 from as-is env keys · Soft≠Live).
 */

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} env
 * @returns {{
 *   child: string,
 *   op: string,
 *   advanceId: string,
 *   reason: string,
 *   amount: string,
 *   overrideReason: string,
 *   system: string,
 *   subject: string,
 * }}
 */
function advanceLedgerCommandFromEnv(env = {}) {
  const bag = env || {};
  return {
    child: String(bag.CAPYBARA_WALLET ?? '').trim().toLowerCase(),
    op: String(bag.CAPYBARA_ADVANCE_OP ?? '').trim(),
    advanceId: String(bag.CAPYBARA_ADVANCE_ID ?? '').trim(),
    reason: String(bag.CAPYBARA_ADVANCE_REASON ?? '').trim(),
    amount: String(bag.CAPYBARA_ADVANCE_AMOUNT ?? '').trim(),
    overrideReason: String(bag.CAPYBARA_ADVANCE_OVERRIDE_REASON ?? '').trim(),
    system: String(bag.CAPYBARA_SYSTEM ?? '').trim(),
    subject: String(bag.CAPYBARA_SUBJECT ?? '').trim(),
  };
}

/**
 * @param {ReturnType<typeof advanceLedgerCommandFromEnv>} command
 * @returns {Record<string, string | undefined>}
 */
function advanceLedgerCommandToEnvShim(command) {
  const c = command || {};
  return {
    CAPYBARA_WALLET: c.child || undefined,
    CAPYBARA_ADVANCE_OP: c.op || undefined,
    CAPYBARA_ADVANCE_ID: c.advanceId || undefined,
    CAPYBARA_ADVANCE_REASON: c.reason || undefined,
    CAPYBARA_ADVANCE_AMOUNT: c.amount || undefined,
    CAPYBARA_ADVANCE_OVERRIDE_REASON: c.overrideReason || undefined,
    CAPYBARA_SYSTEM: c.system || undefined,
    CAPYBARA_SUBJECT: c.subject || undefined,
  };
}

module.exports = {
  advanceLedgerCommandFromEnv,
  advanceLedgerCommandToEnvShim,
};