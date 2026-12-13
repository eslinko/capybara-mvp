'use strict';

const SweepToParentAction = require('./SweepToParentAction');
const DailyPaymentsAction = require('./DailyPaymentsAction');
const ChargeToPoolAction = require('./ChargeToPoolAction');
const ActivityPayoutAction = require('./ActivityPayoutAction');
const DeployCapybaraTokenAction = require('./DeployCapybaraTokenAction');
const MintCapybaraTokenAction = require('./MintCapybaraTokenAction');
const { DebtLedgerAction } = require('./DebtLedgerAction');
const { AdvanceLedgerAction } = require('./AdvanceLedgerAction');
const {
  loadCapybaraTokenArtifact,
  getDeployerWallet,
  assertGflOrMockSimulate,
  confirmGflReality,
} = require('../contract-ops');
const { runWithRoleGate, CAPABILITIES } = require('../roleGate');

const GFL_REALITY_BANNER =
  '⚠️ БОЕВОЙ РЕЖИМ: CAPY_MODE=gfl_reality — реальные переводы $CAPY включены!';

/**
 * Capybara action registry.
 */
class CapybaraActionsManager {
  /**
   * @param {import('../CapybaraRouter')} router
   */
  constructor(router) {
    this.router = router;
    /** @type {Map<number, () => Promise<object>>} */
    this.actionMap = new Map([
      [0, () => this.action0HealthCheck()],
      [1, () => this.action1SweepToParent()],
      [2, () => this.action2DailyPayments()],
      [3, () => this.action3ChargeToPool()],
      [4, () => this.action4ActivityPayout()],
      [6, () => this.action6DebtLedger()],
      [7, () => this.action7AdvanceLedger()],
      [51, () => this.action51Deploy()],
      [52, () => this.action52Mint()],
    ]);
  }

  /** @returns {void} */
  _warnGflRealityBeforeWrite() {
    const mode = this.router.config?.mode;
    if (mode === 'gfl_reality') {
      this.router.logger.warn(GFL_REALITY_BANNER);
    }
  }

  /** @returns {Promise<object>} */
  async action0HealthCheck() {
    const { config, walletRegistry, capyToken } = this.router;
    return {
      ok: true,
      action: 0,
      mode: config.mode,
      chainId: config.chainId,
      tokenAddress: config.token.address,
      wallets: walletRegistry.listKnownWallets(),
      symbol: await capyToken.getSymbol(),
    };
  }

  /** @returns {Promise<object>} */
  async action1SweepToParent() {
    this._warnGflRealityBeforeWrite();
    const { executeSweepFromEnv } = require('../soa/executeSweepFromEnv');
    const { CAPY_SWEEP_CONTRACT } = require('../soa/sweepContracts');
    const out = await executeSweepFromEnv({
      toolId: CAPY_SWEEP_CONTRACT,
      baseEnv: process.env,
      router: this.router,
      journalStore: this.router.journalStore ?? null,
    });
    return out.ledger;
  }

  /** @returns {Promise<object>} */
  async action2DailyPayments() {
    this._warnGflRealityBeforeWrite();
    const { executeMoneyToolsFromEnv } = require('../soa/executeMoneyToolsFromEnv');
    const { PAYOUT_DAILY_CONTRACT } = require('../soa/moneyToolsContracts');
    const out = await executeMoneyToolsFromEnv({
      toolId: PAYOUT_DAILY_CONTRACT,
      baseEnv: process.env,
      router: this.router,
      journalStore: this.router.journalStore ?? null,
    });
    return out.ledger;
  }

  /** @returns {Promise<object>} */
  async action3ChargeToPool() {
    this._warnGflRealityBeforeWrite();
    const { executeMoneyToolsFromEnv } = require('../soa/executeMoneyToolsFromEnv');
    const { POOL_CHARGE_CONTRACT } = require('../soa/moneyToolsContracts');
    const out = await executeMoneyToolsFromEnv({
      toolId: POOL_CHARGE_CONTRACT,
      baseEnv: process.env,
      router: this.router,
      journalStore: this.router.journalStore ?? null,
    });
    return out.ledger;
  }

