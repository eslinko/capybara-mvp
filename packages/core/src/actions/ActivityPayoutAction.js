'use strict';

/**
 * Thin action 4 client — delegates to SOA activity payout orchestrator (SOA-12 · AC-D04).
 */

const {
  ActivityPayoutOrchestrator,
  runActivityPayoutFromCommand,
  SECTION_TITLE,
  parseActivityPayoutEnv,
  resolveActivityPayoutAmount,
  resolveValidatedBy,
  CHILD_WALLETS,
} = require('../soa/activityPayoutOrchestratorService');
const { activityPayoutCommandFromEnv } = require('../soa/moneyFamilyCommand');

class ActivityPayoutAction {
  /**
   * @param {import('../CapybaraRouter')} router
   * @param {object} [options]
   */
  constructor(router, options = {}) {
    this.router = router;
    this._options = options;
    this.logger = router.logger;
    const fromEnv = options.env ? parseActivityPayoutEnv(options.env) : {};
    this.actor = options.actor !== undefined ? options.actor : null;
    this.journalStore =
      options.journalStore !== undefined
        ? options.journalStore
        : router?.journalStore ?? null;
    this.walletName = options.walletName ?? fromEnv.walletName;
    this.system = options.system ?? fromEnv.system;
    this.level = options.level ?? fromEnv.level;
    this.period = options.period !== undefined ? options.period : fromEnv.period;
    this.subject = options.subject ?? fromEnv.subject;
    this.activityType = options.activityType ?? fromEnv.activityType;
    this.subtype = options.subtype !== undefined ? options.subtype : fromEnv.subtype;
    this.templateId =
      options.templateId !== undefined ? options.templateId : fromEnv.templateId;
    this.metricValue = options.metricValue ?? fromEnv.metricValue;
    this.amountRaw = options.amountRaw !== undefined ? options.amountRaw : fromEnv.amountRaw;
    this.skipPayout =
      options.skipPayout !== undefined ? options.skipPayout : fromEnv.skipPayout;
    this.confirmFn = options.confirmFn;
    this.isTty = options.isTty;
    this.logDir = options.logDir;
    this.catalogPath = options.catalogPath;
    this.transferFn = options.transferFn ?? null;
    this.advanceId = options.advanceId;
    this.advanceRoot = options.advanceRoot;
    this.balanceFn = options.balanceFn;
    this._orchestrator = new ActivityPayoutOrchestrator(router, {
      walletName: this.walletName,
      system: this.system,
      level: this.level,
      period: this.period,
      subject: this.subject,
      activityType: this.activityType,
      subtype: this.subtype,
      templateId: this.templateId,
      metricValue: this.metricValue,
      amountRaw: this.amountRaw,
      skipPayout: this.skipPayout,
      confirmFn: this.confirmFn,
      isTty: this.isTty,
      logDir: this.logDir,
      catalogPath: this.catalogPath,
      transferFn: this.transferFn,
      advanceId: this.advanceId,
      advanceRoot: this.advanceRoot,
      balanceFn: this.balanceFn,
      actor: this.actor,
      journalStore: this.journalStore,
    });
  }

  advanceLedger(child, advanceId) {
    const { AdvanceLedgerAction } = require('./AdvanceLedgerAction');
    return new AdvanceLedgerAction(this.router, {
      advanceRoot: this.advanceRoot,
      decimals: this.payoutDecimals,
      env: {
        CAPYBARA_WALLET: child,
        CAPYBARA_ADVANCE_ID: advanceId,
      },
      balanceFn: this.balanceFn,
      confirmFn: this.confirmFn,
      isTty: this.isTty,
    });
  }

  async childBalanceRaw(child) {
    return this._orchestrator.childBalanceRaw(child);
  }

  async execute() {
    const command = this._options.command
      ? { ...this._options.command }
      : activityPayoutCommandFromEnv(this._options.env || {
          CAPYBARA_WALLET: this.walletName,
          CAPYBARA_SYSTEM: this.system,
          CAPYBARA_LEVEL: this.level,
          CAPYBARA_PERIOD: this.period,
          CAPYBARA_SUBJECT: this.subject,
          CAPYBARA_ACTIVITY_TYPE: this.activityType,
          CAPYBARA_SUBTYPE: this.subtype,
          CAPYBARA_TEMPLATE_ID: this.templateId,
          CAPYBARA_METRIC_VALUE: this.metricValue,
          CAPYBARA_AMOUNT: this.amountRaw,
          CAPYBARA_SKIP_PAYOUT: this.skipPayout ? '1' : undefined,
          CAPYBARA_ADVANCE_ID: this.advanceId,
        });
    return runActivityPayoutFromCommand({
      command,
      router: this.router,
      journalStore: this.journalStore,
      confirmFn: this.confirmFn,
      isTty: this.isTty,
      logDir: this.logDir,
      catalogPath: this.catalogPath,
      transferFn: this.transferFn,
      advanceRoot: this.advanceRoot,
      balanceFn: this.balanceFn,
      actor: this.actor,
      actionOptions: this._options,
    });
  }

  async runCore() {
    return this._orchestrator.run();
  }
}

module.exports = ActivityPayoutAction;
module.exports.SECTION_TITLE = SECTION_TITLE;
module.exports.parseActivityPayoutEnv = parseActivityPayoutEnv;
module.exports.resolveActivityPayoutAmount = resolveActivityPayoutAmount;
module.exports.resolveValidatedBy = resolveValidatedBy;
module.exports.CHILD_WALLETS = CHILD_WALLETS;