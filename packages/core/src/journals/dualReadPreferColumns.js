'use strict';

/**
 * Soft≠Live JNORM-04 / JNORM-11 — dual-READ prefer normalized columns Soft.
 * Soft dual-read OK Soft · Soft dual-write forever Forbidden Soft.
 * Soft≠Live ≠ invent Live Pass / DROP / REQ-16 Done Soft.
 */

const { payloadFromRow } = require('./journalListFilter');
const { resolveEntryAttrsOverlay } = require('./journalEntryAttrs');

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
 * Soft≠Live Soft write Soft FailClosed Soft: Soft user_id Soft | Soft entry_type Soft | Soft recorded_at Soft.
 * Soft≠Live Soft: Soft amount_raw Soft alone Soft ≠ Soft columns-primary Soft write Soft (JNORM-10 Soft).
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
 * Soft≠Live JNORM-11 Soft: Soft synthesize Soft amounts.amount Soft from Soft amount_raw Soft
 * Soft + Soft type Soft from Soft entry_type Soft + Soft merge Soft attrs Soft when Soft blob Soft thin Soft.
 * @param {object|null|undefined} row
 * @returns {object|undefined}
 */
function payloadPreferNormalizedColumns(row) {
  const hasAmountRaw = isPresentSoft(row?.amount_raw);
  if (!hasUsefulNormalizedColumns(row) && !hasAmountRaw) {
    return payloadFromRow(row);
  }
  const base = payloadFromRow(row);
  const payload =
    base && typeof base === 'object' ? { ...base } : {};

  const attrsOverlay = resolveEntryAttrsOverlay(row);
  if (attrsOverlay) Object.assign(payload, attrsOverlay);

  /** Soft preferred Soft columnar Soft Soft≠Live Soft (overlay Soft on Soft blob Soft). */
  if (isPresentSoft(row.user_id)) payload.user_id = row.user_id;
  if (isPresentSoft(row.family_id)) payload.family_id = row.family_id;
  if (isPresentSoft(row.entry_type)) {
    payload.entry_type = row.entry_type;
    if (payload.type == null) payload.type = row.entry_type;
  }
  if (isPresentSoft(row.recorded_at)) {
    payload.recorded_at = row.recorded_at;
    const timestamps =
      payload.timestamps && typeof payload.timestamps === 'object'
        ? { ...payload.timestamps }
        : {};
    if (timestamps.recorded_at == null) {
      timestamps.recorded_at = row.recorded_at;
    }
    payload.timestamps = timestamps;
  }
  if (isPresentSoft(row.amount)) payload.amount = row.amount;
  if (isPresentSoft(row.currency)) payload.currency = row.currency;
  if (isPresentSoft(row.amount_raw)) {
    payload.amount_raw = row.amount_raw;
    const amounts =
      payload.amounts && typeof payload.amounts === 'object'
        ? { ...payload.amounts }
        : {};
    if (amounts.amount == null) {
      amounts.amount = String(row.amount_raw);
    }
    payload.amounts = amounts;
  }
  if (isPresentSoft(row.debt_id) && payload.debt_id == null) {
    payload.debt_id = row.debt_id;
  }
  if (isPresentSoft(row.advance_id) && payload.advance_id == null) {
    payload.advance_id = row.advance_id;
  }
  if (isPresentSoft(row.comment) && payload.comment == null) {
    payload.comment = row.comment;
  }
  if (isPresentSoft(row.tx_hash) && payload.tx_hash == null) {
    payload.tx_hash = row.tx_hash;
  }
  if (
    (row.entry_type === 'day' || row.entry_type === 'payment') &&
    payload.date == null &&
    isPresentSoft(row.recorded_at)
  ) {
    const d = String(row.recorded_at);
    if (/^\d{4}-\d{2}-\d{2}/.test(d)) {
      payload.date = d.slice(0, 10);
    }
  }
  if (
    row.entry_type === 'payment' &&
    payload.paid_total == null &&
    isPresentSoft(row.amount_raw)
  ) {
    payload.paid_total = String(row.amount_raw);
  }
  if (
    row.entry_type === 'day' &&
    payload.actual == null &&
    isPresentSoft(row.amount_raw)
  ) {
    payload.actual = String(row.amount_raw);
  }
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

/**
 * Soft≠Live JNORM-17 / arch-05 — row corpus has no payload blob; dual-read is column-only Soft.
 * @param {object|null|undefined} row
 * @returns {boolean}
 */
function corpusPayloadNullSoft(row) {
  return row?.payload == null;
}

module.exports = {
  payloadPreferNormalizedColumns,
  assertNoDualWriteForever,
  hasUsefulNormalizedColumns,
  corpusPayloadNullSoft,
};
