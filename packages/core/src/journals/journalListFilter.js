'use strict';

/**
 * Soft≠Live JCUT-01 — filter journal rows by mode + child/wallet from payload.
 * @param {unknown} rowMode
 * @param {object|null|undefined} payload
 * @param {{ mode?: unknown, child?: unknown }|null|undefined} filter
 * @returns {boolean}
 */
function matchJournalListFilter(rowMode, payload, filter) {
  if (!filter || typeof filter !== 'object') {
    return true;
  }
  if (filter.mode != null && String(filter.mode).trim() !== '') {
    if (String(rowMode) !== String(filter.mode).trim()) {
      return false;
    }
  }
  if (filter.child != null && String(filter.child).trim() !== '') {
    const want = String(filter.child).trim().toLowerCase();
    const got = String(
      payload?.child ?? payload?.wallet ?? '',
    )
      .trim()
      .toLowerCase();
    if (got !== want) {
      return false;
    }
  }
  return true;
}

/**
 * @param {object} row
 * @returns {object}
 */
function payloadFromRow(row) {
  if (row && typeof row.payload === 'object' && row.payload) {
    return { ...row.payload };
  }
  return row?.payload;
}

module.exports = {
  matchJournalListFilter,
  payloadFromRow,
};
