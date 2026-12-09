'use strict';

const crypto = require('crypto');
const { assertJournalMode } = require('./journalMode');
const { matchJournalListFilter } = require('./journalListFilter');
const { throwBindRequired } = require('./membershipBindLookup');
const {
  assertNoDualWriteForever,
  hasUsefulNormalizedColumns,
  payloadPreferNormalizedColumns,
} = require('./dualReadPreferColumns');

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
 * In-memory journal store for unit inject Soft≠Live.
 * Same method surface as PostgresJournalStore.
 * Soft≠Live: memory ≠ invent Live Pass / REQ-12 Done / REQ-14 Done.
 * Soft JNORM-03 Soft: FailClosed Soft without Soft user_id Soft on Soft gfl_reality Soft Soft≠Live Soft.
 */
class MemoryJournalStore {
  constructor() {
    /** @type {Map<string, object>} */
    this._activity = new Map();
    /** @type {Map<string, object>} */
    this._advance = new Map();
    /** @type {Map<string, object>} */
    this._debt = new Map();
    /** @type {'memory-journal'} */
    this.kind = 'memory-journal';
  }

  /**
   * @param {{ id?: string, mode: unknown, payload: object }} input
   * @returns {object}
   */
  appendActivity(input) {
    return this._append(this._activity, 'activity_journal_entries', input);
  }

  /**
   * @param {{ id?: string, mode: unknown, payload: object }} input
   * @returns {object}
   */
  appendAdvance(input) {
    return this._append(this._advance, 'advance_journal_entries', input);
  }

  /**
   * @param {{ id?: string, mode: unknown, payload: object }} input
   * @returns {object}
   */
  appendDebt(input) {
    return this._append(this._debt, 'debt_journal_entries', input);
  }

