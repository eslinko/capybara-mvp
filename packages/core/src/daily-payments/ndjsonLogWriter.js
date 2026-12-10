'use strict';

const crypto = require('crypto');
const fs = require('fs/promises');
const {
  DEFAULT_LOG_DIR,
  getWalletLogPath,
  readExistingDayDates,
  resolveLogDirForMode,
} = require('./ndjsonLogReader');
const { assertJournalMode } = require('../journals/journalMode');
const {
  resolveJournalBindOrNull,
  throwBindRequired,
} = require('../journals/membershipBindLookup');
const { prepareColumnsPrimaryJournalAppend } = require('../journals/columnsPrimaryWrite');

/**
 * @param {string} logDir
 * @returns {Promise<void>}
 */
async function ensureLogDir(logDir = DEFAULT_LOG_DIR) {
  await fs.mkdir(logDir, { recursive: true });
}

/**
 * @param {{
 *   wallet: string,
 *   breakdown: Array<{ date: string, expected: bigint, actual: bigint, match: boolean, owed: bigint }>,
 *   payment?: {
 *     paidTotal: bigint,
 *     txHash: string,
 *     confirmed: boolean,
 *     mock?: boolean,
 *     date?: string,
 *     period?: { from: string, to: string },
 *     days?: string[],
 *     from?: string,
 *     to?: string,
 *     block?: number|null,
 *     timestamp?: string,
 *     launched_by?: string,
 *     mode?: string,
 *   }|null,
 *   logDir?: string,
 *   mode?: 'mock'|'gfl_reality',
 *   journalStore?: { appendActivity: Function }|null,
 * }} params
 * @returns {Promise<string>} file path written
 */
async function appendDailyPaymentsLog(params) {
  const {
    wallet,
    breakdown,
    payment = null,
    logDir = DEFAULT_LOG_DIR,
    mode = 'gfl_reality',
    journalStore = null,
  } = params;

  const dayRows = breakdown.map((day) => ({
    type: 'day',
    date: day.date,
    expected: day.expected.toString(),
    actual: day.actual.toString(),
    match: day.match,
    owed: day.owed.toString(),
    wallet: String(wallet).toLowerCase().trim(),
  }));

  let paymentRow = null;
  if (payment) {
    paymentRow = {
      type: 'payment',
      paid_total: payment.paidTotal.toString(),
      date: payment.date ?? payment.period?.to ?? null,
      txHash: payment.txHash,
      confirmed: payment.confirmed,
      mock: Boolean(payment.mock),
      wallet: String(wallet).toLowerCase().trim(),
    };
    if (payment.period) paymentRow.period = payment.period;
    if (payment.days) paymentRow.days = payment.days;
    if (payment.from) paymentRow.from = payment.from;
    if (payment.to) paymentRow.to = payment.to;
    if (payment.block !== undefined) paymentRow.block = payment.block;
    if (payment.timestamp) paymentRow.timestamp = payment.timestamp;
    if (payment.launched_by) paymentRow.launched_by = payment.launched_by;
    if (payment.mode) paymentRow.mode = payment.mode;
  }

  // Soft≠Live JCUT-02 / AC-J03: store Present → NDJSON not primary Soft.
  if (journalStore && typeof journalStore.appendActivity === 'function') {
    const journalMode = assertJournalMode(mode);
    // Soft≠Live JNORM-03 — wallet name → bind Soft; FailClosed on gfl_reality Soft.
    const bind = resolveJournalBindOrNull({
      walletName: wallet,
      txAddress: params.txAddress ?? params.walletAddress,
      addressMap: params.addressMap,
      membershipsByAddress: params.membershipsByAddress,
      user_id: params.user_id,
      family_id: params.family_id,
      membershipLookup: params.membershipLookup,
      membershipLookupByAddress: params.membershipLookupByAddress,
      memberships: params.memberships,
      bind:
        params.bind ||
        (params.user_id != null
          ? { user_id: params.user_id, family_id: params.family_id }
          : undefined),
    });
    if (journalMode === 'gfl_reality' && !bind?.user_id) {
      throwBindRequired();
    }
    const bindFields = bind?.user_id
      ? {
          user_id: bind.user_id,
          ...(bind.family_id ? { family_id: bind.family_id } : {}),
          bind,
        }
      : {};
    for (const row of dayRows) {
      const dayAppend = prepareColumnsPrimaryJournalAppend({
        kind: 'activity',
        id: `day:${row.wallet}:${row.date}`,
        mode: journalMode,
        payload: row,
        ...bindFields,
      });
      if (!dayAppend.payload) dayAppend.payload = row;
      await Promise.resolve(journalStore.appendActivity(dayAppend));
    }
    if (paymentRow) {
      const payAppend = prepareColumnsPrimaryJournalAppend({
        kind: 'activity',
        id: `pay:${paymentRow.wallet}:${paymentRow.txHash || paymentRow.date}`,
        mode: journalMode,
        payload: paymentRow,
        ...bindFields,
      });
      if (!payAppend.payload) payAppend.payload = paymentRow;
      await Promise.resolve(journalStore.appendActivity(payAppend));
    }
    return `postgres:ledger:${wallet}:daily`;
  }

  const targetLogDir = resolveLogDirForMode(logDir, mode);
  await ensureLogDir(targetLogDir);
  const filePath = getWalletLogPath(wallet, targetLogDir);
  const existingDates = await readExistingDayDates(wallet, targetLogDir);

  const lines = dayRows
    .filter((day) => !existingDates.has(day.date))
    .map((day) => {
      const { wallet: _w, ...rest } = day;
      return JSON.stringify(rest);
    });

  if (paymentRow) {
    const { wallet: _w, ...rest } = paymentRow;
    lines.push(JSON.stringify(rest));
  }

  await fs.appendFile(filePath, lines.length > 0 ? `${lines.join('\n')}\n` : '', 'utf8');
  return filePath;
}

