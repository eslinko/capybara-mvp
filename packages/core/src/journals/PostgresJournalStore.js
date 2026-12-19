'use strict';

const { assertJournalMode } = require('./journalMode');
const { matchJournalListFilter } = require('./journalListFilter');
const {
  assertNoDualWriteForever,
  hasUsefulNormalizedColumns,
} = require('./dualReadPreferColumns');
const {
  ARCHIVE_LEGACY_JOURNAL_TABLE_NAMES,
} = require('./archiveLegacyJournalTableNames');

/** Runtime SoT entity tables (§4 posting model) — not legacy journal table names. */
const RUNTIME_LEDGER_ENTITY_TABLES = Object.freeze({
  activity: 'allowance_line',
  debt: 'debt_event',
  advance: 'advance',
});

const {
  allowanceLineToDayPayload,
  debtEventRowToJournalPayload,
  advanceRowToJournalEvents,
  matchSection4ChildFilter,
  childWalletFromMembershipId,
} = require('./section4JournalRead');

/**
 * Soft extract Soft user_id Soft Soft≠Live Soft.
 * @param {object} input
 * @returns {string|null}
 */
function extractUserId(input) {
  const raw =
    input?.user_id ?? input?.bind?.user_id ?? input?.columns?.user_id ?? null;
  if (raw == null) return null;
  const s = String(raw).trim();
  return s || null;
}

/**
 * Soft extract Soft family_id Soft Soft≠Live Soft.
 * @param {object} input
 * @returns {string|null}
 */
function extractFamilyId(input) {
  const raw =
    input?.family_id ??
    input?.bind?.family_id ??
    input?.columns?.family_id ??
    null;
  if (raw == null) return null;
  const s = String(raw).trim();
  return s || null;
}

/**
 * Soft≠Live JNORM-10 Soft — resolve payload Soft vs columns-primary Soft.
 * Soft≠Live Soft: payload optional Soft when useful columns Present Soft.
 * Soft dual-write forever Soft FailClosed Soft via assertNoDualWriteForever Soft.
 * @param {object} input
 * @returns {{ payload: object|null, columns: object, hasPayload: boolean }}
 */
/**
 * Route residual attrs jsonb to attr-row table (JNORM-18).
 * @param {object} columns
 * @returns {{ columns: object, attrsForRowTable: Record<string, unknown>|null }}
 */
function routeAttrsJsonbToRowTable(columns) {
  const next = columns && typeof columns === 'object' ? { ...columns } : {};
  let attrsForRowTable = null;
  if (
    next.attrs &&
    typeof next.attrs === 'object' &&
    !Array.isArray(next.attrs) &&
    Object.keys(next.attrs).length > 0
  ) {
    attrsForRowTable = next.attrs;
    next.attrs = null;
  }
  return { columns: next, attrsForRowTable };
}

function resolveColumnsPrimaryWrite(input) {
  const writerFlags =
    input?.writerFlags && typeof input.writerFlags === 'object'
      ? input.writerFlags
      : {
          blobPrimary: input?.blobPrimary === true,
          columnPrimary: input?.columnPrimary === true,
          forever: input?.forever === true,
        };
  assertNoDualWriteForever(writerFlags);

  const columns =
    input?.columns && typeof input.columns === 'object' ? { ...input.columns } : {};
  const hasPayload =
    input?.payload != null && typeof input.payload === 'object';
  const useful = hasUsefulNormalizedColumns({
    ...columns,
    user_id: extractUserId(input) ?? columns.user_id,
    family_id: extractFamilyId(input) ?? columns.family_id,
  });

  if (!hasPayload && !useful) {
    const err = new Error(
      'journal payload object required Soft or columns-primary Soft≠Live Soft',
    );
    err.code = 'EJOURNAL_BAD_PAYLOAD';
    throw err;
  }

  return {
    payload: hasPayload ? input.payload : null,
    columns,
    hasPayload,
  };
}

