'use strict';

/**
 * Soft≠Live JCUT-01 / JNORM-03 — filter journal rows by mode + user_id column
 * Soft (preferred Soft) Soft or Soft payload Soft child/wallet Soft Soft≠Live Soft.
 * Soft≠Live ≠ invent Live Pass / REQ-16 Done Soft.
 * @param {unknown} rowMode
 * @param {object|null|undefined} payload
 * @param {{ mode?: unknown, child?: unknown, user_id?: unknown, family_id?: unknown }|null|undefined} filter
 * @param {{ user_id?: unknown, family_id?: unknown }|null|undefined} [row]
 * @returns {boolean}
 */
function matchJournalListFilter(rowMode, payload, filter, row = null) {
  if (!filter || typeof filter !== 'object') {
    return true;
  }
  if (filter.mode != null && String(filter.mode).trim() !== '') {
    if (String(rowMode) !== String(filter.mode).trim()) {
      return false;
    }
  }
  if (filter.user_id != null && String(filter.user_id).trim() !== '') {
    const want = String(filter.user_id).trim();
    const got = String(row?.user_id ?? '').trim();
    if (got !== want) {
      return false;
    }
  }
  if (filter.family_id != null && String(filter.family_id).trim() !== '') {
    const want = String(filter.family_id).trim();
    const got = String(row?.family_id ?? '').trim();
    if (got !== want) {
      return false;
    }
  }
  if (filter.child != null && String(filter.child).trim() !== '') {
    const want = String(filter.child).trim().toLowerCase();
    const got = String(payload?.child ?? payload?.wallet ?? '')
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
