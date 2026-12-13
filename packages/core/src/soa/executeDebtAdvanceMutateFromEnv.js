'use strict';

/**
 * SOA-06 — shared debt/advance mutate execution (MCP + CLI facades).
 */

const { composeSharedSoaServicesFromEnv } = require('./composeSharedSoaServices');
const {
  registerDebtAdvanceMutateMappings,
  assertDebtAdvanceMutateMapping,
  isDebtAdvanceMutateContract,
  DEBT_CONTRACT_TO_OP,
  ADVANCE_CONTRACT_TO_OP,
  DEBT_OP_TO_CONTRACT,
  ADVANCE_OP_TO_CONTRACT,
} = require('./debtAdvanceMutateContracts');
const { DEBT_CREATE_CONTRACT } = require('./debtAdvanceMutateContracts');
const { runDebtLedgerMutateOp } = require('./debtLedgerMutateService');
const { debtLedgerCommandFromEnv } = require('./debtLedgerCommand');
const { advanceLedgerCommandFromEnv } = require('./advanceLedgerCommand');
const { runAdvanceLedgerMutateOp } = require('./advanceLedgerMutateService');

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} env
 * @param {string} [toolId]
 */
function resolveDebtAdvanceMutateToolId(env, toolId) {
  if (toolId && isDebtAdvanceMutateContract(toolId)) {
    return String(toolId).trim();
  }
  const debtOp = String(env?.CAPYBARA_DEBT_OP ?? '').trim();
  if (debtOp && DEBT_OP_TO_CONTRACT[debtOp]) {
    return DEBT_OP_TO_CONTRACT[debtOp];
  }
  const advanceOp = String(env?.CAPYBARA_ADVANCE_OP ?? '').trim();
  if (advanceOp && ADVANCE_OP_TO_CONTRACT[advanceOp]) {
    return ADVANCE_OP_TO_CONTRACT[advanceOp];
  }
  throw Object.assign(
    new Error(
      'debt/advance mutate: toolId or in-scope CAPYBARA_*_OP required',
    ),
    { code: 'ESOA_MUTATE_ARGS' },
  );
}

/**
 * @param {{
 *   toolId?: string,
 *   args?: Record<string, unknown>,
 *   baseEnv?: NodeJS.ProcessEnv | Record<string, string | undefined>,
 *   router?: object | null,
 *   journalStore?: object | null,
 *   debtRoot?: string,
 *   advanceRoot?: string,
 *   limitsPath?: string,
 *   decimals?: number,
 *   now?: Date,
 *   confirmFn?: (question: string) => Promise<string>,
 *   isTty?: boolean,
 * }} input
 */
async function executeDebtAdvanceMutateFromEnv(input) {
  const bag = { ...(input.baseEnv || process.env) };
  const contract = resolveDebtAdvanceMutateToolId(bag, input.toolId);

  const svc = composeSharedSoaServicesFromEnv(bag, {
    journalStore: input.journalStore ?? undefined,
  });
  if (!svc.mappingStore.resolve(DEBT_CREATE_CONTRACT)) {
    registerDebtAdvanceMutateMappings(svc.mappingStore);
  }
  assertDebtAdvanceMutateMapping(svc.mappingStore, contract);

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
  if (typeof a.debtId === 'string' && a.debtId.trim()) {
    isolatedEnv.CAPYBARA_DEBT_ID = a.debtId.trim();
  }
  if (typeof a.advanceId === 'string' && a.advanceId.trim()) {
    isolatedEnv.CAPYBARA_ADVANCE_ID = a.advanceId.trim();
  }
  if (a.amount !== undefined && a.amount !== null && String(a.amount).trim()) {
    if (DEBT_CONTRACT_TO_OP[contract] || !ADVANCE_CONTRACT_TO_OP[contract]) {
      isolatedEnv.CAPYBARA_DEBT_AMOUNT = String(a.amount);
    }
    if (ADVANCE_CONTRACT_TO_OP[contract]) {
      isolatedEnv.CAPYBARA_ADVANCE_AMOUNT = String(a.amount);
    }
  }
  if (a.all === true || a.all === 'true' || a.all === 1) {
    isolatedEnv.CAPYBARA_DEBT_ALL = 'true';
  }
  if (typeof a.reason === 'string' && a.reason.trim()) {
    isolatedEnv.CAPYBARA_DEBT_REASON = a.reason.trim();
    isolatedEnv.CAPYBARA_ADVANCE_REASON = a.reason.trim();
  }
  if (typeof a.due === 'string') {
    isolatedEnv.CAPYBARA_DUE = a.due;
  }

  const confirmFn = input.confirmFn;
  const isTty = input.isTty;

  /** @type {Record<string, unknown>} */
  let ledger;
  if (DEBT_CONTRACT_TO_OP[contract]) {
    isolatedEnv.CAPYBARA_DEBT_OP = DEBT_CONTRACT_TO_OP[contract];
    ledger = await runDebtLedgerMutateOp({
      command: debtLedgerCommandFromEnv({
        ...isolatedEnv,
        CAPYBARA_DEBT_OP: DEBT_CONTRACT_TO_OP[contract],
      }),
      router,
      journalStore,
      debtRoot: input.debtRoot,
      limitsPath: input.limitsPath,
      decimals: input.decimals ?? null,
      now: input.now,
      debtOp: DEBT_CONTRACT_TO_OP[contract],
      confirmFn,
      isTty,
    });
  } else {
    const advanceOp = ADVANCE_CONTRACT_TO_OP[contract];
    isolatedEnv.CAPYBARA_ADVANCE_OP = advanceOp;
    ledger = await runAdvanceLedgerMutateOp({
      command: advanceLedgerCommandFromEnv({
        ...isolatedEnv,
        CAPYBARA_ADVANCE_OP: advanceOp,
      }),
      router,
      journalStore,
      advanceRoot: input.advanceRoot,
      limitsPath: input.limitsPath,
      decimals: input.decimals ?? null,
      advanceOp,
      confirmFn,
      isTty,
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
  executeDebtAdvanceMutateFromEnv,
  resolveDebtAdvanceMutateToolId,
};