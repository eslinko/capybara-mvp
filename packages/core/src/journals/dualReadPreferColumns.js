'use strict';

/**
 * Soft≠Live JNORM-04 — dual-READ prefer normalized columns Soft.
 * Soft dual-read OK Soft · Soft dual-write forever Forbidden Soft.
 * Soft≠Live ≠ invent Live Pass / DROP / REQ-16 Done Soft.
 */

const { payloadFromRow } = require('./journalListFilter');

/**
 * Soft Present Soft check Soft for Soft useful Soft normalized Soft columnar Soft field Soft.
 * @param {unknown} v
 * @returns {boolean}
 */
function isPresentSoft(v) {
  if (v == null) return false;
  if (typeof v === 'string') return v.trim() !== '';
  return true;
}

/**
 * Soft whether Soft row Soft has Soft useful Soft normalized Soft columns Soft Present Soft.
 * Soft≠Live Soft: Soft user_id Soft | Soft entry_type Soft | Soft recorded_at Soft.
 * @param {object|null|undefined} row
 * @returns {boolean}
 */
function hasUsefulNormalizedColumns(row) {
  if (!row || typeof row !== 'object') return false;
  return (
    isPresentSoft(row.user_id) ||
    isPresentSoft(row.entry_type) ||
    isPresentSoft(row.recorded_at)
  );
}

/**
 * Soft prefer Soft columnar Soft Soft≠Live Soft when Soft Present Soft;
 * Soft else Soft dual-READ Soft fallback Soft to Soft payloadFromRow Soft.
 * @param {object|null|undefined} row
 * @returns {object|undefined}
 */
function payloadPreferNormalizedColumns(row) {
  if (!hasUsefulNormalizedColumns(row)) {
    return payloadFromRow(row);
  }
  const base = payloadFromRow(row);
  const payload =
    base && typeof base === 'object' ? { ...base } : {};
  /** Soft preferred Soft columnar Soft Soft≠Live Soft (overlay Soft on Soft blob Soft). */
  if (isPresentSoft(row.user_id)) payload.user_id = row.user_id;
  if (isPresentSoft(row.family_id)) payload.family_id = row.family_id;
  if (isPresentSoft(row.entry_type)) payload.entry_type = row.entry_type;
  if (isPresentSoft(row.recorded_at)) payload.recorded_at = row.recorded_at;
  if (isPresentSoft(row.amount)) payload.amount = row.amount;
  if (isPresentSoft(row.currency)) payload.currency = row.currency;
  return payload;
}

/**
 * Soft forbid Soft dual-write Soft forever Soft Soft≠Live Soft.
 * Soft Soft blobPrimary Soft + Soft columnPrimary Soft + Soft forever Soft → Soft throw Soft.
 * @param {{ blobPrimary?: boolean, columnPrimary?: boolean, forever?: boolean }|null|undefined} writerFlags
 * @returns {{ ok: true }}
 */
function assertNoDualWriteForever(writerFlags) {
  const flags = writerFlags && typeof writerFlags === 'object' ? writerFlags : {};
  if (
    flags.blobPrimary === true &&
    flags.columnPrimary === true &&
    flags.forever === true
  ) {
    const err = new Error(
      'dual-write forever Forbidden Soft≠Live Soft (EDUAL_WRITE_FOREVER_FORBIDDEN)',
    );
    err.code = 'EDUAL_WRITE_FOREVER_FORBIDDEN';
    throw err;
  }
  return { ok: true };
}

module.exports = {
  payloadPreferNormalizedColumns,
  assertNoDualWriteForever,
  hasUsefulNormalizedColumns,
};
