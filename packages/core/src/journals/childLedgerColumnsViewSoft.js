'use strict';

/**
 * Soft≠Live child ledger column projection (mirrors v_child_ledger_columns intent).
 * Soft unit / in-memory verify ≠ invent Live Pass / DROP Done / REQ-16 Done.
 */

function childMembershipIndex(memberships) {
  const byUserId = new Map();
  for (const m of memberships || []) {
    if (m?.role !== 'child' || m.user_id == null) continue;
    byUserId.set(String(m.user_id), m);
  }
  return byUserId;
}

/**
 * Project column-only child rows (gfl_reality) — no payload field.
 * @param {{
 *   memberships?: Array<{ address?: string, user_id?: string|null, role?: string }>,
 *   activityRows?: Array<object>,
 *   debtRows?: Array<object>,
 *   advanceRows?: Array<object>,
 * }} args
 */
function projectChildLedgerColumnsSoft(args) {
  const byUser = childMembershipIndex(args?.memberships);
  const rows = [];

  const push = (journal, row) => {
    if (!row || row.mode !== 'gfl_reality' || row.user_id == null) return;
    const m = byUser.get(String(row.user_id));
    if (!m) return;
    rows.push({
      journal,
      id: row.id,
      mode: row.mode,
      address: m.address ? String(m.address).toLowerCase() : null,
      role: m.role,
      family_id: row.family_id ?? null,
      user_id: row.user_id,
      entry_type: row.entry_type ?? null,
      recorded_at: row.recorded_at ?? null,
      amount_raw: row.amount_raw ?? null,
      tx_hash: row.tx_hash ?? null,
      attrs: row.attrs ?? null,
    });
  };

  for (const r of args?.activityRows || []) push('activity', r);
  for (const r of args?.debtRows || []) push('debt', r);
  for (const r of args?.advanceRows || []) push('advance', r);
  return rows;
}

/**
 * AC-VIEW-02 Soft≠Live sanity: debt/advance amount_raw + recorded_at null counts.
 */
function softChildLedgerDebtAdvanceFidelity(rows) {
  const subset = (rows || []).filter(
    (r) => r.journal === 'debt' || r.journal === 'advance',
  );
  const byKey = new Map();
  for (const r of subset) {
    const key = `${r.journal}\0${r.entry_type ?? ''}`;
    if (!byKey.has(key)) {
      byKey.set(key, {
        journal: r.journal,
        entry_type: r.entry_type ?? null,
        amount_null: 0,
        recorded_null: 0,
        total: 0,
      });
    }
    const bucket = byKey.get(key);
    bucket.total += 1;
    if (r.amount_raw == null) bucket.amount_null += 1;
    if (r.recorded_at == null) bucket.recorded_null += 1;
  }
  return [...byKey.values()];
}

/**
 * AC-VIEW-03 Soft≠Live: attrs Present on activity rows or documented Accept (empty).
 */
function softChildLedgerAttrsSummary(rows) {
  const activity = (rows || []).filter((r) => r.journal === 'activity');
  const withAttrs = activity.filter(
    (r) => r.attrs != null && typeof r.attrs === 'object',
  );
  return {
    activity_total: activity.length,
    activity_with_attrs: withAttrs.length,
    accept_empty_activity: activity.length === 0,
  };
}

function childLedgerViewHonestySoft() {
  return {
    live_sql_pass: 'Absent',
    live_view_apply: 'Absent',
    drop_payload_done: 'Absent',
    soft_ne_live: true,
  };
}

module.exports = {
  projectChildLedgerColumnsSoft,
  softChildLedgerDebtAdvanceFidelity,
  softChildLedgerAttrsSummary,
  childLedgerViewHonestySoft,
};