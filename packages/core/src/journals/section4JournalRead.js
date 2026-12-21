'use strict';

const { LEDGER_FAMILY_SSOT } = require('./ledgerJsonMigratePlan');

const DEBT_TYPE_BY_KIND = Object.freeze({
  create: 'create',
  fine: 'fine',
  cancel_fine: 'cancel-fine',
  forgive: 'forgive',
  set_due: 'set-due',
  repay_intent: 'repay-intent',
  repay_pending: 'repay-pending',
  repay_failed: 'repay-failed',
  sanction_add: 'sanction-add',
  sanction_cancel: 'sanction-cancel',
  closure_resolve: 'closure-resolve',
  repay_settled: 'repay-settled',
  repay: 'repay-settled',
});

/**
 * @param {string} membershipId
 * @returns {string}
 */
function childWalletFromMembershipId(membershipId) {
  const want = String(membershipId ?? '').trim();
  if (!want) return '';
  for (const [key, row] of Object.entries(LEDGER_FAMILY_SSOT.children || {})) {
    if (row?.membershipId === want) return key;
  }
  return '';
}

/**
 * @param {string} child
 * @returns {string|null}
 */
function membershipIdForChildWallet(child) {
  const key = String(child ?? '').trim().toLowerCase();
  const row = LEDGER_FAMILY_SSOT.children[key];
  return row?.membershipId || null;
}

/**
 * @param {object} row allowance_line
 * @returns {object} NDJSON day-shaped payload
 */
function allowanceLineToDayPayload(row) {
  const child =
    childWalletFromMembershipId(row.child_membership_id) ||
    String(row.child_membership_id ?? '').trim();
  return {
    type: 'day',
    date: row.day,
    actual: row.actual_raw != null ? String(row.actual_raw) : undefined,
    child,
    wallet: child,
    mode: row.mode,
  };
}

/**
 * @param {object} row debt_event
 * @param {object|null} debtRow
 * @returns {object}
 */
function debtEventRowToJournalPayload(row, debtRow) {
  const kind = String(row.kind ?? '').trim();
  const type = DEBT_TYPE_BY_KIND[kind] || kind.replace(/_/g, '-');
  const child =
    childWalletFromMembershipId(debtRow?.child_membership_id) ||
    String(debtRow?.child_membership_id ?? '').trim();
  const payload = {
    type,
    debt_id: row.debt_id,
    event_id: row._source_event_id || row.id,
    child,
    mode: row.mode ?? debtRow?.mode,
    timestamps: {
      recorded_at: row.created_at || debtRow?.opened_at,
    },
  };
  if (type === 'set-due') {
    payload.due = debtRow?.due_on ?? null;
  }
  if (row.amount_raw != null && Number(row.amount_raw) > 0) {
    payload.amounts = {
      amount: String(row.amount_raw),
      amount_unit: 'token_raw',
    };
    payload.amount_raw = String(row.amount_raw);
  }
  if (row.comment) payload.comment = row.comment;
  return payload;
}

/**
 * @param {object} row advance
 * @returns {object[]}
 */
function advanceRowToJournalEvents(row) {
  const child =
    childWalletFromMembershipId(row.child_membership_id) ||
    String(row.child_membership_id ?? '').trim();
  const advanceId = String(row.id ?? '').trim();
  const principal =
    row.principal_raw != null ? String(row.principal_raw) : '0';
  const base = {
    advance_id: advanceId,
    child,
    mode: row.mode,
    amount_unit: 'token_raw',
    timestamps: { recorded_at: row.opened_at || row.updated_at },
  };
  /** @type {object[]} */
  const events = [];
  if (BigInt(principal) > 0n || row.status === 'open') {
    events.push({
      ...base,
      type: 'issue',
      event_id: `advance-issue:${advanceId}`,
      amounts: { amount: principal, amount_unit: 'token_raw' },
    });
  }
  const status = String(row.status ?? '').toLowerCase();
  if (status === 'settled' || status === 'closed') {
    events.push({
      ...base,
      type: 'settle-settled',
      event_id: `advance-settled:${advanceId}`,
      amounts: { amount: principal, amount_unit: 'token_raw' },
    });
  } else if (status === 'forgiven') {
    events.push({
      ...base,
      type: 'forgive',
      event_id: `advance-forgive:${advanceId}`,
    });
  }
  return events;
}

/**
 * @param {object} row
 * @param {{ mode?: unknown, child?: unknown, user_id?: unknown }|null} filter
 * @returns {boolean}
 */
function matchSection4ChildFilter(row, filter) {
  if (!filter?.child) return true;
  const wantMembership = membershipIdForChildWallet(filter.child);
  const gotMembership = String(row.child_membership_id ?? '').trim();
  if (wantMembership && gotMembership) {
    return gotMembership === wantMembership;
  }
  const childToken = childWalletFromMembershipId(gotMembership);
  return childToken === String(filter.child).trim().toLowerCase();
}

module.exports = {
  allowanceLineToDayPayload,
  debtEventRowToJournalPayload,
  advanceRowToJournalEvents,
  matchSection4ChildFilter,
  membershipIdForChildWallet,
  childWalletFromMembershipId,
  DEBT_TYPE_BY_KIND,
};