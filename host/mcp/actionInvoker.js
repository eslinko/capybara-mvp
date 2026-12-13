'use strict';

/**
 * MCP-03/04/05 Soft — Action ctor / executeFamilyAction with isolated env + confirm_token.
 * Never bare `router.route` on HTTP · never mutate process.env for tool args.
 * Soft≠Live · ≠ invent Phase 4 Done / Live Pass / REQ-12 Accept / Redis confirm store.
 */

const {
  getFamilyMcpTool,
  mapArgsToCapybaraEnv,
} = require('./toolRegistry');
const {
  loadAndValidateConfig,
} = require('../../packages/core/src/config/build');
const SweepToParentAction = require('../../packages/core/src/actions/SweepToParentAction');
const DailyPaymentsAction = require('../../packages/core/src/actions/DailyPaymentsAction');
const ChargeToPoolAction = require('../../packages/core/src/actions/ChargeToPoolAction');
const ActivityPayoutAction = require('../../packages/core/src/actions/ActivityPayoutAction');
const {
  DebtLedgerAction,
} = require('../../packages/core/src/actions/DebtLedgerAction');
const {
  AdvanceLedgerAction,
} = require('../../packages/core/src/actions/AdvanceLedgerAction');
const {
  defaultConfirmTokenStore,
  hashPreviewPayload,
} = require('./confirmTokenStore');

/** @type {import('../../packages/core/src/CapybaraRouter') | null} */
let sharedRouter = null;

/**
 * Lazy host MCP bootstrap — CAPYBARA_LAZY_CONFIG=1 + exitOnError:false.
 * Reads host baseEnv (may include process.env snapshot) but does not write args into process.env.
 *
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} [baseEnv]
 * @returns {Promise<import('../../packages/core/src/CapybaraRouter')>}
 */
async function bootstrapCapybaraRouter(baseEnv = process.env) {
  const env = {
    ...baseEnv,
    CAPYBARA_LAZY_CONFIG: '1',
  };
  // MHARD-03 Soft: loadAndValidateConfig throws EMCP_CONFIG_MONEY Soft on money-miss Soft≠Live
  const config = loadAndValidateConfig(env, { exitOnError: false });
  const CapybaraRouter = require('../../packages/core/src/CapybaraRouter');
  const router = new CapybaraRouter();
  // Prefer injected config Soft — avoid reloadConfig(process.env) race for host args.
  router.config = config;
  const { createCapybaraProvider } = require('../../packages/core/src/ProviderFactory');
  const WalletRegistry = require('../../packages/core/src/WalletRegistry');
  const CapyToken = require('../../packages/core/src/CapyToken');
  const { CapybaraActionsManager } = require('../../packages/core/src/actions/index');

  const { provider, rpcManager } = await createCapybaraProvider(config, router.logger);
  router.provider = provider;
  router.rpcManager = rpcManager;
  router.walletRegistry = new WalletRegistry(config, router.logger);
  const tokenAddress = String(config.token?.address ?? '').trim();
  if (tokenAddress) {
    router.capyToken = new CapyToken(
      provider,
      tokenAddress,
      router.walletRegistry,
      router.logger,
      { rpcManager, chainId: config.chainId, mode: config.mode },
    );
  } else {
    router.capyToken = null;
  }
  router.actionsManager = new CapybaraActionsManager(router);
  router.initialized = true;
  return router;
}

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} [baseEnv]
 * @returns {Promise<import('../../packages/core/src/CapybaraRouter')>}
 */
async function getSharedRouter(baseEnv) {
  if (sharedRouter) return sharedRouter;
  sharedRouter = await bootstrapCapybaraRouter(baseEnv);
  return sharedRouter;
}

/** Soft test helper — clear cached router. */
function resetSharedRouterForTests() {
  sharedRouter = null;
}

/** Soft read-only debt/advance ops — no confirm_token Soft (MHARD-01 Q1 · AC-H03). */
const READ_ONLY_DEBT_OPS = new Set(['summary', 'show']);
const READ_ONLY_ADVANCE_OPS = new Set(['summary', 'show']);