/**
 * Postgres-backed journal store — primary SoT for activity/advance/debt.
 * Soft≠Live: adapter Present ≠ invent REQ-12 Done / Live Pass / REQ-14 Done.
 * Soft residual JCUT-01: filter after select('*') (not Postgres pushdown).
 * Soft JCUT-06: page `.range` Soft — Soft≠Live ≠ invent Live Pass / REQ-14 Done.
 * Soft JNORM-03 Soft: Soft columnar Soft bind Soft Soft≠Live Soft · Soft Soft FailClosed Soft Soft without Soft Soft user_id Soft Soft on Soft Soft gfl_reality Soft Soft Soft≠Live Soft.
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
   * @param {{
   *   id?: string,
   *   mode: unknown,
   *   payload: object,
   *   user_id?: unknown,
   *   family_id?: unknown,
   *   bind?: { user_id?: unknown, family_id?: unknown },
   *   columns?: object,
   *   legacyUnbound?: boolean,
   * }} input
   * @returns {Promise<object>}
   */
  appendActivity(input) {
    const {
      writeActivityJournalPayload,
    } = require('./ledgerWriterFromJournalPayload');
    let payload = input?.payload;
    if (!payload || typeof payload !== 'object') {
      const resolved = resolveColumnsPrimaryWrite(input);
      payload = resolved.payload;
    }
    if (!payload || typeof payload !== 'object') {
      const err = new Error('LPOST-04: activity append requires payload Soft≠Live');
      err.code = 'EJOURNAL_BAD_PAYLOAD';
      throw err;
    }
    return writeActivityJournalPayload(this._client, { ...input, payload });
  }

  /**
   * One LPOST plan for multiple activity appends (e.g. daily payout action 2).
   * @param {Array<{
   *   id?: string,
   *   mode: unknown,
   *   payload: object,
   *   user_id?: unknown,
   *   family_id?: unknown,
   *   bind?: { user_id?: unknown, family_id?: unknown },
   *   columns?: object,
   *   legacyUnbound?: boolean,
   * }>} inputs
   * @returns {Promise<object[]>}
   */
  appendActivityBatch(inputs) {
    const {
      writeActivityJournalPayloadBatch,
    } = require('./ledgerWriterFromJournalPayload');
    if (!Array.isArray(inputs) || inputs.length === 0) {
      const err = new Error('LPOST-04: activity batch append requires inputs Soft≠Live');
      err.code = 'EJOURNAL_BAD_PAYLOAD';
      throw err;
    }
    const entries = inputs.map((input) => {
      let payload = input?.payload;
      if (!payload || typeof payload !== 'object') {
        const resolved = resolveColumnsPrimaryWrite(input);
        payload = resolved.payload;
      }
      if (!payload || typeof payload !== 'object') {
        const err = new Error('LPOST-04: activity batch append requires payload Soft≠Live');
        err.code = 'EJOURNAL_BAD_PAYLOAD';
        throw err;
      }
      return { ...input, payload };
    });
    const mode = entries[0]?.mode;
    return writeActivityJournalPayloadBatch(this._client, { mode, entries });
  }

  /**
   * @param {{
   *   id?: string,
   *   mode: unknown,
   *   payload: object,
   *   user_id?: unknown,
   *   family_id?: unknown,
   *   bind?: { user_id?: unknown, family_id?: unknown },
   *   columns?: object,
   *   legacyUnbound?: boolean,
   * }} input
   * @returns {Promise<object>}
   */
  appendAdvance(input) {
    const {
      writeAdvanceJournalPayload,
    } = require('./ledgerWriterFromJournalPayload');
    let payload = input?.payload;
    if (!payload || typeof payload !== 'object') {
      const resolved = resolveColumnsPrimaryWrite(input);
      payload = resolved.payload;
    }
    if (!payload || typeof payload !== 'object') {
      const err = new Error('LPOST-04: advance append requires payload Soft≠Live');
      err.code = 'EJOURNAL_BAD_PAYLOAD';
      throw err;
    }
    return writeAdvanceJournalPayload(this._client, { ...input, payload });
  }

  /**
   * @param {{
   *   id?: string,
   *   mode: unknown,
   *   payload: object,
   *   user_id?: unknown,
   *   family_id?: unknown,
   *   bind?: { user_id?: unknown, family_id?: unknown },
   *   columns?: object,
   *   legacyUnbound?: boolean,
   * }} input
   * @returns {Promise<object>}
   */
  appendDebt(input) {
    const {
      writeDebtJournalPayload,
    } = require('./ledgerWriterFromJournalPayload');
    let payload = input?.payload;
    if (!payload || typeof payload !== 'object') {
      const resolved = resolveColumnsPrimaryWrite(input);
      payload = resolved.payload;
    }
    if (!payload || typeof payload !== 'object') {
      const err = new Error('LPOST-04: debt append requires payload Soft≠Live');
      err.code = 'EJOURNAL_BAD_PAYLOAD';
      throw err;
    }
    return writeDebtJournalPayload(this._client, { ...input, payload });
  }

  /**
   * Soft≠Live JCUT-01 / JNORM-03: filter by mode + user_id Soft (or Soft child Soft).
   * @param {{ mode?: unknown, child?: unknown, user_id?: unknown, family_id?: unknown }|null} [filter]
   * @returns {Promise<object[]>}
   */
  /**
   * LPOST-08 — allowance_line rows as day-shaped activity payloads (§4 read).
   * @param {{ mode?: unknown, child?: unknown, user_id?: unknown, family_id?: unknown }|null} [filter]
   * @returns {Promise<object[]>}
   */
  async listAllowanceLines(filter = null) {
    const rows = await this._selectAllPages('allowance_line', 'allowance_line list failed');
    const out = [];
    for (const row of rows) {
      if (!matchSection4ChildFilter(row, filter)) continue;
      const payload = allowanceLineToDayPayload(row);
      if (!matchJournalListFilter(row.mode, payload, filter, row)) continue;
      out.push(payload);
    }
    return out;
  }

  listAdvancePayloads(filter = null) {
    return this._listAdvanceFromSection4(filter);
  }

  listDebtPayloads(filter = null) {
    return this._listDebtEventsFromSection4(filter);
  }

  /**
   * @deprecated LPOST-08 — use listAllowanceLines for cursor/reconcile; kept for compat tests.
   */
  listActivityPayloads(filter = null) {
    return this.listAllowanceLines(filter);
  }

  async _listAdvanceFromSection4(filter) {
    const rows = await this._selectAllPages('advance', 'advance list failed');
    /** @type {object[]} */
    const out = [];
    for (const row of rows) {
      if (!matchSection4ChildFilter(row, filter)) continue;
      const childHint = {
        child: childWalletFromMembershipId(row.child_membership_id),
      };
      if (!matchJournalListFilter(row.mode, childHint, filter, row)) continue;
      for (const ev of advanceRowToJournalEvents(row)) {
        out.push(ev);
      }
    }
    return out;
  }

  async _listDebtEventsFromSection4(filter) {
    const events = await this._selectAllPages('debt_event', 'debt_event list failed');
    const debts = await this._selectAllPages('debt', 'debt list failed');
    const debtById = new Map(debts.map((d) => [String(d.id), d]));
    /** @type {object[]} */
    const out = [];
    for (const row of events) {
      const debtRow = debtById.get(String(row.debt_id)) || null;
      if (debtRow && !matchSection4ChildFilter(debtRow, filter)) continue;
      const payload = debtEventRowToJournalPayload(row, debtRow);
      if (!matchJournalListFilter(payload.mode ?? row.mode, payload, filter, row)) {
        continue;
      }
      out.push(payload);
    }
    return out;
  }

  /**
   * @param {string} table
   * @param {string} failMsg
   * @returns {Promise<object[]>}
   */
  async _selectAllPages(table, failMsg) {
    const PAGE = PostgresJournalStore.LIST_PAGE_SIZE;
    const allRows = [];
    let offset = 0;
    for (;;) {
      const { data, error } = await this._client
        .from(table)
        .select('*')
        .range(offset, offset + PAGE - 1);
      if (error) {
        const err = new Error(error.message || failMsg);
        err.code = 'EJOURNAL_READ_FAILED';
        throw err;
      }
      const page = data || [];
      for (const row of page) {
        allRows.push(row);
      }
      if (page.length < PAGE) {
        break;
      }
      offset += PAGE;
    }
    return allRows;
  }

  /**
   * Soft≠Live JNORM-18 — replace attr rows for one journal entry.
   * @param {{ kind: 'activity'|'debt'|'advance', entryId: string, rows: Array<{ attr_key: string, attr_value: unknown }> }} input
   */
  async replaceJournalEntryAttrs(input) {
    const { JOURNAL_ENTRY_ATTRS_TABLE } = require('./journalEntryAttrs');
    const kind = input.kind;
    const entry_id = String(input.entryId || '').trim();
    if (!entry_id) {
      const err = new Error('entryId required Soft≠Live');
      err.code = 'EJOURNAL_BAD_PAYLOAD';
      throw err;
    }
    const { error: delErr } = await this._client
      .from(JOURNAL_ENTRY_ATTRS_TABLE)
      .delete()
      .eq('journal_kind', kind)
      .eq('entry_id', entry_id);
    if (delErr) {
      const err = new Error(delErr.message || 'journal_entry_attrs delete failed Soft');
      err.code = 'EJOURNAL_PERSIST_FAILED';
      throw err;
    }
    const rows = Array.isArray(input.rows) ? input.rows : [];
    if (rows.length === 0) return { entry_id, upserted: 0 };
    const payload = rows.map((r) => ({
      journal_kind: kind,
      entry_id,
      attr_key: r.attr_key,
      attr_value: r.attr_value,
    }));
    const { error } = await this._client.from(JOURNAL_ENTRY_ATTRS_TABLE).insert(payload);
    if (error) {
      const err = new Error(error.message || 'journal_entry_attrs insert failed Soft');
      err.code = 'EJOURNAL_PERSIST_FAILED';
      throw err;
    }
    return { entry_id, upserted: rows.length };
  }

  /**
   * Soft≠Live JNORM-02 Q5 Soft — §4 table row counts Soft.
   * @returns {Promise<{ activity: number, debt: number, advance: number }>}
   */
  async countByKind() {
    const pairs = [
      ['activity', 'allowance_line'],
      ['debt', 'debt_event'],
      ['advance', 'advance'],
    ];
    /** @type {{ activity: number, debt: number, advance: number }} */
    const out = { activity: 0, debt: 0, advance: 0 };
    for (const [kind, table] of pairs) {
      const { count, error } = await this._client
        .from(table)
        .select('id', { count: 'exact', head: true });
      if (error) {
        const err = new Error(error.message || `${table} count failed Soft`);
        err.code = 'EJOURNAL_READ_FAILED';
        throw err;
      }
      out[kind] = typeof count === 'number' ? count : 0;
    }
    return out;
  }
}

/** Soft PostgREST page cap Soft≠Live JCUT-06 (≤1000). */
PostgresJournalStore.LIST_PAGE_SIZE = 1000;

module.exports = {
  PostgresJournalStore,
  RUNTIME_LEDGER_ENTITY_TABLES,
  /** @deprecated archive/backfill runners only — use RUNTIME_LEDGER_ENTITY_TABLES for runtime SoT */
  JOURNAL_TABLES: ARCHIVE_LEGACY_JOURNAL_TABLE_NAMES,
};