  /** @returns {Promise<object>} */
  async action4ActivityPayout() {
    this._warnGflRealityBeforeWrite();
    const { executeMoneyToolsFromEnv } = require('../soa/executeMoneyToolsFromEnv');
    const { ACTIVITY_VALIDATE_PAYOUT_CONTRACT } = require('../soa/moneyToolsContracts');
    const out = await executeMoneyToolsFromEnv({
      toolId: ACTIVITY_VALIDATE_PAYOUT_CONTRACT,
      baseEnv: process.env,
      router: this.router,
      journalStore: this.router.journalStore ?? null,
    });
    return out.ledger;
  }

  /**
   * Thin RoleGate harness (ROLE-03): run action 4 only after allow,
   * threading ActorContext into ActivityPayout attribution.
   *
   * @param {{
   *   actor: object,
   *   resourceScope?: object,
   *   familyMemberships?: object[],
   *   capabilityId?: string,
   *   payoutOptions?: object
   * }} gateInput
   * @returns {Promise<object>}
   */
  async action4ActivityPayoutGated(gateInput) {
    const capabilityId =
      (gateInput && gateInput.capabilityId) ||
      CAPABILITIES.PAYOUT_FIXED_EDU_DAILY;
    const actor = gateInput && gateInput.actor;
    const payoutOptions = (gateInput && gateInput.payoutOptions) || {};
    return runWithRoleGate(
      {
        actor,
        capabilityId,
        resourceScope: gateInput && gateInput.resourceScope,
        familyMemberships: gateInput && gateInput.familyMemberships,
      },
      () => {
        this._warnGflRealityBeforeWrite();
        const payout = new ActivityPayoutAction(this.router, {
          ...payoutOptions,
          actor,
        });
        return payout.execute();
      }
    );
  }

  /**
   * Deploy CapybaraToken (action 51). Mock does not broadcast.
   * @returns {Promise<object>}
   */
  async action51Deploy() {
    this._warnGflRealityBeforeWrite();
    const action = new DeployCapybaraTokenAction(this.router);
    return action.execute();
  }

  /**
   * Additional mint (action 52). Mock does not broadcast.
   * @returns {Promise<object>}
   */
  async action52Mint() {
    this._warnGflRealityBeforeWrite();
    const action = new MintCapybaraTokenAction(this.router);
    return action.execute();
  }

  /**
   * Debt ledger (action 6). Does not transfer tokens.
   * @returns {Promise<object>}
   */
  async action6DebtLedger() {
    const op = String(process.env.CAPYBARA_DEBT_OP ?? '').trim();
    if (op === 'summary' || op === 'show') {
      const {
        executeDebtAdvanceReadFromEnv,
      } = require('../soa/executeDebtAdvanceReadFromEnv');
      const {
        DEBT_SUMMARY_CONTRACT,
        DEBT_SHOW_CONTRACT,
      } = require('../soa/debtAdvanceReadContracts');
      const out = await executeDebtAdvanceReadFromEnv({
        toolId: op === 'summary' ? DEBT_SUMMARY_CONTRACT : DEBT_SHOW_CONTRACT,
        baseEnv: process.env,
        router: this.router,
        journalStore: this.router.journalStore ?? null,
      });
      return out.ledger;
    }
    const {
      executeDebtAdvanceMutateFromEnv,
    } = require('../soa/executeDebtAdvanceMutateFromEnv');
    const { DEBT_OP_TO_CONTRACT } = require('../soa/debtAdvanceMutateContracts');
    const contract = DEBT_OP_TO_CONTRACT[op];
    if (!contract) {
      throw new Error(`Unknown CAPYBARA_DEBT_OP for SOA mutate: ${op}`);
    }
    this._warnGflRealityBeforeWrite();
    const out = await executeDebtAdvanceMutateFromEnv({
      toolId: contract,
      baseEnv: process.env,
      router: this.router,
      journalStore: this.router.journalStore ?? null,
    });
    return out.ledger;
  }

