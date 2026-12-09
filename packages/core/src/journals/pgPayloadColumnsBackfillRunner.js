'use strict';

/**
 * Soft≠Live JNORM-14 — PG-resident backfill: non-null `payload` → empty inventory columns.
 * Soft≠Live · ≠ invent Live PG backfill Pass / REQ-16 Done Soft≠Live.
 */

const { JOURNAL_TABLES } = require('./PostgresJournalStore');
const {
  buildNormalizedColumns,
  buildAttrsResidual,
  ACTIVITY_FLAT_PAYLOAD_KEYS,
} = require('./remigrateNormalizedRunner');

const KINDS = Object.freeze(['activity', 'debt', 'advance']);

/** @type {Readonly<Record<'activity'|'debt'|'advance', readonly string[]>>} */
const INVENTORY_COLUMNS_BY_KIND = Object.freeze({
  activity: Object.freeze([
    'entry_type',
    'recorded_at',
    'user_id',
    'family_id',
    'amount_raw',
    'amount_human',
    'from_addr',
    'to_addr',
    'tx_hash',
    'block',
    'submission_id',
    'attrs',
  ]),
  debt: Object.freeze([
    'entry_type',
    'recorded_at',
    'user_id',
    'family_id',
    'debt_id',
    'amount_raw',
    'remainder_before',
    'remainder_after',
    'tx_hash',
    'comment',
    'operation_id',
    'scope_chain_id',
    'scope_token',
    'scope_pool',
    'attrs',
  ]),
  advance: Object.freeze([
    'entry_type',
    'recorded_at',
    'user_id',
    'family_id',
    'advance_id',
    'amount_raw',
    'remainder_before',
    'remainder_after',
    'tx_hash',
    'comment',
    'operation_id',
    'scope_chain_id',
    'scope_token',
    'scope_pool',
    'attrs',
  ]),
});

/**
 * @param {unknown} value
 * @returns {boolean}
 */
function isInventoryEmpty(value) {
  if (value == null) return true;
  if (typeof value === 'string' && value.trim() === '') return true;
  if (typeof value === 'object' && !Array.isArray(value)) {
    return Object.keys(value).length === 0;
  }
  return false;
}

/**
 * @param {object} row
 * @param {'activity'|'debt'|'advance'} kind
 * @returns {boolean}
 */
function rowHasPayload(row) {
  return row?.payload != null && typeof row.payload === 'object';
}

/**
 * @param {object} row
 * @param {'activity'|'debt'|'advance'} kind
 * @returns {boolean}
 */
function rowNeedsBackfill(row, kind) {
  if (!rowHasPayload(row)) return false;
  const cols = INVENTORY_COLUMNS_BY_KIND[kind] || [];
  return cols.some((col) => isInventoryEmpty(row[col]));
}

/**
 * @param {object} row
 * @param {'activity'|'debt'|'advance'} kind
 * @returns {boolean}
 */
function rowOrphanEmpty(row, kind) {
  if (rowHasPayload(row)) return false;
  const cols = INVENTORY_COLUMNS_BY_KIND[kind] || [];
  return cols.some((col) => isInventoryEmpty(row[col]));
}

/**
 * @param {object} row
 * @param {'activity'|'debt'|'advance'} kind
 * @returns {Record<string, unknown>|null}
 */
function buildBackfillPatch(row, kind) {
  if (!rowHasPayload(row)) return null;
  const payload = row.payload;
  const bind = {
    user_id: row.user_id != null && String(row.user_id).trim() ? row.user_id : null,
    family_id:
      row.family_id != null && String(row.family_id).trim() ? row.family_id : null,
  };
  const mapped = buildNormalizedColumns({
    kind,
    payload,
    mode: row.mode,
    bind,
  });
  /** @type {Record<string, unknown>} */
  const patch = {};
  const inventory = INVENTORY_COLUMNS_BY_KIND[kind] || [];
  for (const col of inventory) {
    if (!isInventoryEmpty(row[col])) continue;
    const next = mapped[col];
    if (col === 'attrs') {
      if (next != null && !isInventoryEmpty(next)) {
        patch[col] = next;
      }
      continue;
    }
    if (next != null && next !== '') {
      patch[col] = next;
    }
  }
  return Object.keys(patch).length > 0 ? patch : null;
}

/**
 * Residual payload keys expected in attrs but missing after map Soft≠Live.
 * @param {{ kind: 'activity'|'debt'|'advance', payload: object, attrs: object|null }} args
 * @returns {string[]}
 */
