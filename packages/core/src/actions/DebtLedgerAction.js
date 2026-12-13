'use strict';

/**
 * Thin action 6 client — maps env/options → SOA debt orchestrator (SOA-10 · AC-D04).
 */

const {
  LEDGER_OPS,
  EXIT_SUCCESS,
  EXIT_VALIDATION,
  EXIT_CANCEL,
  EXIT_PENDING,
  exitCodeForDebtError,
  validationError,
  pendingError,
  DebtLedgerOrchestrator,
  runDebtLedgerOpFromCommand,
} = require('../soa/debtLedgerOrchestratorService');
const { debtLedgerCommandFromEnv } = require('../soa/debtLedgerCommand');

class DebtLedgerAction {
  /**
   * @param {object} router
   * @param {object} [options]
   */
  constructor(router, options = {}) {
    this.router = router;
    this._options = options;
    this._orchestrator = new DebtLedgerOrchestrator(router, options);
  }

  /** @returns {DebtLedgerOrchestrator} */
  _orch() {
    return this._orchestrator;
  }

  async execute() {
    const command = this._options.command
      ? { ...this._options.command }
      : debtLedgerCommandFromEnv(this._options.env || {});
    if (!command.op) {
      command.op = String(this._options.env?.CAPYBARA_DEBT_OP ?? '').trim();
    }
    return runDebtLedgerOpFromCommand({
      command,
      router: this.router,
      journalStore: this._options.journalStore ?? null,
      debtRoot: this._options.debtRoot,
      limitsPath: this._options.limitsPath,
      decimals: this._options.decimals ?? null,
      now: this._options.now,
      confirmFn: this._options.confirmFn,
      isTty: this._options.isTty,
      balanceFn: this._options.balanceFn,
      transferFn: this._options.transferFn,
      receiptFn: this._options.receiptFn,
      afterPending: this._options.afterPending,
    });
  }

  scope() {
    return this._orch().scope();
  }

  childName() {
    return this._orch().childName();
  }

  async tokenDecimals() {
    return this._orch().tokenDecimals();
  }

  async prepareJournal(child) {
    return this._orch().prepareJournal(child);
  }

  async appendDebt(params) {
    return this._orch().appendDebt(params);
  }

  async optionalHumanRaw() {
    return this._orch().optionalHumanRaw();
  }

  async portionFrom(remainder) {
    return this._orch().portionFrom(remainder);
  }

  async scaledLimits(child) {
    return this._orch().scaledLimits(child);
  }

  requireReason() {
    return this._orch().requireReason();
  }

  requireDebtId() {
    return this._orch().requireDebtId();
  }

  async eventsFor(child) {
    return this._orch().eventsFor(child);
  }

  async confirmMutation(preview) {
    return this._orch().confirmMutation(preview);
  }

  journalFile(child) {
    return this._orch().journalFile(child);
  }

  cardFor(events, debtId, decimals) {
    return this._orch().cardFor(events, debtId, decimals);
  }

  async summary() {
    return this._orch().summary();
  }

  async show() {
    return this._orch().show();
  }

  async create() {
    return this._orch().create();
  }

  async forgive() {
    return this._orch().forgive();
  }

  async setDue() {
    return this._orch().setDue();
  }

  async fine() {
    return this._orch().fine();
  }

  async cancelFine() {
    return this._orch().cancelFine();
  }

  async repay() {
    return this._orch().repay();
  }

  async reconcile() {
    return this._orch().reconcile();
  }

  async sanctionAdd() {
    return this._orch().sanctionAdd();
  }

  async sanctionCancel() {
    return this._orch().sanctionCancel();
  }

  async resolveClosure() {
    return this._orch().resolveClosure();
  }
}

module.exports = {
  LEDGER_OPS,
  EXIT_SUCCESS,
  EXIT_VALIDATION,
  EXIT_CANCEL,
  EXIT_PENDING,
  DebtLedgerAction,
  exitCodeForDebtError,
  validationError,
  pendingError,
};