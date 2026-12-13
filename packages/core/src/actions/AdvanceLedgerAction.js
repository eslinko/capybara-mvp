'use strict';

/**
 * Thin action 7 client — maps env/options → SOA advance orchestrator (SOA-11 · AC-D04).
 */

const {
  LEDGER_OPS,
  EXIT_VALIDATION,
  EXIT_CANCEL,
  EXIT_PENDING,
  exitCodeForAdvanceError,
  validationError,
  pendingError,
  AdvanceLedgerOrchestrator,
  runAdvanceLedgerOpFromCommand,
} = require('../soa/advanceLedgerOrchestratorService');
const { advanceLedgerCommandFromEnv } = require('../soa/advanceLedgerCommand');

class AdvanceLedgerAction {
  /**
   * @param {object} router
   * @param {object} [options]
   */
  constructor(router, options = {}) {
    this.router = router;
    this._options = options;
    this._orchestrator = new AdvanceLedgerOrchestrator(router, options);
  }

  /** @returns {AdvanceLedgerOrchestrator} */
  _orch() {
    return this._orchestrator;
  }

  async execute() {
    const command = this._options.command
      ? { ...this._options.command }
      : advanceLedgerCommandFromEnv(this._options.env || {});
    if (!command.op) {
      command.op = String(this._options.env?.CAPYBARA_ADVANCE_OP ?? '').trim();
    }
    return runAdvanceLedgerOpFromCommand({
      command,
      router: this.router,
      journalStore: this._options.journalStore ?? null,
      advanceRoot: this._options.advanceRoot,
      limitsPath: this._options.limitsPath,
      decimals: this._options.decimals ?? null,
      confirmFn: this._options.confirmFn,
      isTty: this._options.isTty,
      transferFn: this._options.transferFn,
      balanceFn: this._options.balanceFn,
      readReceiptFn: this._options.readReceiptFn,
    });
  }

  scope() {
    return this._orch().scope();
  }

  isMock() {
    return this._orch().isMock();
  }

  childName() {
    return this._orch().childName();
  }

  journalFile(child) {
    return this._orch().journalFile(child);
  }

  async tokenDecimals() {
    return this._orch().tokenDecimals();
  }

  async eventsFor(child) {
    return this._orch().eventsFor(child);
  }

  async appendAdvance(params) {
    return this._orch().appendAdvance(params);
  }

  advanceIds(events) {
    return this._orch().advanceIds(events);
  }

  cardFor(events, advanceId, decimals) {
    return this._orch().cardFor(events, advanceId, decimals);
  }

  async summary() {
    return this._orch().summary();
  }

  async show() {
    return this._orch().show();
  }

  async confirmMutation(child, display) {
    return this._orch().confirmMutation(child, display);
  }

  async issue() {
    return this._orch().issue();
  }

  async confirmSettle(child, display) {
    return this._orch().confirmSettle(child, display);
  }

  async balanceOf(child) {
    return this._orch().balanceOf(child);
  }

  appendSettle(child, advanceId, type, amount, operationId, txHash, comment) {
    return this._orch().appendSettle(
      child,
      advanceId,
      type,
      amount,
      operationId,
      txHash,
      comment,
    );
  }

  async transferChildToPool(child, amountRaw) {
    return this._orch().transferChildToPool(child, amountRaw);
  }

  async readSettleReceipt(txHash) {
    return this._orch().readSettleReceipt(txHash);
  }

  async finishOpenSettle(child, advanceId, openEvent, comment) {
    return this._orch().finishOpenSettle(child, advanceId, openEvent, comment);
  }

  async settle() {
    return this._orch().settle();
  }

  async preflightEmbedded(child, advanceId, payoutRaw, balanceRaw) {
    return this._orch().preflightEmbedded(child, advanceId, payoutRaw, balanceRaw);
  }

  async settleEmbedded(child, advanceId) {
    return this._orch().settleEmbedded(child, advanceId);
  }

  assertSameChildAndScope(events, advanceId, child) {
    return this._orch().assertSameChildAndScope(events, advanceId, child);
  }

  async commitSettleClawback(child, advanceId, remainder, comment) {
    return this._orch().commitSettleClawback(child, advanceId, remainder, comment);
  }

  async forgive() {
    return this._orch().forgive();
  }

  async transferPoolToChild(child, amountRaw) {
    return this._orch().transferPoolToChild(child, amountRaw);
  }
}

module.exports = {
  AdvanceLedgerAction,
  LEDGER_OPS,
  exitCodeForAdvanceError,
  EXIT_VALIDATION,
  EXIT_CANCEL,
  EXIT_PENDING,
  validationError,
  pendingError,
};