/**
 * Soft: which USER-MANUAL tools need confirm_token two-phase Soft.
 * Money Soft Present MCP-05: actions 2/3 always; 4 only gfl_reality.
 * Debt/advance Soft MHARD-01: keyed off `debtOp`/`advanceOp` —
 *   `summary`|`show` → no token Soft; mutators → yes Soft.
 * Legacy number call Soft: action 6 → true Soft; action 7 → mode gate Soft (no op metadata).
 * Action 0/1: no confirm Soft.
 *
 * @param {number|{ action: number, debtOp?: string, advanceOp?: string }} actionOrTool
 * @param {string} mode
 * @returns {boolean}
 */
function actionNeedsConfirmToken(actionOrTool, mode) {
  const tool =
    actionOrTool && typeof actionOrTool === 'object' ? actionOrTool : null;
  const action = tool ? Number(tool.action) : Number(actionOrTool);
  const debtOp = tool && typeof tool.debtOp === 'string' ? tool.debtOp : '';
  const advanceOp =
    tool && typeof tool.advanceOp === 'string' ? tool.advanceOp : '';

  if (action === 0 || action === 1) return false;
  if (tool && tool.statementOp === 'report') return false;

  // Soft MHARD-01 carve-out Soft≠Live
  if (action === 6 && debtOp) {
    return !READ_ONLY_DEBT_OPS.has(debtOp);
  }
  if (action === 7 && advanceOp) {
    return !READ_ONLY_ADVANCE_OPS.has(advanceOp);
  }

  // Soft money Soft Present MCP-05 + legacy number Soft
  if (action === 2 || action === 3 || action === 6) return true;
  if ((action === 4 || action === 7) && mode === 'gfl_reality') return true;
  return false;
}

/**
 * Soft U2 preview Soft — lite args Soft · no full isolatedEnv Soft.
 *
 * @param {{ name: string, action: number, debtOp?: string, advanceOp?: string }} tool
 * @param {Record<string, string>} isolatedEnv
 * @param {string} previewHash
 * @returns {{ toolId: string, action: number, previewHash: string, argsLite: Record<string, string> }}
 */
function buildPhaseAPreview(tool, isolatedEnv, previewHash) {
  /** @type {Record<string, string>} */
  const argsLite = {};
  if (isolatedEnv.CAPYBARA_WALLET) argsLite.wallet = isolatedEnv.CAPYBARA_WALLET;
  if (tool.debtOp) argsLite.debtOp = tool.debtOp;
  if (tool.advanceOp) argsLite.advanceOp = tool.advanceOp;
  const amount =
    isolatedEnv.CAPYBARA_AMOUNT ||
    isolatedEnv.CAPYBARA_DEBT_AMOUNT ||
    isolatedEnv.CAPYBARA_ADVANCE_AMOUNT;
  if (amount) argsLite.amount = amount;
  if (isolatedEnv.CAPYBARA_DEBT_ID) argsLite.debtId = isolatedEnv.CAPYBARA_DEBT_ID;
  if (isolatedEnv.CAPYBARA_ADVANCE_ID) {
    argsLite.advanceId = isolatedEnv.CAPYBARA_ADVANCE_ID;
  }
  return {
    toolId: tool.name,
    action: tool.action,
    previewHash,
    argsLite,
  };
}

/**
 * Soft: resolve actor membership id from MCP args (never trust clientClaimedRole for ACL).
 *
 * @param {Record<string, unknown> | null | undefined} args
 * @returns {string}
 */
function resolveActorMembershipId(args) {
  const a = args && typeof args === 'object' ? args : {};
  const id =
    (typeof a.actorMembershipId === 'string' && a.actorMembershipId.trim()) ||
    (typeof a.membershipId === 'string' && a.membershipId.trim()) ||
    '';
  return id || 'soft-anonymous-actor';
}

/**
 * Soft: extract confirm_token from args · single-shot `confirm: true` is NOT sole policy.
 *
 * @param {Record<string, unknown> | null | undefined} args
 * @returns {string}
 */
function resolveConfirmTokenArg(args) {
  const a = args && typeof args === 'object' ? args : {};
  if (typeof a.confirm_token === 'string' && a.confirm_token.trim()) {
    return a.confirm_token.trim();
  }
  if (typeof a.confirmToken === 'string' && a.confirmToken.trim()) {
    return a.confirmToken.trim();
  }
  return '';
}

