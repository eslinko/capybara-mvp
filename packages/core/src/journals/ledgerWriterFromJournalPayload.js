'use strict';

/**
 * LPOST-04 — action journal payloads → REQ-17 §4 tables (writers seam).
 * Soft≠Live · reuses LPOST-02 plan + LPOST-03 apply store · no legacy journal table names in write path.
 */

const { buildLedgerMigratePlan, LEDGER_FAMILY_SSOT } = require('./ledgerJsonMigratePlan');
const {
  createSupabaseLedgerMigrateStore,
  applyLedgerMigratePlan,
  MemoryLedgerMigrateStore,
} = require('./ledgerMigrateApply');
const { assertJournalMode } = require('./journalMode');

function lower(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase();
}

function ledgerStoreForClient(client) {
  if (client && typeof client.insertDebt === 'function') {
    return client;
  }
  if (client && typeof client.from === 'function') {
    return createSupabaseLedgerMigrateStore(client);
  }
  return new MemoryLedgerMigrateStore();
}

function childWalletFromPayload(payload) {
  return lower(payload.wallet || payload.child || 'tristan');
}

function membershipIdForChildWallet(walletName) {
  const key = lower(walletName);
  const row = LEDGER_FAMILY_SSOT.children[key];
  return row?.membershipId || null;
}

/**
 * Activity NDJSON-shaped payloads (actions 1–4 via ndjsonLogWriter).
 * @param {import('@supabase/supabase-js').SupabaseClient|null} client
 * @param {{ mode: unknown, payload: object, id?: string }} input
 */
async function writeActivityJournalPayload(client, input) {
  const mode = assertJournalMode(input.mode);
  const payload = { ...input.payload, mode: payloadModeOr(input.payload, mode) };
  const wallet = childWalletFromPayload(payload);
  const plan = buildLedgerMigratePlan([
    {
      json: payload,
      fileBasename: `${wallet}.ndjson`,
    },
  ]);
  if (!plan.ok) {
    const err = new Error(plan.error || 'LPOST-04: activity ledger plan failed');
    err.code = 'EJOURNAL_PERSIST_FAILED';
    throw err;
  }
  const store = ledgerStoreForClient(client);
  await applyLedgerMigratePlan(plan, store);
  const type = lower(payload.type);
  let table = 'ledger';
  if (type === 'day') table = 'allowance_line';
  else if (type === 'payment') table = 'allowance';
  else if (type === 'sweep' || type === 'charge' || type === 'payout') table = 'posting';
  else if (type === 'activity_validated') table = 'assessment';
  return {
    id: input.id || payload.submission_id || payload.event_id || `ledger-${type}`,
    mode,
    payload,
    table,
  };
}

/**
 * Activity payloads from one runtime action (e.g. action 2 day rows + payment) → single LPOST plan.
 * @param {import('@supabase/supabase-js').SupabaseClient|null} client
 * @param {{ mode?: unknown, entries: Array<{ mode?: unknown, payload: object, id?: string }> }} input
 */
async function writeActivityJournalPayloadBatch(client, input) {
  const entries = Array.isArray(input.entries) ? input.entries : [];
  if (entries.length === 0) {
    const err = new Error('LPOST-04: activity batch requires entries Soft≠Live');
    err.code = 'EJOURNAL_BAD_PAYLOAD';
    throw err;
  }
  const defaultMode = input.mode != null ? assertJournalMode(input.mode) : null;
  const events = [];
  for (const entry of entries) {
    const entryMode = assertJournalMode(entry.mode ?? defaultMode ?? entry.payload?.mode);
    const payload = { ...entry.payload, mode: payloadModeOr(entry.payload, entryMode) };
    const wallet = childWalletFromPayload(payload);
    events.push({
      json: payload,
      fileBasename: `${wallet}.ndjson`,
    });
  }
  const plan = buildLedgerMigratePlan(events);
  if (!plan.ok) {
    const err = new Error(plan.error || 'LPOST-04: activity batch ledger plan failed');
    err.code = 'EJOURNAL_PERSIST_FAILED';
    throw err;
  }
  const store = ledgerStoreForClient(client);
  await applyLedgerMigratePlan(plan, store);
  return entries.map((entry, index) => {
    const payload = events[index].json;
    const mode = assertJournalMode(payload.mode);
    const type = lower(payload.type);
    let table = 'ledger';
    if (type === 'day') table = 'allowance_line';
    else if (type === 'payment') table = 'allowance';
    else if (type === 'sweep' || type === 'charge' || type === 'payout') table = 'posting';
    else if (type === 'activity_validated') table = 'assessment';
    return {
      id: entry.id || payload.submission_id || payload.event_id || `ledger-${type}`,
      mode,
      payload,
      table,
    };
  });
}

function payloadModeOr(payload, mode) {
  if (payload && payload.mode != null && String(payload.mode).trim()) {
    return assertJournalMode(payload.mode);
  }
  return mode;
}

/**
 * Debt journal file event shape → debt / debt_event (+ posting on repay-settled).
 */
