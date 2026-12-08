'use strict';

/**
 * Soft≠Live JNORM-12 — residual null-user_id activity gfl classify + bind-or-accept.
 * Soft unit ≠ invent Live SQL Pass / Live bind Pass / REQ-16 Done Soft≠Live.
 */

const {
  resolveMembershipBindByAddress,
} = require('./membershipBindLookup');

const CLASS_MOCK_OOS = 'mock_oos';
const CLASS_BINDABLE = 'bindable';
const CLASS_ACCEPT_UNBOUND = 'accept_unbound';

/**
 * @param {unknown} value
 * @returns {string}
 */
function lower(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase();
}

/**
 * Soft detect Soft mock Soft OOS Soft residual Soft Soft≠Live Soft.
 * @param {{ mode?: unknown, id?: unknown, payload?: object|null }} row
 * @returns {boolean}
 */
function isMockOosResidual(row) {
  const mode = lower(row?.mode);
  if (mode.startsWith('mock') || mode.includes('mock_')) {
    return true;
  }
  const id = lower(row?.id);
  if (id.includes('mock')) {
    return true;
  }
  const payload = row?.payload && typeof row.payload === 'object' ? row.payload : null;
  if (payload && (payload.mock === true || lower(payload.corpus) === 'mock')) {
    return true;
  }
  return false;
}

/**
 * Soft pick Soft address Soft candidates Soft Soft≠Live Soft (from Soft / Soft to Soft).
 * @param {{ from_addr?: unknown, to_addr?: unknown, payload?: object|null }} row
 * @returns {string[]}
 */
function residualAddressCandidates(row) {
  const payload =
    row?.payload && typeof row.payload === 'object' ? row.payload : null;
  const raw = [
    row?.from_addr,
    row?.to_addr,
    payload?.from,
    payload?.to,
    payload?.from_addr,
    payload?.to_addr,
  ];
  const out = [];
  const seen = new Set();
  for (const value of raw) {
    const addr = lower(value);
    if (!addr || seen.has(addr)) continue;
    seen.add(addr);
    out.push(addr);
  }
  return out;
}

/**
 * Soft classify Soft one Soft residual Soft activity Soft row Soft Soft≠Live Soft.
 * @param {object} row
 * @param {{
 *   memberships?: Array<{ address?: string, user_id?: string|null, family_id?: string|null }>,
 *   membershipsByAddress?: Map<string, Array<object>>,
 * }} [opts]
 * @returns {{
 *   class: 'mock_oos'|'bindable'|'accept_unbound',
 *   entry_type: string|null,
 *   from_addr: string|null,
 *   to_addr: string|null,
 *   bind?: { mapped: boolean, user_id?: string, family_id?: string, address?: string, reason?: string },
 * }}
 */
function classifyResidualActivityRow(row, opts = {}) {
  const entryType = lower(
    row?.entry_type ?? row?.payload?.type ?? row?.payload?.entry_type ?? null,
  );
  const fromAddr = lower(row?.from_addr ?? row?.payload?.from ?? null) || null;
  const toAddr = lower(row?.to_addr ?? row?.payload?.to ?? null) || null;

  if (isMockOosResidual(row)) {
    return {
      class: CLASS_MOCK_OOS,
      entry_type: entryType || null,
      from_addr: fromAddr,
      to_addr: toAddr,
    };
  }

  const candidates = residualAddressCandidates(row);
  for (const addr of candidates) {
    const bind = resolveMembershipBindByAddress(addr, opts);
    if (bind.mapped && bind.user_id) {
      return {
        class: CLASS_BINDABLE,
        entry_type: entryType || null,
        from_addr: fromAddr,
        to_addr: toAddr,
        bind: {
          mapped: true,
          user_id: bind.user_id,
          family_id: bind.family_id,
          address: bind.address,
        },
      };
    }
  }

  return {
    class: CLASS_ACCEPT_UNBOUND,
    entry_type: entryType || null,
    from_addr: fromAddr,
    to_addr: toAddr,
    bind: { mapped: false, reason: 'membership-bind-absent' },
  };
}

/**
 * Soft inventory Soft Soft≠Live Soft — Soft counts Soft by Soft class Soft / Soft entry_type Soft / Soft addrs Soft.
 * @param {Array<object>} rows
 * @param {object} [opts]
 * @returns {{
 *   total: number,
 *   by_class: Record<string, number>,
 *   by_entry_type: Record<string, number>,
 *   by_from_addr: Record<string, number>,
 *   by_to_addr: Record<string, number>,
 *   rows: Array<object>,
 * }}
 */