/**
 * Build Action instance from isolated CAPYBARA_* env (no process.env mutate).
 *
 * @param {{
 *   tool: NonNullable<ReturnType<typeof getFamilyMcpTool>>,
 *   isolatedEnv: Record<string, string>,
 *   router: object,
 *   confirmFn?: (question: string) => Promise<string>,
 *   isTty?: boolean,
 *   debtRoot?: string,
 *   advanceRoot?: string,
 *   limitsPath?: string,
 *   decimals?: number,
 *   now?: Date,
 *   journalStore?: object|null,
 * }} input
 * @returns {{ kind: 'health' } | { kind: 'action', instance: { execute: () => Promise<object> } }}
 */
function createFamilyActionInstance(input) {
  const {
    tool,
    isolatedEnv,
    router,
    confirmFn,
    isTty,
    debtRoot,
    advanceRoot,
    limitsPath,
    decimals,
    now,
    journalStore = null,
  } = input;
  // Soft≠Live JCUT-02: MCP Action ctors receive store when Present Soft.
  const store = journalStore ?? router?.journalStore ?? null;

  if (tool.action === 0) {
    return { kind: 'health' };
  }

  if (tool.action === 1) {
    return {
      kind: 'action',
      instance: new SweepToParentAction(router, {
        walletName: isolatedEnv.CAPYBARA_WALLET,
        amountHuman: isolatedEnv.CAPYBARA_AMOUNT,
      }),
    };
  }

  if (tool.action === 2) {
    return {
      kind: 'action',
      instance: new DailyPaymentsAction(router, {
        walletName: isolatedEnv.CAPYBARA_WALLET,
        from: isolatedEnv.CAPYBARA_FROM ?? null,
        to: isolatedEnv.CAPYBARA_TO ?? null,
        confirmFn,
        isTty,
        journalStore: store,
      }),
    };
  }

  if (tool.action === 3) {
    return {
      kind: 'action',
      instance: new ChargeToPoolAction(router, {
        walletName: isolatedEnv.CAPYBARA_WALLET,
        amountHuman: isolatedEnv.CAPYBARA_AMOUNT,
        splitRaw: isolatedEnv.CAPYBARA_SPLIT ?? null,
        confirmFn,
        isTty,
      }),
    };
  }

  if (tool.action === 4) {
    return {
      kind: 'action',
      instance: new ActivityPayoutAction(router, {
        walletName: isolatedEnv.CAPYBARA_WALLET,
        system: isolatedEnv.CAPYBARA_SYSTEM,
        level: isolatedEnv.CAPYBARA_LEVEL,
        period: isolatedEnv.CAPYBARA_PERIOD ?? null,
        subject: isolatedEnv.CAPYBARA_SUBJECT,
        activityType: isolatedEnv.CAPYBARA_ACTIVITY_TYPE,
        subtype: isolatedEnv.CAPYBARA_SUBTYPE ?? null,
        templateId: isolatedEnv.CAPYBARA_TEMPLATE_ID ?? null,
        metricValue: isolatedEnv.CAPYBARA_METRIC_VALUE,
        amountRaw: isolatedEnv.CAPYBARA_AMOUNT,
        skipPayout: isolatedEnv.CAPYBARA_SKIP_PAYOUT === '1',
        advanceId: isolatedEnv.CAPYBARA_ADVANCE_ID,
        confirmFn,
        isTty,
        journalStore: store,
      }),
    };
  }

  if (tool.action === 6 && tool.debtOp && READ_ONLY_DEBT_OPS.has(tool.debtOp)) {
    return { kind: 'debt_advance_read' };
  }

  if (tool.action === 6 && tool.debtOp) {
    return { kind: 'debt_advance_mutate' };
  }

  if (tool.action === 6) {
    return {
      kind: 'action',
      instance: new DebtLedgerAction(router, {
        env: isolatedEnv,
        confirmFn,
        isTty,
        debtRoot,
        limitsPath,
        decimals,
        now,
        journalStore: store,
      }),
    };
  }

  if (tool.statementOp === 'report') {
    return { kind: 'statement_report' };
  }

  if (
    tool.action === 7 &&
    tool.advanceOp &&
    READ_ONLY_ADVANCE_OPS.has(tool.advanceOp)
  ) {
    return { kind: 'debt_advance_read' };
  }

  if (tool.action === 7 && tool.advanceOp) {
    return { kind: 'debt_advance_mutate' };
  }

  if (tool.action === 7) {
    return {
      kind: 'action',
      instance: new AdvanceLedgerAction(router, {
        env: isolatedEnv,
        confirmFn,
        isTty,
        advanceRoot,
        limitsPath,
        decimals,
        journalStore: store,
      }),
    };
  }

  throw Object.assign(
    new Error(`Unsupported family MCP action: ${tool.action}`),
    { code: 'EMCP_ACTION_UNSUPPORTED' },
  );
}

