'use strict';

/**
 * Thin action 2 client — delegates to SOA daily orchestrator (SOA-12 · AC-D04).
 */

const {
  PayoutDailyOrchestrator,
  runPayoutDailyFromCommand,
  SECTION_TITLE,
  formatDayRu,
  displayWalletName,
  formatReconcileSourceLine,
} = require('../soa/payoutDailyOrchestratorService');
const { payoutDailyCommandFromEnv } = require('../soa/moneyFamilyCommand');

class DailyPaymentsAction {
  /**
   * @param {import('../CapybaraRouter')} router
   * @param {object} options
   */
  constructor(router, options = {}) {
    this.router = router;
    this._options = options;
    this._orchestrator = new PayoutDailyOrchestrator(router, options);
    this.walletName = options.walletName;
    this.from = options.from ?? null;
    this.to = options.to ?? null;
    this.confirmFn = options.confirmFn;
    this.isTty = options.isTty;
    this.logDir = options.logDir;
    this.journalStore = options.journalStore ?? null;
    this.logger = router.logger;
  }

  async execute() {
    const command = this._options.command
      ? { ...this._options.command }
      : payoutDailyCommandFromEnv({
          CAPYBARA_WALLET: this.walletName,
          CAPYBARA_FROM: this.from,
          CAPYBARA_TO: this.to,
          ...(this._options.env || {}),
        });
    return runPayoutDailyFromCommand({
      command,
      router: this.router,
      journalStore: this._options.journalStore ?? this.journalStore,
      confirmFn: this.confirmFn,
      isTty: this.isTty,
      logDir: this.logDir,
      todayFn: this._options.todayFn,
    });
  }

  async runCore() {
    return this._orchestrator.run();
  }
}

module.exports = DailyPaymentsAction;
module.exports.SECTION_TITLE = SECTION_TITLE;
module.exports.formatDayRu = formatDayRu;
module.exports.displayWalletName = displayWalletName;
module.exports.formatReconcileSourceLine = formatReconcileSourceLine;