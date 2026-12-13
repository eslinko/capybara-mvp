'use strict';

/**
 * SOA-05 — shared debt/advance read execution (MCP + CLI facades).
 * Soft≠Live · single service path per contract · ≠ REST-to-host.
 */

const { composeSharedSoaServicesFromEnv } = require('./composeSharedSoaServices');
const {
  DEBT_SUMMARY_CONTRACT,
  DEBT_SHOW_CONTRACT,
  ADVANCE_SUMMARY_CONTRACT,
  ADVANCE_SHOW_CONTRACT,
  registerDebtAdvanceReadMappings,
  assertDebtAdvanceReadMapping,
  isDebtAdvanceReadContract,
} = require('./debtAdvanceReadContracts');
const { debtLedgerCommandFromEnv } = require('./debtLedgerCommand');
const { runDebtLedgerOpFromCommand } = require('./debtLedgerOrchestratorService');
const { advanceLedgerCommandFromEnv } = require('./advanceLedgerCommand');
const { runAdvanceLedgerOpFromCommand } = require('./advanceLedgerOrchestratorService');

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} env
 * @param {string} [toolId]
 */
function resolveDebtAdvanceReadToolId(env, toolId) {
  if (toolId && isDebtAdvanceReadContract(toolId)) {
    return String(toolId).trim();
  }
  const debtOp = String(env?.CAPYBARA_DEBT_OP ?? '').trim();
  if (debtOp === 'summary') return DEBT_SUMMARY_CONTRACT;
  if (debtOp === 'show') return DEBT_SHOW_CONTRACT;
  const advanceOp = String(env?.CAPYBARA_ADVANCE_OP ?? '').trim();
  if (advanceOp === 'summary') return ADVANCE_SUMMARY_CONTRACT;
  if (advanceOp === 'show') return ADVANCE_SHOW_CONTRACT;
  throw Object.assign(
    new Error(
      'debt/advance read: toolId or CAPYBARA_*_OP summary|show required',
    ),
    { code: 'ESOA_READ_ARGS' },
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
 * }} input
 */
async function executeDebtAdvanceReadFromEnv(input) {
  const bag = { ...(input.baseEnv || process.env) };
  const contract = resolveDebtAdvanceReadToolId(bag, input.toolId);

  const svc = composeSharedSoaServicesFromEnv(bag, {
    journalStore: input.journalStore ?? undefined,
  });
  if (!svc.mappingStore.resolve(DEBT_SUMMARY_CONTRACT)) {
    registerDebtAdvanceReadMappings(svc.mappingStore);
  }
  assertDebtAdvanceReadMapping(svc.mappingStore, contract);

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

  const readDeps = {
    env: isolatedEnv,
    router,
    journalStore,
    debtRoot: input.debtRoot,
    advanceRoot: input.advanceRoot,
    limitsPath: input.limitsPath,
    decimals: input.decimals ?? null,
    now: input.now,
  };

  /** @type {Record<string, unknown>} */
  let ledger;
  if (contract === DEBT_SUMMARY_CONTRACT) {
    ledger = await runDebtLedgerOpFromCommand({
      ...readDeps,
      command: debtLedgerCommandFromEnv({
        ...isolatedEnv,
        CAPYBARA_DEBT_OP: 'summary',
      }),
    });
  } else if (contract === DEBT_SHOW_CONTRACT) {
    ledger = await runDebtLedgerOpFromCommand({
      ...readDeps,
      command: debtLedgerCommandFromEnv({
        ...isolatedEnv,
        CAPYBARA_DEBT_OP: 'show',
      }),
    });
  } else if (contract === ADVANCE_SUMMARY_CONTRACT) {
    ledger = await runAdvanceLedgerOpFromCommand({
      ...readDeps,
      command: advanceLedgerCommandFromEnv({
        ...isolatedEnv,
        CAPYBARA_ADVANCE_OP: 'summary',
      }),
    });
  } else {
    ledger = await runAdvanceLedgerOpFromCommand({
      ...readDeps,
      command: advanceLedgerCommandFromEnv({
        ...isolatedEnv,
        CAPYBARA_ADVANCE_OP: 'show',
      }),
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
  executeDebtAdvanceReadFromEnv,
  resolveDebtAdvanceReadToolId,
};