/**
 * Soft health (action 0) — same semantics as ActionsManager.action0HealthCheck.
 *
 * @param {object} router
 * @returns {Promise<object>}
 */
async function executeHealthCheck(router) {
  const { config, walletRegistry, capyToken } = router;
  return {
    ok: true,
    action: 0,
    mode: config.mode,
    chainId: config.chainId,
    tokenAddress: config.token?.address,
    wallets: walletRegistry.listKnownWallets(),
    symbol: capyToken ? await capyToken.getSymbol() : null,
  };
}

/**
 * Execute family MCP tool via Action ctor + isolated env.
 * **Never** calls `router.route` · **never** assigns tool args onto process.env.
 * MCP-05 Soft: tools that need confirmPayment → two-phase preview + confirm_token
 * (single-shot `confirm: true` is NOT sole policy).
 *
 * @param {{
 *   toolId: string,
 *   args?: Record<string, unknown>,
 *   router?: object | null,
 *   baseEnv?: NodeJS.ProcessEnv | Record<string, string | undefined>,
 *   confirmFn?: (question: string) => Promise<string>,
 *   isTty?: boolean,
 *   debtRoot?: string,
 *   advanceRoot?: string,
 *   limitsPath?: string,
 *   decimals?: number,
 *   now?: Date,
 *   confirmTokenStore?: import('./confirmTokenStore').ConfirmTokenStore,
 *   skipConfirmGate?: boolean,
 *   executeHook?: (ctx: {
 *     tool: object,
 *     isolatedEnv: Record<string, string>,
 *     action: number,
 *   }) => Promise<object> | object,
 * }} input
 * @returns {Promise<object>}
 */