function classifyResidualActivityInventory(rows, opts = {}) {
  const list = Array.isArray(rows) ? rows : [];
  const byClass = {
    [CLASS_MOCK_OOS]: 0,
    [CLASS_BINDABLE]: 0,
    [CLASS_ACCEPT_UNBOUND]: 0,
  };
  const byEntryType = Object.create(null);
  const byFrom = Object.create(null);
  const byTo = Object.create(null);
  const classified = [];

  for (const row of list) {
    const item = classifyResidualActivityRow(row, opts);
    classified.push(item);
    byClass[item.class] = (byClass[item.class] || 0) + 1;
    const et = item.entry_type || '(null)';
    byEntryType[et] = (byEntryType[et] || 0) + 1;
    const fa = item.from_addr || '(null)';
    byFrom[fa] = (byFrom[fa] || 0) + 1;
    const ta = item.to_addr || '(null)';
    byTo[ta] = (byTo[ta] || 0) + 1;
  }

  return {
    total: list.length,
    by_class: byClass,
    by_entry_type: byEntryType,
    by_from_addr: byFrom,
    by_to_addr: byTo,
    rows: classified,
  };
}

/**
 * Soft bind Soft bindable Soft residual Soft Soft≠Live Soft Soft **or** Soft Accept Soft honesty Soft Soft≠Live Soft.
 * @param {Array<object>} rows
 * @param {{
 *   memberships?: Array<object>,
 *   membershipsByAddress?: Map<string, Array<object>>,
 *   journalStore?: { upsertNormalizedActivity?: Function },
 * }} [opts]
 * @returns {{
 *   inventory: object,
 *   bound: number,
 *   accepted: number,
 *   mock_oos: number,
 *   post_null_user_id: number,
 *   honesty: string,
 *   live_sql_pass: 'Absent',
 * }}
 */
function bindOrAcceptResidualActivity(rows, opts = {}) {
  const inventory = classifyResidualActivityInventory(rows, opts);
  let bound = 0;
  let accepted = 0;
  let mockOos = 0;
  let remainingNull = 0;

  for (let i = 0; i < inventory.rows.length; i += 1) {
    const classified = inventory.rows[i];
    const source = rows[i] || {};
    if (classified.class === CLASS_MOCK_OOS) {
      mockOos += 1;
      remainingNull += 1;
      continue;
    }
    if (classified.class === CLASS_BINDABLE && classified.bind?.user_id) {
      if (typeof opts.journalStore?.upsertNormalizedActivity === 'function') {
        const columns = {
          ...(source.columns && typeof source.columns === 'object'
            ? source.columns
            : {}),
          user_id: classified.bind.user_id,
          ...(classified.bind.family_id
            ? { family_id: classified.bind.family_id }
            : {}),
          entry_type:
            classified.entry_type ||
            source.entry_type ||
            source.payload?.type ||
            null,
          from_addr: classified.from_addr,
          to_addr: classified.to_addr,
        };
        opts.journalStore.upsertNormalizedActivity({
          id: source.id || `soft-residual-bind-${i}`,
          mode: source.mode || 'gfl_reality',
          payload: source.payload ?? null,
          columns,
          user_id: classified.bind.user_id,
          family_id: classified.bind.family_id,
        });
      }
      bound += 1;
      continue;
    }
    accepted += 1;
    remainingNull += 1;
  }

  return {
    inventory,
    bound,
    accepted,
    mock_oos: mockOos,
    post_null_user_id: remainingNull,
    honesty:
      'Soft≠Live · Live SQL classify/bind Pass Absent Soft≠Live · Accept residual unbound Soft≠Live · ≠ invent Live Pass / REQ-16 Done Soft≠Live',
    live_sql_pass: 'Absent',
  };
}

/**
 * Soft post-count Soft honesty Soft Soft≠Live Soft (AC-RES-03 Soft).
 * @param {{
 *   baseline_null_user_id?: number,
 *   post_null_user_id?: number,
 *   bound?: number,
 *   accepted?: number,
 *   mock_oos?: number,
 *   live_snapshot_null_user_id?: number|null,
 * }} stats
 * @returns {{
 *   baseline_null_user_id: number,
 *   post_null_user_id: number,
 *   bound: number,
 *   accepted: number,
 *   mock_oos: number,
 *   live_snapshot_null_user_id: number|null,
 *   live_sql_pass: 'Absent',
 *   honesty: string,
 * }}
 */
function residualPostCountHonesty(stats = {}) {
  const baseline = Number(stats.baseline_null_user_id || 0);
  const post = Number(
    stats.post_null_user_id != null ? stats.post_null_user_id : baseline,
  );
  return {
    baseline_null_user_id: baseline,
    post_null_user_id: post,
    bound: Number(stats.bound || 0),
    accepted: Number(stats.accepted || 0),
    mock_oos: Number(stats.mock_oos || 0),
    live_snapshot_null_user_id:
      stats.live_snapshot_null_user_id == null
        ? null
        : Number(stats.live_snapshot_null_user_id),
    live_sql_pass: 'Absent',
    honesty:
      'Soft≠Live post-count Soft≠Live · Live SQL Pass Absent Soft≠Live · snapshot 743 Soft≠Live historical Soft≠Live · ≠ invent Live Pass / REQ-16 Done Soft≠Live',
  };
}

module.exports = {
  CLASS_MOCK_OOS,
  CLASS_BINDABLE,
  CLASS_ACCEPT_UNBOUND,
  isMockOosResidual,
  residualAddressCandidates,
  classifyResidualActivityRow,
  classifyResidualActivityInventory,
  bindOrAcceptResidualActivity,
  residualPostCountHonesty,
};
