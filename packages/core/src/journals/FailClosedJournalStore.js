'use strict';

/**
 * Fail-closed journal double when durable journal expected but client/store missing.
 * Soft≠Live JCUT-02: no silent empty `/app/logs` SoT Soft.
 */
class FailClosedJournalStore {
  /**
   * @param {string} [reason]
   */
  constructor(reason) {
    this._reason =
      reason ||
      'Durable journalStore unavailable — production journal path FailClosed Soft';
    /** @type {'fail-closed-journal'} */
    this.kind = 'fail-closed-journal';
  }

  _deny() {
    const err = new Error(this._reason);
    err.code = 'EJOURNAL_STORE_REQUIRED';
    throw err;
  }

  appendActivity() {
    return this._deny();
  }
  appendAdvance() {
    return this._deny();
  }
  appendDebt() {
    return this._deny();
  }
  listAdvancePayloads() {
    return this._deny();
  }
  listDebtPayloads() {
    return this._deny();
  }
  listActivityPayloads() {
    return this._deny();
  }
  listAllowanceLines() {
    return this._deny();
  }
}

/**
 * @param {string} [reason]
 * @returns {never}
 */
function throwJournalStoreRequired(reason) {
  const err = new Error(
    reason ||
      'Durable journalStore unavailable — production journal path FailClosed Soft',
  );
  err.code = 'EJOURNAL_STORE_REQUIRED';
  throw err;
}

module.exports = {
  FailClosedJournalStore,
  throwJournalStoreRequired,
};
