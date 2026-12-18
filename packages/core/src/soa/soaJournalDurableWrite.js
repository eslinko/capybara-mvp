'use strict';

/**
 * SOA-18 (H3) — durable money journal writes use journalStore only; NDJSON is not runtime SoT.
 * Soft≠Live · consume REQ-17 / arch-21 DP-1.
 */

const { throwJournalStoreRequired } = require('../journals/FailClosedJournalStore');

/** @type {true} Demotion contract: runtime typed-ledger SoT = journalStore path only. */
const SOA_H3_JOURNAL_STORE_IS_DURABLE_SOT = true;

/**
 * Fail-closed before sweep/charge (and similar) journal append — no NDJSON fallback (AC-H03).
 * @param {{ appendActivity?: Function } | null | undefined} journalStore
 * @param {{ context?: string }} [opts]
 * @returns {void}
 */
function assertJournalStoreForDurableMoneyWrite(journalStore, opts = {}) {
  if (
    journalStore &&
    typeof journalStore.appendActivity === 'function'
  ) {
    return;
  }
  const ctx = opts.context ? ` (${opts.context})` : '';
  throwJournalStoreRequired(
    `Durable journal write requires journalStore${ctx} — NDJSON is not runtime SoT (SOA-18 H3)`,
  );
}

module.exports = {
  SOA_H3_JOURNAL_STORE_IS_DURABLE_SOT,
  assertJournalStoreForDurableMoneyWrite,
};