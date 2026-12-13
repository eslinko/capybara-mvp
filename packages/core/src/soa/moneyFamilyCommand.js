'use strict';

/**
 * SOA-12 — structured money family commands (U2 · Soft≠Live).
 */

const { parseActivityPayoutEnv } = require('./activityPayoutOrchestratorService');

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} env
 */
function payoutDailyCommandFromEnv(env = {}) {
  const bag = env || {};
  return {
    wallet: String(bag.CAPYBARA_WALLET ?? '').trim().toLowerCase(),
    from: bag.CAPYBARA_FROM ?? null,
    to: bag.CAPYBARA_TO ?? null,
  };
}

/**
 * @param {ReturnType<typeof payoutDailyCommandFromEnv>} command
 */
function payoutDailyCommandToEnvShim(command) {
  const c = command || {};
  return {
    CAPYBARA_WALLET: c.wallet || undefined,
    CAPYBARA_FROM: c.from ?? undefined,
    CAPYBARA_TO: c.to ?? undefined,
  };
}

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} env
 */
function poolChargeCommandFromEnv(env = {}) {
  const bag = env || {};
  return {
    wallet: String(bag.CAPYBARA_WALLET ?? '').trim().toLowerCase(),
    amountHuman: String(bag.CAPYBARA_AMOUNT ?? '').trim(),
    splitRaw: bag.CAPYBARA_SPLIT ?? null,
  };
}

/**
 * @param {ReturnType<typeof poolChargeCommandFromEnv>} command
 */
function poolChargeCommandToEnvShim(command) {
  const c = command || {};
  return {
    CAPYBARA_WALLET: c.wallet || undefined,
    CAPYBARA_AMOUNT: c.amountHuman || undefined,
    CAPYBARA_SPLIT: c.splitRaw ?? undefined,
  };
}

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} env
 */
function activityPayoutCommandFromEnv(env = {}) {
  const parsed = parseActivityPayoutEnv(env);
  const bag = env || {};
  return {
    ...parsed,
    advanceId: bag.CAPYBARA_ADVANCE_ID ?? null,
  };
}

/**
 * @param {ReturnType<typeof activityPayoutCommandFromEnv>} command
 */
function activityPayoutCommandToEnvShim(command) {
  const c = command || {};
  /** @type {Record<string, string | undefined>} */
  const shim = {
    CAPYBARA_WALLET: c.walletName ?? undefined,
    CAPYBARA_SYSTEM: c.system ?? undefined,
    CAPYBARA_LEVEL: c.level ?? undefined,
    CAPYBARA_PERIOD: c.period ?? undefined,
    CAPYBARA_SUBJECT: c.subject ?? undefined,
    CAPYBARA_ACTIVITY_TYPE: c.activityType ?? undefined,
    CAPYBARA_SUBTYPE: c.subtype ?? undefined,
    CAPYBARA_TEMPLATE_ID: c.templateId ?? undefined,
    CAPYBARA_METRIC_VALUE:
      c.metricValue !== undefined && c.metricValue !== null
        ? String(c.metricValue)
        : undefined,
    CAPYBARA_AMOUNT: c.amountRaw ?? undefined,
    CAPYBARA_ADVANCE_ID: c.advanceId ?? undefined,
  };
  if (c.skipPayout) {
    shim.CAPYBARA_SKIP_PAYOUT = '1';
  }
  return shim;
}

module.exports = {
  payoutDailyCommandFromEnv,
  payoutDailyCommandToEnvShim,
  poolChargeCommandFromEnv,
  poolChargeCommandToEnvShim,
  activityPayoutCommandFromEnv,
  activityPayoutCommandToEnvShim,
};