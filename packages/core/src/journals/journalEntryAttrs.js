'use strict';

/**
 * Soft≠Live JNORM-18 — jsonb attrs → shared attr-row table.
 * Soft≠Live · ≠ invent Live Pass / DROP attrs Done / REQ-16 Done Soft≠Live.
 */

const KIND_JOURNAL_TABLE = Object.freeze({
  activity: 'activity_journal_entries',
  debt: 'debt_journal_entries',
  advance: 'advance_journal_entries',
});

function rowHasPayload(row) {
  return row?.payload != null && typeof row.payload === 'object';
}

const JOURNAL_ENTRY_ATTRS_TABLE = 'journal_entry_attrs';

const KINDS = Object.freeze(['activity', 'debt', 'advance']);

/**
 * @param {object|null|undefined} attrsObj
 * @returns {Array<{ attr_key: string, attr_value: unknown }>}
 */
function explodeObjectToAttrRows(attrsObj) {
  if (!attrsObj || typeof attrsObj !== 'object' || Array.isArray(attrsObj)) return [];
  return Object.keys(attrsObj)
    .filter((key) => attrsObj[key] != null)
    .map((attr_key) => ({ attr_key, attr_value: attrsObj[attr_key] }));
}

/**
 * Merge jsonb attrs + payload residual keys for explode (AC-AT-02/03).
 * @param {object} row
 * @param {'activity'|'debt'|'advance'} kind
 * @returns {Record<string, unknown>}
 */
function collectAttrsMapForExplode(row, kind) {
  const {
    buildAttrsResidual,
    pickActivityAttrsFallback,
  } = require('./remigrateNormalizedRunner');
  /** @type {Record<string, unknown>} */
  const map = {};
  if (row.attrs && typeof row.attrs === 'object' && !Array.isArray(row.attrs)) {
    Object.assign(map, row.attrs);
  }
  if (!rowHasPayload(row)) return map;

  const fromResidual = buildAttrsResidual({ kind, payload: row.payload });
  if (fromResidual && typeof fromResidual === 'object') {
    for (const [key, val] of Object.entries(fromResidual)) {
      if (!Object.prototype.hasOwnProperty.call(map, key) && val != null) {
        map[key] = val;
      }
    }
  }
  if (kind === 'activity') {
    const fallback = pickActivityAttrsFallback(row.payload);
    if (fallback) {
      for (const [key, val] of Object.entries(fallback)) {
        if (!Object.prototype.hasOwnProperty.call(map, key) && val != null) {
          map[key] = val;
        }
      }
    }
  }
  return map;
}

/**
 * @param {Array<{ attr_key: string, attr_value: unknown }>} rows
 * @returns {Record<string, unknown>}
 */
function assembleAttrsMapFromRows(rows) {
  /** @type {Record<string, unknown>} */
  const map = {};
  if (!Array.isArray(rows)) return map;
  for (const row of rows) {
    if (row?.attr_key != null) map[row.attr_key] = row.attr_value;
  }
  return map;
}

/**
 * Resolve attrs overlay for dual-read (jsonb or pre-assembled row map).
 * @param {object|null|undefined} row
 * @returns {Record<string, unknown>|null}
 */
function resolveEntryAttrsOverlay(row) {
  if (!row || typeof row !== 'object') return null;
  if (row.entry_attrs_map && typeof row.entry_attrs_map === 'object') {
    return row.entry_attrs_map;
  }
  if (row.attrs && typeof row.attrs === 'object' && !Array.isArray(row.attrs)) {
    if (Object.keys(row.attrs).length > 0) return row.attrs;
  }
  return null;
}

async function fetchPage(store, kind, offset, pageSize) {
  const table = KIND_JOURNAL_TABLE[kind];
  const { data, error } = await store._client
    .from(table)
    .select('*')
    .range(offset, offset + pageSize - 1);
  if (error) {
    const err = new Error(error.message || `${table} attr explode read failed Soft`);
    err.code = 'EJOURNAL_READ_FAILED';
    throw err;
  }
  return data || [];
}

/**
 * @param {object} store — PostgresJournalStore-like
 * @param {'activity'|'debt'|'advance'} kind
 * @param {string} entryId
 * @param {Record<string, unknown>} attrsMap
 * @param {{ dryRun?: boolean }} [opts]
 */
/**
 * Batch-load attr rows for list/read hydrate (AC-AT-05 e2e).
 * @param {{ from: Function }} client
 * @param {'activity'|'debt'|'advance'} kind
 * @param {string[]} entryIds
 * @returns {Promise<Map<string, Record<string, unknown>>>}
 */