/**
 * Serialize a typed ledger entry to one NDJSON line (bigint → string).
 * @param {object} entry
 * @returns {string}
 */
function serializeTypedLedgerEntry(entry) {
  return JSON.stringify(
    Object.fromEntries(
      Object.entries(entry).map(([key, value]) => {
        if (typeof value === 'bigint') {
          return [key, value.toString()];
        }
        return [key, value];
      })
    )
  );
}

/**
 * Append a single typed ledger row (charge, sweep, etc.) to per-wallet NDJSON.
 * @param {{
 *   wallet: string,
 *   entry: object,
 *   logDir?: string,
 *   mode?: 'mock'|'gfl_reality',
 * }} params
 * @returns {Promise<string>}
 */
async function appendTypedLedgerEntry(params) {
  const {
    wallet,
    entry,
    logDir = DEFAULT_LOG_DIR,
    mode = 'gfl_reality',
    journalStore = null,
    txAddress,
    walletAddress,
    addressMap,
    membershipsByAddress,
    user_id,
    family_id,
    membershipLookup,
    membershipLookupByAddress,
    memberships,
    bind,
  } = params;
  return appendTypedLedgerEntries({
    wallet,
    entries: [entry],
    logDir,
    mode,
    journalStore,
    txAddress,
    walletAddress,
    addressMap,
    membershipsByAddress,
    user_id,
    family_id,
    membershipLookup,
    membershipLookupByAddress,
    memberships,
    bind,
  });
}

/**
 * Append one or more typed ledger rows in a single durable `appendFile`
 * (atomic pair: activity_validated + payout cannot half-land).
 * PGDUR-04: when `journalStore` Present → Postgres/memory **primary**;
 * NDJSON file write skipped (archive residual; not sole SoT). Soft≠Live.
 * @param {{
 *   wallet: string,
 *   entries: object[],
 *   logDir?: string,
 *   mode?: 'mock'|'gfl_reality',
 *   journalStore?: { appendActivity: Function },
 * }} params
 * @returns {Promise<string>}
 */
async function appendTypedLedgerEntries(params) {
  const {
    wallet,
    entries,
    logDir = DEFAULT_LOG_DIR,
    mode = 'gfl_reality',
    journalStore = null,
  } = params;
  if (!Array.isArray(entries) || entries.length === 0) {
    throw new Error('appendTypedLedgerEntries: entries must be a non-empty array');
  }

  if (
    journalStore &&
    typeof journalStore.appendActivity === 'function'
  ) {
    const journalMode = assertJournalMode(mode);
    // Soft≠Live JNORM-03 — wallet name → bind Soft; FailClosed on gfl_reality Soft.
    const bind = resolveJournalBindOrNull({
      walletName: wallet,
      txAddress: params.txAddress ?? params.walletAddress,
      addressMap: params.addressMap,
      membershipsByAddress: params.membershipsByAddress,
      user_id: params.user_id,
      family_id: params.family_id,
      membershipLookup: params.membershipLookup,
      membershipLookupByAddress: params.membershipLookupByAddress,
      memberships: params.memberships,
      bind:
        params.bind ||
        (params.user_id != null
          ? { user_id: params.user_id, family_id: params.family_id }
          : undefined),
    });
    if (journalMode === 'gfl_reality' && !bind?.user_id) {
      throwBindRequired();
    }
    const bindFields = bind?.user_id
      ? {
          user_id: bind.user_id,
          ...(bind.family_id ? { family_id: bind.family_id } : {}),
          bind,
        }
      : {};
    for (const entry of entries) {
      const plain = JSON.parse(serializeTypedLedgerEntry(entry));
      const id =
        (typeof plain.submission_id === 'string' && plain.submission_id) ||
        (typeof plain.event_id === 'string' && plain.event_id) ||
        `act-${crypto.randomBytes(8).toString('hex')}`;
      const actAppend = prepareColumnsPrimaryJournalAppend({
        kind: 'activity',
        id: `${id}:${plain.type || 'entry'}`,
        mode: journalMode,
        payload: plain,
        ...bindFields,
      });
      if (!actAppend.payload) actAppend.payload = plain;
      await Promise.resolve(journalStore.appendActivity(actAppend));
    }
    return `postgres:ledger:${wallet}:${entries.length}`;
  }

  const targetLogDir = resolveLogDirForMode(logDir, mode);
  await ensureLogDir(targetLogDir);
  const filePath = getWalletLogPath(wallet, targetLogDir);

  const payload = `${entries.map(serializeTypedLedgerEntry).join('\n')}\n`;
  await fs.appendFile(filePath, payload, 'utf8');
  return filePath;
}

module.exports = {
  ensureLogDir,
  appendDailyPaymentsLog,
  appendTypedLedgerEntry,
  appendTypedLedgerEntries,
  serializeTypedLedgerEntry,
};
