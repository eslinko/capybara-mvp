'use strict';

/**
 * SOA-10 — structured debt family command (U2 from as-is env keys · Soft≠Live).
 * Mapping layer (FromEnv / thin Action) builds this; orchestrator must not read process.env.
 */

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} env
 * @returns {{
 *   child: string,
 *   op: string,
 *   debtId: string,
 *   debtAmount: string,
 *   debtPercent: string,
 *   debtAll: string,
 *   debtReason: string,
 *   due: string,
 *   debtDecisions: string,
 *   sanctionType: string,
 *   sanctionDates: string,
 *   fineId: string,
 *   sanctionId: string,
 *   comment: string,
 * }}
 */
function debtLedgerCommandFromEnv(env = {}) {
  const bag = env || {};
  return {
    child: String(bag.CAPYBARA_WALLET ?? '').trim().toLowerCase(),
    op: String(bag.CAPYBARA_DEBT_OP ?? '').trim(),
    debtId: String(bag.CAPYBARA_DEBT_ID ?? '').trim(),
    debtAmount: String(bag.CAPYBARA_DEBT_AMOUNT ?? '').trim(),
    debtPercent: String(bag.CAPYBARA_DEBT_PERCENT ?? '').trim(),
    debtAll: String(bag.CAPYBARA_DEBT_ALL ?? '').trim(),
    debtReason: String(bag.CAPYBARA_DEBT_REASON ?? '').trim(),
    due: String(bag.CAPYBARA_DUE ?? '').trim(),
    debtDecisions: String(bag.CAPYBARA_DEBT_DECISIONS ?? '').trim(),
    sanctionType: String(bag.CAPYBARA_SANCTION_TYPE ?? '').trim(),
    sanctionDates: String(bag.CAPYBARA_SANCTION_DATES ?? '').trim(),
    fineId: String(bag.CAPYBARA_FINE_ID ?? '').trim(),
    sanctionId: String(bag.CAPYBARA_SANCTION_ID ?? '').trim(),
    comment: String(bag.CAPYBARA_DEBT_COMMENT ?? bag.CAPYBARA_COMMENT ?? '').trim(),
  };
}

/**
 * @param {ReturnType<typeof debtLedgerCommandFromEnv>} command
 * @returns {Record<string, string | undefined>}
 */
function debtLedgerCommandToEnvShim(command) {
  const c = command || {};
  return {
    CAPYBARA_WALLET: c.child || undefined,
    CAPYBARA_DEBT_OP: c.op || undefined,
    CAPYBARA_DEBT_ID: c.debtId || undefined,
    CAPYBARA_DEBT_AMOUNT: c.debtAmount || undefined,
    CAPYBARA_DEBT_PERCENT: c.debtPercent || undefined,
    CAPYBARA_DEBT_ALL: c.debtAll || undefined,
    CAPYBARA_DEBT_REASON: c.debtReason || undefined,
    CAPYBARA_DUE: c.due || undefined,
    CAPYBARA_DEBT_DECISIONS: c.debtDecisions || undefined,
    CAPYBARA_SANCTION_TYPE: c.sanctionType || undefined,
    CAPYBARA_SANCTION_DATES: c.sanctionDates || undefined,
    CAPYBARA_FINE_ID: c.fineId || undefined,
    CAPYBARA_SANCTION_ID: c.sanctionId || undefined,
    CAPYBARA_DEBT_COMMENT: c.comment || undefined,
    CAPYBARA_COMMENT: c.comment || undefined,
  };
}

module.exports = {
  debtLedgerCommandFromEnv,
  debtLedgerCommandToEnvShim,
};