function residualKeysMissingFromAttrs(args) {
  const { kind, payload, attrs } = args;
  if (!payload || typeof payload !== 'object') return [];
  const attrsObj = attrs && typeof attrs === 'object' ? attrs : {};
  const missing = [];
  if (kind === 'activity') {
    for (const key of Object.keys(payload)) {
      if (ACTIVITY_FLAT_PAYLOAD_KEYS.has(key)) continue;
      if (payload[key] == null) continue;
      if (Object.prototype.hasOwnProperty.call(attrsObj, key)) continue;
      missing.push(key);
    }
    return missing;
  }
  const expected = buildAttrsResidual({ kind, payload });
  if (!expected || typeof expected !== 'object') return [];
  for (const key of Object.keys(expected)) {
    if (!Object.prototype.hasOwnProperty.call(attrsObj, key)) {
      missing.push(key);
    }
  }
  return missing;
}

/**
 * @param {object} row
 * @param {'activity'|'debt'|'advance'} kind
 * @returns {string[]}
 */
function attrsMissKeysForRow(row, kind) {
  if (!rowHasPayload(row)) return [];
  const patch = buildBackfillPatch(row, kind);
  const attrs = patch?.attrs ?? row.attrs ?? null;
  return residualKeysMissingFromAttrs({
    kind,
    payload: row.payload,
    attrs: attrs && typeof attrs === 'object' ? attrs : null,
  });
}

/**
 * @param {object} store — PostgresJournalStore-like (`_client.from`, `updateNormalizedColumns`)
 * @param {'activity'|'debt'|'advance'} kind
 * @param {number} pageSize
 */
async function fetchPage(store, kind, offset, pageSize) {
  const table = JOURNAL_TABLES[kind];
  const { data, error } = await store._client
    .from(table)
    .select('*')
    .range(offset, offset + pageSize - 1);
  if (error) {
    const err = new Error(error.message || `${table} backfill read failed Soft`);
    err.code = 'EJOURNAL_READ_FAILED';
    throw err;
  }
  return data || [];
}

/**
 * @param {{
 *   store: object,
 *   kinds?: Array<'activity'|'debt'|'advance'>,
 *   dryRun?: boolean,
 *   pageSize?: number,
 *   sampleLimit?: number,
 * }} opts
 */
async function runPgPayloadColumnsBackfill(opts) {
  const store = opts?.store;
  if (!store || typeof store.updateNormalizedColumns !== 'function') {
    const err = new Error('runPgPayloadColumnsBackfill requires PostgresJournalStore');
    err.code = 'EJOURNAL_CLIENT_REQUIRED';
    throw err;
  }
  const kinds = opts?.kinds?.length ? opts.kinds : [...KINDS];
  const dryRun = opts?.dryRun !== false;
  const pageSize = opts?.pageSize || 500;
  const sampleLimit = opts?.sampleLimit ?? 5;

  /** @type {Record<string, number>} */
  const stats = {
    scanned: 0,
    eligible: 0,
    patched: 0,
    orphan_empty: 0,
    attrs_miss_rows: 0,
    inventory_empty_before: 0,
    inventory_empty_after: 0,
  };
  /** @type {Array<object>} */
  const samples = [];

  for (const kind of kinds) {
    let offset = 0;
    for (;;) {
      const page = await fetchPage(store, kind, offset, pageSize);
      if (page.length === 0) break;
      for (const row of page) {
        stats.scanned += 1;
        if (rowOrphanEmpty(row, kind)) {
          stats.orphan_empty += 1;
        }
        if (!rowNeedsBackfill(row, kind)) continue;
        stats.eligible += 1;
        const emptyBefore = (INVENTORY_COLUMNS_BY_KIND[kind] || []).filter((c) =>
          isInventoryEmpty(row[c]),
        ).length;
        stats.inventory_empty_before += emptyBefore;

        const patch = buildBackfillPatch(row, kind);
        const miss = attrsMissKeysForRow(row, kind);
        if (miss.length > 0) stats.attrs_miss_rows += 1;

        if (patch) {
          if (!dryRun) {
            await store.updateNormalizedColumns({
              kind,
              id: row.id,
              columns: patch,
            });
          }
          stats.patched += 1;
          if (samples.length < sampleLimit) {
            samples.push({
              kind,
              id: row.id,
              patchKeys: Object.keys(patch),
              attrs_miss: miss,
              dryRun,
            });
          }
          const emptyAfter = emptyBefore - Object.keys(patch).length;
          stats.inventory_empty_after += Math.max(0, emptyAfter);
        } else {
          stats.inventory_empty_after += emptyBefore;
        }
      }
      if (page.length < pageSize) break;
      offset += pageSize;
    }
  }

  return {
    dryRun,
    stats,
    samples,
    honesty: {
      livePgBackfillPassAbsent: true,
      req16DoneInventForbidden: true,
    },
  };
}

module.exports = {
  INVENTORY_COLUMNS_BY_KIND,
  KINDS,
  isInventoryEmpty,
  rowNeedsBackfill,
  rowOrphanEmpty,
  buildBackfillPatch,
  residualKeysMissingFromAttrs,
  attrsMissKeysForRow,
  runPgPayloadColumnsBackfill,
};