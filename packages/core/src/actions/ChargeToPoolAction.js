'use strict';

/**
 * Thin action 3 client — delegates to SOA pool charge orchestrator (SOA-12 · AC-D04).
 */

const {
  PoolChargeOrchestrator,
  runPoolChargeFromCommand,
  SECTION_TITLE,
  buildSplitMeta,
} = require('../soa/poolChargeOrchestratorService');
const { poolChargeCommandFromEnv } = require('../soa/moneyFamilyCommand');

class ChargeToPoolAction {
  /**
   * @param {import('../CapybaraRouter')} router
   * @param {object} options
   */
  constructor(router, options = {}) {
    this.router = router;
    this._options = options;
    this._orchestrator = new PoolChargeOrchestrator(router, options);
    this.walletName = options.walletName;
    this.amountHuman = options.amountHuman;
    this.splitRaw = options.splitRaw ?? null;
    this.confirmFn = options.confirmFn;
    this.isTty = options.isTty;
    this.logDir = options.logDir;
    this.logger = router.logger;
    this.journalStore = router.journalStore ?? null;
  }

  async execute() {
    const command = this._options.command
      ? { ...this._options.command }
      : poolChargeCommandFromEnv({
          CAPYBARA_WALLET: this.walletName,
          CAPYBARA_AMOUNT: this.amountHuman,
          CAPYBARA_SPLIT: this.splitRaw,
          ...(this._options.env || {}),
        });
    return runPoolChargeFromCommand({
      command,
      router: this.router,
      confirmFn: this.confirmFn,
      isTty: this.isTty,
      logDir: this.logDir,
    });
  }

  async runCore() {
    return this._orchestrator.run();
  }
}

module.exports = ChargeToPoolAction;
module.exports.SECTION_TITLE = SECTION_TITLE;
module.exports.buildSplitMeta = buildSplitMeta;