async function fetchEntryAttrsMapsForKind(client, kind, entryIds) {
  /** @type {Map<string, Record<string, unknown>>} */
  const byEntry = new Map();
  if (!client || typeof client.from !== 'function') return byEntry;
  const ids = [...new Set(entryIds.map((id) => String(id || '').trim()).filter(Boolean))];
  if (ids.length === 0) return byEntry;
  const CHUNK = 200;
  for (let i = 0; i < ids.length; i += CHUNK) {
    const chunk = ids.slice(i, i + CHUNK);
    const { data, error } = await client
      .from(JOURNAL_ENTRY_ATTRS_TABLE)
      .select('entry_id, attr_key, attr_value')
      .eq('journal_kind', kind)
      .in('entry_id', chunk);
    if (error) {
      const err = new Error(error.message || 'journal_entry_attrs batch read failed Soft');
      err.code = 'EJOURNAL_READ_FAILED';
      throw err;
    }
    for (const row of data || []) {
      const eid = String(row.entry_id || '');
      if (!eid) continue;
      if (!byEntry.has(eid)) byEntry.set(eid, {});
      const map = byEntry.get(eid);
      if (row.attr_key != null) map[row.attr_key] = row.attr_value;
    }
  }
  return byEntry;
}

async function upsertJournalEntryAttrs(store, kind, entryId, attrsMap, opts = {}) {
  const dryRun = opts.dryRun === true;
  const rows = explodeObjectToAttrRows(attrsMap);
  if (rows.length === 0) return { upserted: 0, dryRun };
  if (dryRun) return { upserted: rows.length, dryRun: true };
  if (typeof store.replaceJournalEntryAttrs !== 'function') {
    const err = new Error('store.replaceJournalEntryAttrs required Soft≠Live');
    err.code = 'EJOURNAL_CLIENT_REQUIRED';
    throw err;
  }
  await store.replaceJournalEntryAttrs({ kind, entryId, rows });
  return { upserted: rows.length, dryRun: false };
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
async function runPgJournalEntryAttrsExplodeBackfill(opts) {
  const store = opts?.store;
  if (!store || typeof store._client?.from !== 'function') {
    const err = new Error('runPgJournalEntryAttrsExplodeBackfill requires PostgresJournalStore');
    err.code = 'EJOURNAL_CLIENT_REQUIRED';
    throw err;
  }
  const kinds = opts.kinds?.length ? opts.kinds : KINDS;
  const dryRun = opts.dryRun !== false;
  const pageSize = Math.max(1, Math.min(1000, opts.pageSize || 100));
  const sampleLimit = opts.sampleLimit ?? 5;

  /** @type {Record<string, number>} */
  const stats = {
    scanned: 0,
    eligible: 0,
    rows_exploded: 0,
    attrs_miss_hint: 0,
  };
  const samples = [];

  for (const kind of kinds) {
    let offset = 0;
    for (;;) {
      const page = await fetchPage(store, kind, offset, pageSize);
      if (page.length === 0) break;
      for (const row of page) {
        stats.scanned += 1;
        const map = collectAttrsMapForExplode(row, kind);
        const exploded = explodeObjectToAttrRows(map);
        if (exploded.length === 0) {
          const { attrsMissKeysForRow } = require('./pgPayloadColumnsBackfillRunner');
          const miss = attrsMissKeysForRow(row, kind);
          if (miss.length > 0) stats.attrs_miss_hint += 1;
          continue;
        }
        stats.eligible += 1;
        stats.rows_exploded += exploded.length;
        if (!dryRun) {
          await upsertJournalEntryAttrs(store, kind, String(row.id), map, { dryRun: false });
        }
        if (samples.length < sampleLimit) {
          samples.push({
            kind,
            id: row.id,
            keys: exploded.map((r) => r.attr_key),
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
      liveBackfillPassAbsent: true,
      dropAttrsDoneInventForbidden: true,
      req16DoneInventForbidden: true,
    },
  };
}

module.exports = {
  JOURNAL_ENTRY_ATTRS_TABLE,
  KINDS,
  explodeObjectToAttrRows,
  collectAttrsMapForExplode,
  assembleAttrsMapFromRows,
  resolveEntryAttrsOverlay,
  fetchEntryAttrsMapsForKind,
  upsertJournalEntryAttrs,
  runPgJournalEntryAttrsExplodeBackfill,
};