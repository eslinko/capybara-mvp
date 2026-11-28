'use strict';

/**
 * Soft≠Live JCUT-03 — idempotent journal row id for NDJSON import.
 * Soft helper ≠ invent Live Pass / REQ-14 Done (Live apply → JCUT-05).
 * Arch: 02-import-contracts Q3 · U1.
 */

const crypto = require('crypto');

/**
 * @param {unknown} value
 * @returns {string}
 */
function stablePart(value) {
  if (value == null) return '';
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }
  return canonicalJson(value);
}

/**
 * @param {unknown} value
 * @returns {string}
 */
function canonicalJson(value) {
  return JSON.stringify(sortKeysDeep(value));
}

/**
 * @param {unknown} value
 * @returns {unknown}
 */
function sortKeysDeep(value) {
  if (Array.isArray(value)) {
    return value.map(sortKeysDeep);
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const key of Object.keys(value).sort()) {
      out[key] = sortKeysDeep(value[key]);
    }
    return out;
  }
  return value;
}

/**
 * @param {string} material
 * @returns {string}
 */
function sha256hex(material) {
  return crypto.createHash('sha256').update(material, 'utf8').digest('hex');
}

/**
 * Key-field material by type (arch examples + common wallet types).
 * @param {object} payload
 * @returns {string|null} null → JSON fallback
 */
function keyFieldsMaterial(payload) {
  const type = typeof payload?.type === 'string' ? payload.type.trim() : '';
  if (!type) return null;

  if (type === 'payment') {
    return [
      type,
      stablePart(payload.date),
      stablePart(payload.txHash),
      stablePart(payload.paid_total),
    ].join('|');
  }
  if (type === 'day') {
    return [
      type,
      stablePart(payload.date),
      stablePart(payload.expected),
      stablePart(payload.actual),
      stablePart(payload.owed),
    ].join('|');
  }
  if (type === 'sweep' || type === 'charge' || type === 'payout') {
    return [
      type,
      stablePart(payload.date ?? payload.timestamp),
      stablePart(payload.txHash),
      stablePart(payload.amount ?? payload.paid_total),
    ].join('|');
  }
  if (type.startsWith('activity_')) {
    return [
      type,
      stablePart(payload.date ?? payload.timestamp),
      stablePart(payload.submission_id ?? payload.id),
    ].join('|');
  }
  // debt/advance without event_id: sparse → JSON fallback
  if (
    type === 'create' ||
    type === 'repay' ||
    type === 'fine' ||
    type === 'forgive' ||
    type === 'issue' ||
    type === 'settle'
  ) {
    return null;
  }
  return null;
}

/**
 * Resolve durable SoT id for one NDJSON payload line.
 * @param {object} payload
 * @param {{ wallet?: string, mode?: string }} [ctx]
 * @returns {string}
 */
function resolveIdempotentJournalId(payload, ctx = {}) {
  if (!payload || typeof payload !== 'object') {
    const err = new Error('import journal payload object required');
    err.code = 'EJOURNAL_BAD_PAYLOAD';
    throw err;
  }
  if (typeof payload.event_id === 'string' && payload.event_id.trim()) {
    return payload.event_id.trim();
  }
  if (typeof payload.submission_id === 'string' && payload.submission_id.trim()) {
    return `${payload.submission_id.trim()}:${payload.type || 'entry'}`;
  }

  const wallet = String(
    ctx.wallet ?? payload.wallet ?? payload.child ?? '',
  )
    .trim()
    .toLowerCase();
  const mode = String(ctx.mode ?? payload.mode ?? '').trim();
  const keyMat = keyFieldsMaterial(payload);
  if (keyMat) {
    return sha256hex(`kf:${payload.type}:${wallet}:${mode}:${keyMat}`);
  }
  return sha256hex(`json:${wallet}:${mode}:${canonicalJson(payload)}`);
}

module.exports = {
  resolveIdempotentJournalId,
  canonicalJson,
  keyFieldsMaterial,
  sha256hex,
};