async function executeFamilyAction(input) {
  const tool = getFamilyMcpTool(input.toolId);
  if (!tool) {
    throw Object.assign(new Error(`Unknown family MCP tool: ${input.toolId}`), {
      code: 'EMCP_TOOL_UNKNOWN',
    });
  }

  const isolatedEnv = mapArgsToCapybaraEnv(input.toolId, input.args);
  // Lock: do not mutate process.env for parallel Soft safety
  const priorWallet = process.env.CAPYBARA_WALLET;

  const router =
    input.router || (await getSharedRouter(input.baseEnv || process.env));

  const mode = String(router.config?.mode ?? 'mock');
  const needsToken =
    !input.skipConfirmGate && actionNeedsConfirmToken(tool, mode);
  const store = input.confirmTokenStore || defaultConfirmTokenStore;
  const actorMembershipId = resolveActorMembershipId(input.args);
  const confirmToken = resolveConfirmTokenArg(input.args);
  const previewHash = hashPreviewPayload({
    toolId: tool.name,
    isolatedEnv,
  });

  // Phase A Soft: mint token · do not commit Action side-effects
  if (needsToken && !confirmToken) {
    // Soft: reject sole-policy confirm:true without confirm_token
    const a = input.args && typeof input.args === 'object' ? input.args : {};
    if (a.confirm === true || a.confirm === 'true' || a.confirm === 1) {
      // still Phase A — invent single-shot sole policy forbidden Soft
    }
    const token = store.mint({
      toolId: tool.name,
      previewHash,
      actorMembershipId,
    });
    if (process.env.CAPYBARA_WALLET !== priorWallet) {
      throw Object.assign(
        new Error('actionInvoker must not mutate process.env.CAPYBARA_*'),
        { code: 'EMCP_ENV_MUTATE' },
      );
    }
    return {
      ok: true,
      soft: true,
      needs_confirm: true,
      confirm_token: token,
      toolId: tool.name,
      action: tool.action,
      mode,
      preview: buildPhaseAPreview(tool, isolatedEnv, previewHash),
      // Soft residual: keep isolatedEnv Soft for harness Soft · mcpHttp must not dump Soft
      isolatedEnv,
    };
  }

  // Phase B Soft: validate + consume token · affirm confirmFn
  let confirmFn = input.confirmFn;
  let isTty = input.isTty;
  if (needsToken && confirmToken) {
    const consumed = store.consume(confirmToken, {
      toolId: tool.name,
      previewHash,
      actorMembershipId,
    });
    if (!consumed.ok) {
      throw Object.assign(new Error(consumed.message), {
        code: consumed.code,
      });
    }
    confirmFn = async () => 'да';
    isTty = true;
  }

  if (typeof input.executeHook === 'function') {
    const hooked = await input.executeHook({
      tool,
      isolatedEnv,
      action: tool.action,
    });
    if (process.env.CAPYBARA_WALLET !== priorWallet) {
      throw Object.assign(
        new Error('actionInvoker must not mutate process.env.CAPYBARA_*'),
        { code: 'EMCP_ENV_MUTATE' },
      );
    }
    return {
      ok: true,
      soft: true,
      toolId: tool.name,
      action: tool.action,
      isolatedEnv,
      confirmed: needsToken,
      result: hooked,
    };
  }

  if (input.journalStore && !router.journalStore) {
    router.journalStore = input.journalStore;
  }

  const built = createFamilyActionInstance({
    tool,
    isolatedEnv,
    router,
    confirmFn,
    isTty,
    debtRoot: input.debtRoot,
    advanceRoot: input.advanceRoot,
    limitsPath: input.limitsPath,
    decimals: input.decimals,
    now: input.now,
    journalStore: input.journalStore ?? router.journalStore ?? null,
  });

  let result;
  if (built.kind === 'health') {
    result = await executeHealthCheck(router);
  } else if (built.kind === 'statement_report') {
    const {
      executeStatementReportFromEnv,
    } = require('../../packages/core/src/soa/executeStatementReportFromEnv');
    result = await executeStatementReportFromEnv({
      args: input.args,
      baseEnv: input.baseEnv || process.env,
      createClient: input.createClient,
    });
  } else if (built.kind === 'debt_advance_read') {
    const {
      executeDebtAdvanceReadFromEnv,
    } = require('../../packages/core/src/soa/executeDebtAdvanceReadFromEnv');
    const payload = await executeDebtAdvanceReadFromEnv({
      toolId: tool.name,
      args: input.args,
      baseEnv: { ...(input.baseEnv || process.env), ...isolatedEnv },
      router,
      journalStore: input.journalStore ?? router.journalStore ?? null,
      debtRoot: input.debtRoot,
      advanceRoot: input.advanceRoot,
      limitsPath: input.limitsPath,
      decimals: input.decimals,
      now: input.now,
    });
    result = payload.ledger;
  } else if (built.kind === 'debt_advance_mutate') {
    const {
      executeDebtAdvanceMutateFromEnv,
    } = require('../../packages/core/src/soa/executeDebtAdvanceMutateFromEnv');
    const payload = await executeDebtAdvanceMutateFromEnv({
      toolId: tool.name,
      args: input.args,
      baseEnv: { ...(input.baseEnv || process.env), ...isolatedEnv },
      router,
      journalStore: input.journalStore ?? router.journalStore ?? null,
      debtRoot: input.debtRoot,
      advanceRoot: input.advanceRoot,
      limitsPath: input.limitsPath,
      decimals: input.decimals,
      now: input.now,
      confirmFn,
      isTty,
    });
    result = payload.ledger;
  } else {
    result = await built.instance.execute();
  }

  if (process.env.CAPYBARA_WALLET !== priorWallet) {
    throw Object.assign(
      new Error('actionInvoker must not mutate process.env.CAPYBARA_*'),
      { code: 'EMCP_ENV_MUTATE' },
    );
  }

  return {
    ok: true,
    soft: true,
    toolId: tool.name,
    action: tool.action,
    isolatedEnv,
    confirmed: needsToken,
    result,
  };
}

module.exports = {
  bootstrapCapybaraRouter,
  getSharedRouter,
  resetSharedRouterForTests,
  createFamilyActionInstance,
  executeHealthCheck,
  executeFamilyAction,
  actionNeedsConfirmToken,
  buildPhaseAPreview,
  resolveActorMembershipId,
  resolveConfirmTokenArg,
  loadAndValidateConfigLazy(env) {
    return loadAndValidateConfig(
      { ...env, CAPYBARA_LAZY_CONFIG: '1' },
      { exitOnError: false },
    );
  },
};
