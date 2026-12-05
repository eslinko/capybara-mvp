'use strict';

const crypto = require('crypto');
const { assertJournalMode } = require('./journalMode');
const {
  matchJournalListFilter,
  payloadFromRow,
} = require('./journalListFilter');

/**
 * In-memory journal store for unit inject Soft≠Live.
 * Same method surface as PostgresJournalStore.
 * Soft≠Live: memory ≠ invent Live Pass / REQ-12 Done / REQ-14 Done.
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
   * Soft≠Live JNORM-02 — memory upsert Soft columns Soft.
   * @param {'activity'|'debt'|'advance'} kind
   * @param {{ id: string, mode: unknown, payload: object, columns: object }} input
   */
  upsertNormalized(kind, input) {
    const map =
      kind === 'activity'
        ? this._activity
        : kind === 'debt'
          ? this._debt
          : this._advance;
    const mode = assertJournalMode(input.mode);
    const id = String(input.id).trim();
    const prev = map.get(id) || {};
    const row = {
      id,
      mode,
      payload: input.payload,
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
      payload: input.payload,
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
   * Soft≠Live JCUT-01: optional filter by mode + child/wallet.
   * @param {{ mode?: unknown, child?: unknown }|null} [filter]
   * @returns {object[]}
   */
  listAdvancePayloads(filter = null) {
    return this._listPayloads(this._advance, filter);
  }

  /**
   * Soft≠Live JCUT-01: optional filter by mode + child/wallet.
   * @param {{ mode?: unknown, child?: unknown }|null} [filter]
   * @returns {object[]}
   */
  listDebtPayloads(filter = null) {
    return this._listPayloads(this._debt, filter);
  }

  /**
   * Soft≠Live JCUT-01: activity payloads filtered by mode + wallet/child.
   * @param {{ mode?: unknown, child?: unknown }|null} [filter]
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
   * @param {{ mode?: unknown, child?: unknown }|null} filter
   * @returns {object[]}
   */
  _listPayloads(map, filter) {
    const out = [];
    for (const row of map.values()) {
      if (!matchJournalListFilter(row.mode, row.payload, filter)) {
        continue;
      }
      out.push(payloadFromRow(row));
    }
    return out;
  }

  /**
   * @param {Map<string, object>} map
   * @param {string} table
   * @param {{ id?: string, mode: unknown, payload: object }} input
   */
  _append(map, table, input) {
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
    if (map.has(id)) {
      const err = new Error(`journal id already exists: ${id}`);
      err.code = 'EJOURNAL_DUPLICATE';
      throw err;
    }
    const row = { id, mode, payload: { ...input.payload }, table };
    map.set(id, row);
    return { ...row };
  }
}

module.exports = {
  MemoryJournalStore,
};
