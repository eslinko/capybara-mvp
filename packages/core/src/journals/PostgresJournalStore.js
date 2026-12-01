'use strict';

const crypto = require('crypto');
const { assertJournalMode } = require('./journalMode');
const {
  matchJournalListFilter,
  payloadFromRow,
} = require('./journalListFilter');

const TABLES = Object.freeze({
  activity: 'activity_journal_entries',
  advance: 'advance_journal_entries',
  debt: 'debt_journal_entries',
});

/** PostgREST default page cap Soft — JCUT-06 must page ≤1000 Soft≠Live. */
const LIST_PAGE_SIZE = 1000;

/**
 * Postgres-backed journal store — primary SoT for activity/advance/debt.
 * Soft≠Live: adapter Present ≠ invent REQ-12 Done / Live Pass / REQ-14 Done.
 * Soft residual JCUT-01: filter after select (not Postgres pushdown).
 * Soft JCUT-06: `_listPayloads` pages via `.range` Soft — Soft Done ≠ invent Live Pass.
 */
class PostgresJournalStore {
  /**
   * @param {{ client: { from: Function } }} opts
   */
  constructor(opts) {
    if (!opts || typeof opts.client?.from !== 'function') {
      const err = new Error('PostgresJournalStore requires supabase-js client');
      err.code = 'EJOURNAL_CLIENT_REQUIRED';
      throw err;
    }
    this._client = opts.client;
    /** @type {'postgres-journal'} */
    this.kind = 'postgres-journal';
  }

  /**
   * @param {{ id?: string, mode: unknown, payload: object }} input
   * @returns {Promise<object>}
   */
  appendActivity(input) {
    return this._append(TABLES.activity, input);
  }

  /**
   * @param {{ id?: string, mode: unknown, payload: object }} input
   * @returns {Promise<object>}
   */
  appendAdvance(input) {
    return this._append(TABLES.advance, input);
  }

  /**
   * @param {{ id?: string, mode: unknown, payload: object }} input
   * @returns {Promise<object>}
   */
  appendDebt(input) {
    return this._append(TABLES.debt, input);
  }

  /**
   * Soft≠Live JCUT-01: optional filter by mode + child/wallet Soft.
   * @param {{ mode?: unknown, child?: unknown }|null} [filter]
   * @returns {Promise<object[]>}
   */
  listAdvancePayloads(filter = null) {
    return this._listPayloads(TABLES.advance, 'advance journal list failed', filter);
  }

  /**
   * Soft≠Live JCUT-01: optional filter by mode + child/wallet Soft.
   * @param {{ mode?: unknown, child?: unknown }|null} [filter]
   * @returns {Promise<object[]>}
   */
  listDebtPayloads(filter = null) {
    return this._listPayloads(TABLES.debt, 'debt journal list failed', filter);
  }

  /**
   * Soft≠Live JCUT-01: activity payloads filtered by mode + wallet/child Soft.
   * @param {{ mode?: unknown, child?: unknown }|null} [filter]
   * @returns {Promise<object[]>}
   */
  listActivityPayloads(filter = null) {
    return this._listPayloads(
      TABLES.activity,
      'activity journal list failed',
      filter,
    );
  }

  /**
   * Soft JCUT-06: page `.range` until short page Soft (PostgREST ~1000 cap).
   * Soft residual: in-process filter after fetch Soft (not `.eq` pushdown).
   * Soft≠Live · Soft Done ≠ invent Live Pass / REQ-14 Done.
   * @param {string} table
   * @param {string} failMsg
   * @param {{ mode?: unknown, child?: unknown }|null} filter
   * @returns {Promise<object[]>}
   */
  async _listPayloads(table, failMsg, filter) {
    /** @type {object[]} */
    const pages = [];
    let offset = 0;
    for (;;) {
      const from = offset;
      const to = offset + LIST_PAGE_SIZE - 1;
      const { data, error } = await this._client
        .from(table)
        .select('*')
        .range(from, to);
      if (error) {
        const err = new Error(error.message || failMsg);
        err.code = 'EJOURNAL_READ_FAILED';
        throw err;
      }
      const chunk = data || [];
      pages.push(...chunk);
      if (chunk.length < LIST_PAGE_SIZE) {
        break;
      }
      offset += LIST_PAGE_SIZE;
    }
    const out = [];
    for (const row of pages) {
      if (!matchJournalListFilter(row.mode, row.payload, filter)) {
        continue;
      }
      out.push(payloadFromRow(row));
    }
    return out;
  }

  /**
   * @param {string} table
   * @param {{ id?: string, mode: unknown, payload: object }} input
   * @returns {Promise<object>}
   */
  async _append(table, input) {
    if (!input || !input.payload || typeof input.payload !== 'object') {
      const err = new Error('journal payload object required');
      err.code = 'EJOURNAL_BAD_PAYLOAD';
      throw err;
    }
    const mode = assertJournalMode(input.mode);
    const id =
      typeof input.id === 'string' && input.id.trim()
        ? input.id.trim()
        : `j-${crypto.randomBytes(8).toString('hex')}`;

    const row = {
      id,
      mode,
      payload: input.payload,
    };

    const { data, error } = await this._client
      .from(table)
      .insert(row)
      .select('*')
      .single();

    if (error) {
      const msg = error.message || `${table} insert failed`;
      const pgCode = error.code || error.details || '';
      if (
        pgCode === '23505' ||
        /duplicate|unique|already exists/i.test(String(msg))
      ) {
        const dup = new Error(`journal id already exists: ${id}`);
        dup.code = 'EJOURNAL_DUPLICATE';
        throw dup;
      }
      const err = new Error(msg);
      err.code = 'EJOURNAL_PERSIST_FAILED';
      throw err;
    }
    return {
      id: data.id,
      mode: data.mode,
      payload: data.payload,
      table,
    };
  }
}

module.exports = {
  PostgresJournalStore,
  JOURNAL_TABLES: TABLES,
  LIST_PAGE_SIZE,
};