  /**
   * Thin RoleGate harness (ROLE-02): run action 6 only after allow.
   * Default capability = REQ-03 §3 `debt`. Existing action6 path unchanged.
   *
   * @param {{
   *   actor: object,
   *   resourceScope?: object,
   *   familyMemberships?: object[],
   *   capabilityId?: string
   * }} gateInput
   * @returns {Promise<object>}
   */
  async action6DebtLedgerGated(gateInput) {
    const capabilityId =
      (gateInput && gateInput.capabilityId) || CAPABILITIES.DEBT;
    return runWithRoleGate(
      {
        actor: gateInput && gateInput.actor,
        capabilityId,
        resourceScope: gateInput && gateInput.resourceScope,
        familyMemberships: gateInput && gateInput.familyMemberships,
      },
      () => this.action6DebtLedger()
    );
  }

  /**
   * Advance ledger (action 7): issue / forgive / settle / summary / show.
   * Embedded ADVANCE_ID clawback after payout lives on action 4, not here.
   * @returns {Promise<object>}
   */
  async action7AdvanceLedger() {
    const op = String(process.env.CAPYBARA_ADVANCE_OP ?? '').trim();
    if (op === 'summary' || op === 'show') {
      const {
        executeDebtAdvanceReadFromEnv,
      } = require('../soa/executeDebtAdvanceReadFromEnv');
      const {
        ADVANCE_SUMMARY_CONTRACT,
        ADVANCE_SHOW_CONTRACT,
      } = require('../soa/debtAdvanceReadContracts');
      const out = await executeDebtAdvanceReadFromEnv({
        toolId:
          op === 'summary' ? ADVANCE_SUMMARY_CONTRACT : ADVANCE_SHOW_CONTRACT,
        baseEnv: process.env,
        router: this.router,
        journalStore: this.router.journalStore ?? null,
      });
      return out.ledger;
    }
    const {
      executeDebtAdvanceMutateFromEnv,
    } = require('../soa/executeDebtAdvanceMutateFromEnv');
    const { ADVANCE_OP_TO_CONTRACT } = require('../soa/debtAdvanceMutateContracts');
    const contract = ADVANCE_OP_TO_CONTRACT[op];
    if (!contract) {
      throw new Error(`Unknown CAPYBARA_ADVANCE_OP for SOA mutate: ${op}`);
    }
    this._warnGflRealityBeforeWrite();
    const out = await executeDebtAdvanceMutateFromEnv({
      toolId: contract,
      baseEnv: process.env,
      router: this.router,
      journalStore: this.router.journalStore ?? null,
    });
    return out.ledger;
  }

  /**
   * @param {number} actionNumber
   * @returns {Promise<object>}
   */
  async executeAction(actionNumber) {
    if (Number(actionNumber) === 5) {
      throw new Error('Unknown Capybara action: 5. use 51 or 52');
    }
    const action = this.actionMap.get(actionNumber);
    if (!action) {
      const available = this.getAvailableActions();
      throw new Error(
        `Unknown Capybara action: ${actionNumber}. Available actions: ${available.join(', ')}`
      );
    }
    return action();
  }

  /** @returns {number[]} */
  getAvailableActions() {
    return Array.from(this.actionMap.keys()).sort((a, b) => a - b);
  }
}

module.exports = {
  CapybaraActionsManager,
  SweepToParentAction,
  DailyPaymentsAction,
  ChargeToPoolAction,
  ActivityPayoutAction,
  DeployCapybaraTokenAction,
  MintCapybaraTokenAction,
  DebtLedgerAction,
  AdvanceLedgerAction,
  GFL_REALITY_BANNER,
  loadCapybaraTokenArtifact,
  getDeployerWallet,
  assertGflOrMockSimulate,
  confirmGflReality,
};
