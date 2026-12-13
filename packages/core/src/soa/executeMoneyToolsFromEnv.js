'use strict';

const { composeSharedSoaServicesFromEnv } = require('./composeSharedSoaServices');
const {
  payoutDailyCommandFromEnv,
  poolChargeCommandFromEnv,
  activityPayoutCommandFromEnv,
} = require('./moneyFamilyCommand');
const {
  registerMoneyToolsMappings,
  assertMoneyToolMapping,
  isMoneyToolContract,
  PAYOUT_DAILY_CONTRACT,
  POOL_CHARGE_CONTRACT,
  ACTIVITY_VALIDATE_PAYOUT_CONTRACT,
} = require('./moneyToolsContracts');

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} env
 * @param {string} [toolId]
 */
function resolveMoneyToolId(env, toolId) {
  if (toolId && isMoneyToolContract(toolId)) {
    return String(toolId).trim();
  }
  const action = String(env?.CAPYBARA_ACTION ?? '').trim();
  if (action === '2') return PAYOUT_DAILY_CONTRACT;
  if (action === '3') return POOL_CHARGE_CONTRACT;
  if (action === '4') return ACTIVITY_VALIDATE_PAYOUT_CONTRACT;
  throw Object.assign(
    new Error('money tools: toolId or CAPYBARA_ACTION 2/3/4 required'),
    { code: 'ESOA_MONEY_ARGS' },
  );
}

/**
 * @param {{
 *   toolId?: string,
 *   args?: Record<string, unknown>,
 *   baseEnv?: NodeJS.ProcessEnv | Record<string, string | undefined>,
 *   router?: object | null,
 *   journalStore?: object | null,
 *   confirmFn?: (question: string) => Promise<string>,
 *   isTty?: boolean,
 * }} input
 */
async function executeMoneyToolsFromEnv(input) {
  const bag = { ...(input.baseEnv || process.env) };
  const contract = resolveMoneyToolId(bag, input.toolId);

  const svc = composeSharedSoaServicesFromEnv(bag, {
    journalStore: input.journalStore ?? undefined,
  });
  if (!svc.mappingStore.resolve(PAYOUT_DAILY_CONTRACT)) {
    registerMoneyToolsMappings(svc.mappingStore);
  }
  assertMoneyToolMapping(svc.mappingStore, contract);

  let router = input.router || null;
  if (!router) {
    const CapybaraRouter = require('../CapybaraRouter');
    router = new CapybaraRouter();
    await router.initialize();
  }

  const journalStore =
    input.journalStore ?? router.journalStore ?? svc.journalStore ?? null;

  const isolatedEnv = { ...bag };
  const a = input.args && typeof input.args === 'object' ? input.args : {};
  if (typeof a.wallet === 'string' && a.wallet.trim()) {
    isolatedEnv.CAPYBARA_WALLET = a.wallet.trim();
  }
  if (typeof a.from === 'string' && a.from.trim()) {
    isolatedEnv.CAPYBARA_FROM = a.from.trim();
  }
  if (typeof a.to === 'string' && a.to.trim()) {
    isolatedEnv.CAPYBARA_TO = a.to.trim();
  }
  if (a.amount !== undefined && a.amount !== null && String(a.amount).trim()) {
    isolatedEnv.CAPYBARA_AMOUNT = String(a.amount);
  }
  if (typeof a.split === 'string' && a.split.trim()) {
    isolatedEnv.CAPYBARA_SPLIT = a.split.trim();
  }
  if (typeof a.system === 'string' && a.system.trim()) {
    isolatedEnv.CAPYBARA_SYSTEM = a.system.trim();
  }
  if (typeof a.level === 'string' && a.level.trim()) {
    isolatedEnv.CAPYBARA_LEVEL = a.level.trim();
  }
  if (typeof a.period === 'string' && a.period.trim()) {
    isolatedEnv.CAPYBARA_PERIOD = a.period.trim();
  }
  if (typeof a.subject === 'string' && a.subject.trim()) {
    isolatedEnv.CAPYBARA_SUBJECT = a.subject.trim();
  }
  if (typeof a.activityType === 'string' && a.activityType.trim()) {
    isolatedEnv.CAPYBARA_ACTIVITY_TYPE = a.activityType.trim();
  }
  if (typeof a.subtype === 'string' && a.subtype.trim()) {
    isolatedEnv.CAPYBARA_SUBTYPE = a.subtype.trim();
  }
  if (typeof a.templateId === 'string' && a.templateId.trim()) {
    isolatedEnv.CAPYBARA_TEMPLATE_ID = a.templateId.trim();
  }
  if (a.metricValue !== undefined && a.metricValue !== null) {
    isolatedEnv.CAPYBARA_METRIC_VALUE = String(a.metricValue);
  }
  if (typeof a.advanceId === 'string' && a.advanceId.trim()) {
    isolatedEnv.CAPYBARA_ADVANCE_ID = a.advanceId.trim();
  }
  if (a.skipPayout === true || a.skipPayout === 1 || a.skipPayout === '1') {
    isolatedEnv.CAPYBARA_SKIP_PAYOUT = '1';
  }

  const runDeps = {
    env: isolatedEnv,
    router,
    journalStore,
    confirmFn: input.confirmFn,
    isTty: input.isTty,
  };

  /** @type {Record<string, unknown>} */
  let ledger;
  if (contract === PAYOUT_DAILY_CONTRACT) {
    ledger = await require('./payoutDailyService').runPayoutDailyOp({
      ...runDeps,
      command: payoutDailyCommandFromEnv(isolatedEnv),
    });
  } else if (contract === POOL_CHARGE_CONTRACT) {
    ledger = await require('./poolChargeService').runPoolChargeOp({
      ...runDeps,
      command: poolChargeCommandFromEnv(isolatedEnv),
    });
  } else {
    ledger = await require('./activityValidatePayoutService').runActivityValidatePayoutOp({
      ...runDeps,
      command: activityPayoutCommandFromEnv(isolatedEnv),
    });
  }

  return {
    ok: true,
    soft: true,
    toolId: contract,
    ledger,
  };
}

module.exports = {
  executeMoneyToolsFromEnv,
  resolveMoneyToolId,
};