  /**
   * Soft≠Live JNORM-02 Soft / Soft JNORM-10 Soft — memory upsert Soft columns Soft.
   * Soft≠Live Soft: Soft payload optional Soft when Soft columns-primary Soft Present Soft.
   * @param {'activity'|'debt'|'advance'} kind
   * @param {{
   *   id: string,
   *   mode: unknown,
   *   payload?: object|null,
   *   columns?: object,
   *   writerFlags?: { blobPrimary?: boolean, columnPrimary?: boolean, forever?: boolean },
   * }} input
   */
  upsertNormalized(kind, input) {
    const map =
      kind === 'activity'
        ? this._activity
        : kind === 'debt'
          ? this._debt
          : this._advance;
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
      input?.columns && typeof input.columns === 'object' ? input.columns : {};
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
    const mode = assertJournalMode(input.mode);
    const id = String(input.id).trim();
    const prev = map.get(id) || {};
    const payload = hasPayload ? input.payload : null;
    const row = {
      id,
      mode,
      payload,
      ...(input.columns || {}),
      table:
        kind === 'activity'
          ? 'activity_journal_entries'
          : kind === 'debt'
            ? 'debt_journal_entries'
            : 'advance_journal_entries',
      ...prev,
      id,
      mode,
      payload,
      ...(input.columns || {}),
    };
    map.set(id, row);
    return row;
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
   * @param {{ kind: string, id: string, columns: object }} input
   */
  updateNormalizedColumns(input) {
    const map =
      input.kind === 'activity'
        ? this._activity
        : input.kind === 'debt'
          ? this._debt
          : this._advance;
    const prev = map.get(input.id);
    if (!prev) {
      const err = new Error(`journal id not found Soft: ${input.id}`);
      err.code = 'EJOURNAL_NOT_FOUND';
      throw err;
    }
    const next = { ...prev, ...(input.columns || {}) };
    map.set(input.id, next);
    return next;
  }

  async countByKind() {
    return {
      activity: this._activity.size,
      debt: this._debt.size,
      advance: this._advance.size,
    };
  }

  /**
   * Soft≠Live JCUT-01 / JNORM-03: filter by mode + user_id Soft (or Soft child Soft).
   * @param {{ mode?: unknown, child?: unknown, user_id?: unknown, family_id?: unknown }|null} [filter]
   * @returns {object[]}
   */
  listAdvancePayloads(filter = null) {
    return this._listPayloads(this._advance, filter);
  }

  /**
   * Soft≠Live JCUT-01 / JNORM-03: filter by mode + user_id Soft (or Soft child Soft).
   * @param {{ mode?: unknown, child?: unknown, user_id?: unknown, family_id?: unknown }|null} [filter]
   * @returns {object[]}
   */
  listDebtPayloads(filter = null) {
    return this._listPayloads(this._debt, filter);
  }

  /**
   * Soft≠Live JCUT-01 / JNORM-03: activity payloads filtered by mode + user_id Soft.
   * @param {{ mode?: unknown, child?: unknown, user_id?: unknown, family_id?: unknown }|null} [filter]
   * @returns {object[]}
   */
  listActivityPayloads(filter = null) {
    return this._listPayloads(this._activity, filter);
  }

  /**
   * @returns {object[]}
   */
  listActivityRows() {
    return [...this._activity.values()].map((r) => ({ ...r }));
  }

  /**
   * @param {Map<string, object>} map
   * @param {{ mode?: unknown, child?: unknown, user_id?: unknown, family_id?: unknown }|null} filter
   * @returns {object[]}
   */
  _listPayloads(map, filter) {
    const out = [];
    for (const row of map.values()) {
      if (!matchJournalListFilter(row.mode, row.payload, filter, row)) {
        continue;
      }
      // Soft≠Live JNORM-04 / JNORM-11 dual-READ prefer columns Soft when Present Soft.
      out.push(payloadPreferNormalizedColumns(row));
    }
    return out;
  }

  /**
   * Soft≠Live JNORM-03 Soft / Soft JNORM-10 Soft — bind Soft + FailClosed Soft without Soft user_id Soft on Soft gfl_reality Soft.
   * Soft≠Live Soft: Soft payload optional Soft when Soft columns-primary Soft Present Soft.
   * @param {Map<string, object>} map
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
   */
  _append(map, table, input) {
    if (!input || typeof input !== 'object') {
      const err = new Error('journal append input object required Soft≠Live Soft');
      err.code = 'EJOURNAL_BAD_PAYLOAD';
      throw err;
    }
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
      input?.columns && typeof input.columns === 'object' ? input.columns : {};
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
    const mode = assertJournalMode(input.mode);
    const id =
      typeof input.id === 'string' && input.id.trim()
        ? input.id.trim()
        : `j-${crypto.randomBytes(8).toString('hex')}`;
    if (map.has(id)) {
      const err = new Error(`journal id already exists: ${id}`);
      err.code = 'EJOURNAL_DUPLICATE';
      throw err;
    }
    const userId = extractUserId(input);
    const familyId = extractFamilyId(input);
    const legacyUnbound = input.legacyUnbound === true;
    if (mode === 'gfl_reality' && !userId && !legacyUnbound) {
      throwBindRequired(
        'journal append FailClosed: user_id bind required for gfl_reality Soft≠Live Soft',
      );
    }
    const kind =
      table === 'debt_journal_entries'
        ? 'debt'
        : table === 'advance_journal_entries'
          ? 'advance'
          : 'activity';
    let normalized = {};
    if (hasPayload && userId) {
      try {
        const { buildNormalizedColumns } = require('./remigrateNormalizedRunner');
        normalized = buildNormalizedColumns({
          kind,
          payload: input.payload,
          mode,
          bind: { user_id: userId, family_id: familyId },
        });
      } catch (_e) {
        normalized = {};
      }
    }
    const row = {
      id,
      mode,
      payload: hasPayload ? { ...input.payload } : null,
      ...normalized,
      ...columns,
      table,
      user_id: userId,
      family_id: familyId,
    };
    if (!hasPayload && userId && hasUsefulNormalizedColumns(row)) {
      row.payload = null;
    }
    map.set(id, row);
    return { ...row };
  }
}

module.exports = {
  MemoryJournalStore,
};
