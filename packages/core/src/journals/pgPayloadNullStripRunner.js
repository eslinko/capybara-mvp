'use strict';

/**
 * Soft≠Live JNORM-17 — SET payload = NULL when inventory filled + attrs-miss gate passes.
 * Soft≠Live · ≠ invent Live strip Pass / DROP Done / REQ-16 Done Soft≠Live.
 */

const { JOURNAL_TABLES } = require('./PostgresJournalStore');
const {
  INVENTORY_COLUMNS_BY_KIND,
  KINDS,
  isInventoryEmpty,
  rowOrphanEmpty,
  attrsMissKeysForRow,
} = require('./pgPayloadColumnsBackfillRunner');

/**
 * @param {object} row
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
function rowInventoryFilled(row, kind) {
  const cols = INVENTORY_COLUMNS_BY_KIND[kind] || [];
  return cols.every((col) => !isInventoryEmpty(row[col]));
}

/**
 * @param {object} row
 * @param {'activity'|'debt'|'advance'} kind
 * @returns {{ eligible: boolean, reason: string, attrs_miss: string[] }}
 */
function classifyStripRow(row, kind) {
  if (rowOrphanEmpty(row, kind)) {
    return { eligible: false, reason: 'orphan_empty', attrs_miss: [] };
  }
  if (!rowHasPayload(row)) {
    return { eligible: false, reason: 'payload_already_null', attrs_miss: [] };
  }
  if (!rowInventoryFilled(row, kind)) {
    return { eligible: false, reason: 'inventory_incomplete', attrs_miss: [] };
  }
  const miss = attrsMissKeysForRow(row, kind);
  if (miss.length > 0) {
    return { eligible: false, reason: 'attrs_miss', attrs_miss: miss };
  }
  return { eligible: true, reason: 'eligible', attrs_miss: [] };
}

/**
 * @param {object} store
 * @param {'activity'|'debt'|'advance'} kind
 * @param {number} offset
 * @param {number} pageSize
 */
async function fetchPage(store, kind, offset, pageSize) {
  const table = JOURNAL_TABLES[kind];
  const { data, error } = await store._client
    .from(table)
    .select('*')
    .range(offset, offset + pageSize - 1);
  if (error) {
    const err = new Error(error.message || `${table} strip read failed Soft`);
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
async function runPgPayloadNullStrip(opts) {
  const store = opts?.store;
  if (!store || typeof store.updateNormalizedColumns !== 'function') {
    const err = new Error('runPgPayloadNullStrip requires PostgresJournalStore');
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
    stripped: 0,
    blocked_inventory: 0,
    blocked_attrs_miss: 0,
    orphan_empty: 0,
    payload_already_null: 0,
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
        const decision = classifyStripRow(row, kind);
        if (decision.reason === 'orphan_empty') stats.orphan_empty += 1;
        if (decision.reason === 'payload_already_null') {
          stats.payload_already_null += 1;
          continue;
        }
        if (decision.reason === 'inventory_incomplete') {
          stats.blocked_inventory += 1;
          continue;
        }
        if (decision.reason === 'attrs_miss') {
          stats.blocked_attrs_miss += 1;
          continue;
        }
        if (!decision.eligible) continue;

        stats.eligible += 1;
        if (!dryRun) {
          await store.updateNormalizedColumns({
            kind,
            id: row.id,
            columns: { payload: null },
          });
        }
        stats.stripped += 1;
        if (samples.length < sampleLimit) {
          samples.push({
            kind,
            id: row.id,
            dryRun,
          });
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
      liveStripPassAbsent: true,
      dropDoneInventForbidden: true,
      req16DoneInventForbidden: true,
      jnorm18AttrRowTableSoftDependency: true,
    },
  };
}

module.exports = {
  rowHasPayload,
  rowInventoryFilled,
  classifyStripRow,
  runPgPayloadNullStrip,
};