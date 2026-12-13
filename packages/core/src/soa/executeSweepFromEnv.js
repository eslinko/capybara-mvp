'use strict';

const { composeSharedSoaServicesFromEnv } = require('./composeSharedSoaServices');
const { sweepCommandFromEnv } = require('./sweepCommand');
const {
  registerSweepMapping,
  assertSweepMapping,
  isSweepContract,
  CAPY_SWEEP_CONTRACT,
} = require('./sweepContracts');

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} env
 * @param {string} [toolId]
 */
function resolveSweepToolId(env, toolId) {
  if (toolId && isSweepContract(toolId)) {
    return CAPY_SWEEP_CONTRACT;
  }
  const action = String(env?.CAPYBARA_ACTION ?? '').trim();
  if (action === '1') return CAPY_SWEEP_CONTRACT;
  throw Object.assign(
    new Error('sweep: toolId capy.sweep or CAPYBARA_ACTION 1 required'),
    { code: 'ESOA_SWEEP_ARGS' },
  );
}

/**
 * @param {{
 *   toolId?: string,
 *   args?: Record<string, unknown>,
 *   baseEnv?: NodeJS.ProcessEnv | Record<string, string | undefined>,
 *   router?: object | null,
 *   journalStore?: object | null,
 * }} input
 */
async function executeSweepFromEnv(input) {
  const bag = { ...(input.baseEnv || process.env) };
  const contract = resolveSweepToolId(bag, input.toolId);

  const svc = composeSharedSoaServicesFromEnv(bag, {
    journalStore: input.journalStore ?? undefined,
  });
  if (!svc.mappingStore.resolve(CAPY_SWEEP_CONTRACT)) {
    registerSweepMapping(svc.mappingStore);
  }
  assertSweepMapping(svc.mappingStore);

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
  if (a.amount !== undefined && a.amount !== null && String(a.amount).trim()) {
    isolatedEnv.CAPYBARA_AMOUNT = String(a.amount);
  }

  const ledger = await require('./sweepSoaService').runSweepOp({
    env: isolatedEnv,
    command: sweepCommandFromEnv(isolatedEnv),
    router,
    journalStore,
  });

  return {
    ok: true,
    soft: true,
    toolId: contract,
    ledger,
  };
}

module.exports = {
  executeSweepFromEnv,
  resolveSweepToolId,
};