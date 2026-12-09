'use strict';

/**
 * @param {unknown} value
 * @returns {string}
 */
function normalizeChildToken(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase();
}

/**
 * Soft≠Live JNORM-16 — child/wallet without relying on blob only.
 * Order: payload.child|wallet · row.attrs.child|wallet · (addr map elsewhere).
 * @param {object|null|undefined} payload
 * @param {object|null|undefined} row
 * @returns {string}
 */
function childTokenFromPayloadOrRow(payload, row) {
  const fromPayload = normalizeChildToken(payload?.child ?? payload?.wallet);
  if (fromPayload) {
    return fromPayload;
  }
  const attrs = row?.attrs;
  if (attrs && typeof attrs === 'object' && !Array.isArray(attrs)) {
    const fromAttrs = normalizeChildToken(attrs.child ?? attrs.wallet);
    if (fromAttrs) {
      return fromAttrs;
    }
  }
  return '';
}

/**
 * Soft≠Live JNORM-16 — filter.child via from_addr/to_addr + membership address map.
 * @param {string} wantChild normalized wallet key
 * @param {object|null|undefined} row
 * @param {Record<string, string>|null|undefined} addressMap
 * @returns {boolean}
 */
function childMatchesViaAddressMap(wantChild, row, addressMap) {
  if (!wantChild || !row || typeof row !== 'object' || !addressMap) {
    return false;
  }
  const mapped = addressMap[wantChild];
  if (!mapped) {
    return false;
  }
  const wantAddr = normalizeChildToken(mapped);
  const from = normalizeChildToken(row.from_addr);
  const to = normalizeChildToken(row.to_addr);
  return (from && from === wantAddr) || (to && to === wantAddr);
}

/**
 * Soft≠Live JCUT-01 / JNORM-03 / JNORM-16 — filter by mode + user_id column + child without blob-only.
 * Child-filter SSOT Soft≠Live: attrs/payload tokens · fallback address-map on from_addr/to_addr Soft≠Live.
 * Prefer filter.user_id for column-only bind when child→user mapping is enough Soft≠Live.
 * Soft≠Live ≠ invent Live Pass / REQ-16 Done Soft.
 * @param {unknown} rowMode
 * @param {object|null|undefined} payload
 * @param {{ mode?: unknown, child?: unknown, user_id?: unknown, family_id?: unknown }|null|undefined} filter
 * @param {object|null|undefined} [row]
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
    const want = normalizeChildToken(filter.child);
    let got = childTokenFromPayloadOrRow(payload, row);
    if (!got && row) {
      const { resolveAddressMap } = require('./remigrateNormalizedRunner');
      if (childMatchesViaAddressMap(want, row, resolveAddressMap())) {
        got = want;
      }
    }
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
  normalizeChildToken,
  childTokenFromPayloadOrRow,
  childMatchesViaAddressMap,
};