async function writeDebtJournalPayload(client, input) {
  const mode = assertJournalMode(input.mode);
  const payload = input.payload;
  const store = ledgerStoreForClient(client);
  const childWallet = lower(payload.child);
  const childMembershipId =
    membershipIdForChildWallet(childWallet) ||
    payload.child_membership_id ||
    childWallet;

  const type = lower(payload.type);
  const debtId = String(payload.debt_id || '').trim();
  const eventId = String(payload.event_id || input.id || '').trim();

  if (type === 'repay-settled') {
    const migrateJson = {
      type: 'repay-settled',
      wallet: childWallet,
      debt_id: debtId,
      amount: payload.amounts?.amount ?? payload.amount_raw,
      txHash: payload.tx_hash,
      event_id: eventId,
      timestamp: payload.timestamps?.recorded_at || new Date().toISOString(),
      mode,
      from: payload.from,
      to: payload.to,
    };
    const plan = buildLedgerMigratePlan([
      { json: migrateJson, fileBasename: `${childWallet}.ndjson` },
    ]);
    if (!plan.ok) {
      const err = new Error(plan.error || 'LPOST-04: debt repay plan failed');
      err.code = 'EJOURNAL_PERSIST_FAILED';
      throw err;
    }
    await applyLedgerMigratePlan(plan, store);
    return { id: eventId, mode, payload, table: 'debt_event' };
  }

  const principalRaw = payload.amounts?.amount
    ? BigInt(String(payload.amounts.amount))
    : 0n;
  if (type === 'create') {
    await store.insertDebt({
      id: debtId,
      child_membership_id: childMembershipId,
      mode,
      principal_raw: Number(principalRaw),
      comment: payload.comment || null,
      status: 'open',
      opened_at: payload.timestamps?.recorded_at || new Date().toISOString(),
      due_on: null,
    });
  }

  if (type === 'set-due') {
    const dueOn =
      payload.due === null || payload.due === undefined || payload.due === ''
        ? null
        : String(payload.due);
    if (typeof store.updateDebtDueOn === 'function') {
      await store.updateDebtDueOn(debtId, dueOn);
    } else {
      const debtRow = await store.findDebtById(debtId);
      if (debtRow) {
        debtRow.due_on = dueOn;
      }
    }
  }

  const kindMap = {
    create: 'create',
    fine: 'fine',
    'cancel-fine': 'cancel_fine',
    forgive: 'forgive',
    'set-due': 'set_due',
    'repay-intent': 'repay_intent',
    'repay-pending': 'repay_pending',
    'repay-failed': 'repay_failed',
    'sanction-add': 'sanction_add',
    'sanction-cancel': 'sanction_cancel',
    'closure-resolve': 'closure_resolve',
  };
  const kind = kindMap[type];
  if (!kind) {
    const err = new Error(`LPOST-04: unknown debt journal type ${type}`);
    err.code = 'EJOURNAL_PERSIST_FAILED';
    throw err;
  }
  await store.insertDebtEvent({
    _key: eventId ? `evt:${eventId}` : undefined,
    debt_id: debtId,
    kind,
    amount_raw: principalRaw > 0n ? Number(principalRaw) : null,
    posting_id: null,
    operation_id: payload.operation_id || (eventId ? `writer:debt:${eventId}` : null),
    sanction_id: payload.sanction_id || null,
    sanction_type: payload.sanction_type || null,
    gadget_minutes: payload.gadget_minutes || null,
    decision: payload.decisions?.[0]?.decision || null,
    comment: payload.comment || null,
    created_at: payload.timestamps?.recorded_at || new Date().toISOString(),
    _source_event_id: eventId || null,
  });

  return { id: eventId, mode, payload, table: 'debt_event' };
}

/**
 * Advance journal events → advance (+ postings on issue / full settle).
 */
async function writeAdvanceJournalPayload(client, input) {
  const mode = assertJournalMode(input.mode);
  const payload = input.payload;
  const store = ledgerStoreForClient(client);
  const childWallet = lower(payload.child);
  const advanceId = String(payload.advance_id || '').trim();
  const eventId = String(payload.event_id || input.id || '').trim();
  const type = lower(payload.type);

  if (type === 'issue' || type === 'settle-settled') {
    const migrateJson = {
      type: type === 'issue' ? 'issue' : 'settle',
      wallet: childWallet,
      advance_id: advanceId,
      amount: payload.amounts?.amount,
      txHash: payload.tx_hash,
      event_id: eventId,
      timestamp: payload.timestamps?.recorded_at || new Date().toISOString(),
      mode,
    };
    const plan = buildLedgerMigratePlan([
      { json: migrateJson, fileBasename: `${childWallet}.ndjson` },
    ]);
    if (!plan.ok) {
      const err = new Error(plan.error || 'LPOST-04: advance plan failed');
      err.code = 'EJOURNAL_PERSIST_FAILED';
      throw err;
    }
    await applyLedgerMigratePlan(plan, store);
    return { id: eventId, mode, payload, table: 'advance' };
  }

  const childMembershipId =
    membershipIdForChildWallet(childWallet) ||
    payload.child_membership_id ||
    childWallet;

  if (type === 'forgive') {
    const existing = await store.findAdvanceById(advanceId);
    if (existing) {
      await store.updateAdvance(advanceId, { status: 'forgiven' });
    } else {
      await store.insertAdvance({
        id: advanceId,
        child_membership_id: childMembershipId,
        mode,
        principal_raw: 0,
        comment: payload.comment || null,
        status: 'forgiven',
        issue_posting_id: null,
        settle_posting_id: null,
        opened_at: payload.timestamps?.recorded_at || new Date().toISOString(),
      });
    }
    return { id: eventId, mode, payload, table: 'advance' };
  }

  await store.insertAdvance({
    id: advanceId,
    child_membership_id: childMembershipId,
    mode,
    principal_raw: payload.amounts?.amount ? Number(payload.amounts.amount) : 0,
    comment: payload.comment || null,
    status: 'open',
    issue_posting_id: null,
    settle_posting_id: null,
    opened_at: payload.timestamps?.recorded_at || new Date().toISOString(),
  });

  return { id: eventId, mode, payload, table: 'advance' };
}

module.exports = {
  writeActivityJournalPayload,
  writeActivityJournalPayloadBatch,
  writeDebtJournalPayload,
  writeAdvanceJournalPayload,
  membershipIdForChildWallet,
};