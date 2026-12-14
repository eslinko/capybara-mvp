'use strict';

/**
 * Thin action 1 client — delegates to SOA sweep orchestrator (SOA-13 · AC-D04).
 * `runCore` → `SweepOrchestrator.run`; legacy `dispatchSweep` in `sweepSoaService` calls this path.
 * SOA-15 (F-ARCH-01): `formatAmountHuman` on module exports re-exports `soa/lib/formatAmountHuman`
 * (intentional triple outward path: lib · sweep orchestrator · Action — not Action implementation).
 */

const {
  SweepOrchestrator,
  runSweepFromCommand,
  SECTION_TITLE,
  buildZeroBalanceMessage,
  buildRequestedZeroAmountMessage,
} = require('../soa/sweepOrchestratorService');
const { formatAmountHuman } = require('../soa/lib/formatAmountHuman');
const { sweepCommandFromEnv } = require('../soa/sweepCommand');

class SweepToParentAction {
  /**
   * @param {import('../CapybaraRouter')} router
   * @param {object} options
   */
  constructor(router, options = {}) {
    this.router = router;
    this._options = options;
    this.walletName = options.walletName;
    this.amountHuman = options.amountHuman;
    this.logDir = options.logDir;
    this.logger = router.logger;
    this.journalStore =
      options.journalStore !== undefined
        ? options.journalStore
        : router.journalStore ?? null;
    this._orchestrator = new SweepOrchestrator(router, {
      walletName: options.walletName,
      amountHuman: options.amountHuman,
      logDir: options.logDir,
      journalStore: this.journalStore,
    });
  }

  async execute() {
    const command = this._options.command
      ? { ...this._options.command }
      : sweepCommandFromEnv({
          CAPYBARA_WALLET: this.walletName,
          CAPYBARA_AMOUNT: this.amountHuman,
          ...(this._options.env || {}),
        });
    return runSweepFromCommand({
      command,
      router: this.router,
      journalStore: this.journalStore,
      logDir: this.logDir,
    });
  }

  async runCore() {
    return this._orchestrator.run();
  }
}

module.exports = SweepToParentAction;
module.exports.SECTION_TITLE = SECTION_TITLE;
module.exports.formatAmountHuman = formatAmountHuman;
module.exports.buildZeroBalanceMessage = buildZeroBalanceMessage;
module.exports.buildRequestedZeroAmountMessage = buildRequestedZeroAmountMessage;
module.exports.ZERO_BALANCE_MESSAGE = buildZeroBalanceMessage('CAPY');