'use strict';

const crypto = require('crypto');
const { assertJournalMode } = require('./journalMode');
const { matchJournalListFilter } = require('./journalListFilter');
const {
  payloadPreferNormalizedColumns,
  assertNoDualWriteForever,
  hasUsefulNormalizedColumns,
} = require('./dualReadPreferColumns');
const { throwBindRequired } = require('./membershipBindLookup');
const { buildNormalizedColumns } = require('./remigrateNormalizedRunner');

/** Legacy journal blobs (read / remigrate upsert). LPOST-04 writers use §4 tables via ledgerWriterFromJournalPayload. */
const LEGACY_JOURNAL_TABLES = Object.freeze({
  activity: 'activity_journal_entries',
  advance: 'advance_journal_entries',
  debt: 'debt_journal_entries',
});

const TABLES = LEGACY_JOURNAL_TABLES;

/**
 * Soft≠Live JNORM-03 — table → kind Soft for Soft columnar Soft Soft≠Live Soft.
 * @param {string} table
 * @returns {'activity'|'debt'|'advance'}
 */
function kindFromTable(table) {
  if (table === TABLES.debt) return 'debt';
  if (table === TABLES.advance) return 'advance';
  return 'activity';
}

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
  listAdvancePayloads(filter = null) {
    return this._listPayloads(TABLES.advance, 'advance journal list failed', filter);
  }

  /**
   * Soft≠Live JCUT-01 / JNORM-03: filter by mode + user_id Soft (or Soft child Soft).
   * @param {{ mode?: unknown, child?: unknown, user_id?: unknown, family_id?: unknown }|null} [filter]
   * @returns {Promise<object[]>}
   */
  listDebtPayloads(filter = null) {
    return this._listPayloads(TABLES.debt, 'debt journal list failed', filter);
  }

  /**
   * Soft≠Live JCUT-01 / JNORM-03: activity payloads filtered by mode + user_id Soft.
   * @param {{ mode?: unknown, child?: unknown, user_id?: unknown, family_id?: unknown }|null} [filter]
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
   * Soft≠Live JCUT-06: page PostgREST default ~1000 via `.range` Soft.
   * Soft residual close JCUT-01 silent truncate Soft≠Live · ≠ invent Live Pass / REQ-14 Done.
   * @param {string} table
   * @param {string} failMsg
   * @param {{ mode?: unknown, child?: unknown, user_id?: unknown, family_id?: unknown }|null} filter
   * @returns {Promise<object[]>}
   */
  async _listPayloads(table, failMsg, filter) {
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
    const kind = kindFromTable(table);
    const entryIds = allRows.map((r) => r.id).filter(Boolean);
    const {
      fetchEntryAttrsMapsForKind,
    } = require('./journalEntryAttrs');
    const attrsByEntry = await fetchEntryAttrsMapsForKind(
      this._client,
      kind,
      entryIds,
    );

    const out = [];
    for (const row of allRows) {
      if (!matchJournalListFilter(row.mode, row.payload, filter, row)) {
        continue;
      }
      /** @type {object} */
      let hydrated = row;
      const jsonbAttrsEmpty =
        row.attrs == null ||
        (typeof row.attrs === 'object' &&
          !Array.isArray(row.attrs) &&
          Object.keys(row.attrs).length === 0);
      const eid = row.id != null ? String(row.id) : '';
      if (jsonbAttrsEmpty && eid && attrsByEntry.has(eid)) {
        hydrated = {
          ...row,
          entry_attrs_map: attrsByEntry.get(eid),
        };
      }
      // Soft≠Live JNORM-04 dual-READ prefer columns Soft when Present Soft.
      out.push(payloadPreferNormalizedColumns(hydrated));
    }
    return out;
  }

  /**
   * Soft≠Live JNORM-02 Soft / Soft JNORM-10 Soft — upsert normalized columns Soft (idempotent Soft).
   * Soft≠Live Soft: Soft payload optional Soft when Soft columns-primary Soft Present Soft.
   * Soft≠Live ≠ invent Live Pass Soft / Soft DROP Soft / Soft REQ-16 Done Soft.
   * @param {'activity'|'debt'|'advance'} kind
   * @param {{
   *   id: string,
   *   mode: unknown,
   *   payload?: object|null,
   *   columns?: object,
   *   writerFlags?: { blobPrimary?: boolean, columnPrimary?: boolean, forever?: boolean },
   * }} input
   * @returns {Promise<object>}
   */
  async upsertNormalized(kind, input) {
    const table = TABLES[kind];
    if (!table) {
      const err = new Error(`unknown journal kind: ${kind}`);
      err.code = 'EJOURNAL_BAD_KIND';
      throw err;
    }
    if (!input || typeof input.id !== 'string' || !input.id.trim()) {
      const err = new Error('upsertNormalized requires id Soft');
      err.code = 'EJOURNAL_BAD_ID';
      throw err;
    }
    const { payload, columns } = resolveColumnsPrimaryWrite(input);
    const { columns: colsRouted, attrsForRowTable } =
      routeAttrsJsonbToRowTable(columns);
    const mode = assertJournalMode(input.mode);
    const id = input.id.trim();
    const row = {
      id,
      mode,
      payload,
      ...colsRouted,
    };
    if (attrsForRowTable) row.attrs = null;
    const { data, error } = await this._client
      .from(table)
      .upsert(row, { onConflict: 'id' })
      .select('id,mode,user_id,family_id,entry_type')
      .single();
    if (error) {
      const err = new Error(error.message || `${table} upsert failed Soft`);
      err.code = 'EJOURNAL_PERSIST_FAILED';
      throw err;
    }
    if (attrsForRowTable) {
      const { upsertJournalEntryAttrs } = require('./journalEntryAttrs');
      await upsertJournalEntryAttrs(this, kind, id, attrsForRowTable, {
        dryRun: false,
      });
    }
    return data;
  }

  upsertNormalizedActivity(input) {
    return this.upsertNormalized('activity', input);
  }

  upsertNormalizedDebt(input) {
    return this.upsertNormalized('debt', input);
  }

  upsertNormalizedAdvance(input) {
    return this.upsertNormalized('advance', input);
  }

  /**
   * Soft≠Live JNORM-02 — patch normalized columns Soft by id Soft.
   * @param {{ kind: 'activity'|'debt'|'advance', id: string, columns: object }} input
   */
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

  async updateNormalizedColumns(input) {
    const table = TABLES[input.kind];
    if (!table) {
      const err = new Error(`unknown journal kind: ${input.kind}`);
      err.code = 'EJOURNAL_BAD_KIND';
      throw err;
    }
    const id = String(input.id || '').trim();
    const { data, error } = await this._client
      .from(table)
      .update(input.columns || {})
      .eq('id', id)
      .select('id')
      .maybeSingle();
    if (error) {
      const err = new Error(error.message || `${table} update failed Soft`);
      err.code = 'EJOURNAL_PERSIST_FAILED';
      throw err;
    }
    if (!data) {
      const err = new Error(`journal id not found Soft: ${id}`);
      err.code = 'EJOURNAL_NOT_FOUND';
      throw err;
    }
    return data;
  }

  /**
   * Soft≠Live JNORM-02 Q5 Soft — PG blob counts Soft.
   * @returns {Promise<{ activity: number, debt: number, advance: number }>}
   */
  async countByKind() {
    const out = { activity: 0, debt: 0, advance: 0 };
    for (const [kind, table] of Object.entries(TABLES)) {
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

  /**
   * Soft≠Live JNORM-03 Soft / Soft JNORM-10 Soft — columnar bind Soft + FailClosed Soft without Soft user_id Soft on Soft gfl_reality Soft.
   * Soft≠Live Soft: Soft payload optional Soft when Soft columns-primary Soft Present Soft.
   * @param {string} table
   * @param {{
   *   id?: string,
   *   mode: unknown,
   *   payload?: object|null,
   *   user_id?: unknown,
   *   family_id?: unknown,
   *   bind?: { user_id?: unknown, family_id?: unknown },
   *   columns?: object,
   *   legacyUnbound?: boolean,
   *   writerFlags?: { blobPrimary?: boolean, columnPrimary?: boolean, forever?: boolean },
   * }} input
   * @returns {Promise<object>}
   */
  async _append(table, input) {
    if (!input || typeof input !== 'object') {
      const err = new Error('journal append input object required Soft≠Live Soft');
      err.code = 'EJOURNAL_BAD_PAYLOAD';
      throw err;
    }
    const { payload, columns: extra, hasPayload } =
      resolveColumnsPrimaryWrite(input);
    const mode = assertJournalMode(input.mode);
    const id =
      typeof input.id === 'string' && input.id.trim()
        ? input.id.trim()
        : `j-${crypto.randomBytes(8).toString('hex')}`;

    const userId = extractUserId(input);
    const familyId = extractFamilyId(input);
    const legacyUnbound = input.legacyUnbound === true;
    if (mode === 'gfl_reality' && !userId && !legacyUnbound) {
      throwBindRequired(
        'journal append FailClosed: user_id bind required for gfl_reality Soft≠Live Soft',
      );
    }

    const kind = kindFromTable(table);
    let normalized = {};
    if (hasPayload && userId) {
      try {
        normalized = buildNormalizedColumns({
          kind,
          payload,
          mode,
          bind: { user_id: userId, family_id: familyId },
        });
      } catch (_e) {
        normalized = {};
      }
    }

    const routedNorm = routeAttrsJsonbToRowTable(normalized);
    normalized = routedNorm.columns;
    let attrsForRowTable = routedNorm.attrsForRowTable;
    const routedExtra = routeAttrsJsonbToRowTable(extra);
    if (!attrsForRowTable && routedExtra.attrsForRowTable) {
      attrsForRowTable = routedExtra.attrsForRowTable;
    }

    const row = {
      id,
      mode,
      payload,
      ...normalized,
      ...routedExtra.columns,
      user_id: userId,
      family_id: familyId,
    };
    if (attrsForRowTable) row.attrs = null;
    if (!hasPayload && userId && hasUsefulNormalizedColumns(row)) {
      row.payload = null;
    }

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
    if (attrsForRowTable) {
      const { upsertJournalEntryAttrs } = require('./journalEntryAttrs');
      await upsertJournalEntryAttrs(this, kind, id, attrsForRowTable, { dryRun: false });
    }

    return {
      id: data.id,
      mode: data.mode,
      payload: data.payload ?? null,
      user_id: data.user_id ?? userId,
      family_id: data.family_id ?? familyId,
      table,
    };
  }
}

/** Soft PostgREST page cap Soft≠Live JCUT-06 (≤1000). */
PostgresJournalStore.LIST_PAGE_SIZE = 1000;

module.exports = {
  PostgresJournalStore,
  JOURNAL_TABLES: TABLES,
};
