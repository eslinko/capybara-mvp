'use strict';

/**
 * SOA-05 — debt.summary / debt.show domain reads (shared service).
 * Soft≠Live · reads only.
 */

const { getChildDebtPath } = require('../debt/debtPath');
const {
  projectDebtRemainder,
  resolveDebtEventAmount,
} = require('../debt/debtProjection');
const { appendDueChange, projectDue, isDebtOverdue, tallinnCalendarDate } = require('../debt/debtOverdue');
const { loadDebtLimitsFile, resolveChildLimits } = require('../debt/debtLimits');
const { formatRawAmount, AMOUNT_UNIT_RAW } = require('../debt/debtAmount');
const { openRepayOperations } = require('../debt/debtRepay');
const {
  activeSanctions,
  unresolvedSanctions,
  mergedGadgets,
} = require('../debt/debtSanctions');

/**
 * @param {string} message
 * @returns {Error}
 */
function validationError(message) {
  const error = new Error(message);
  error.code = 'EDEBT_VALIDATION';
  return error;
}

/**
 * @param {{
 *   env?: NodeJS.ProcessEnv,
 *   router: object,
 *   journalStore: object,
 *   debtRoot?: string,
 *   limitsPath?: string,
 *   now?: Date,
 *   decimals?: number | null,
 * }} deps
 */
function debtReadScope(deps) {
  const config = deps.router?.config;
  return {
    mode: config?.mode,
    chainId: String(config?.chainId ?? ''),
    token: config?.token?.address,
    pool: config?.parent?.address,
  };
}

/**
 * @param {{ env?: NodeJS.ProcessEnv, command?: { child?: string } }} deps
 * @returns {string}
 */
function debtReadChildName(deps) {
  const wallet = String(
    deps.command?.child ?? deps.env?.CAPYBARA_WALLET ?? '',
  )
    .trim()
    .toLowerCase();
  if (wallet !== 'tristan' && wallet !== 'bastian') {
    throw validationError('CAPYBARA_WALLET must be tristan or bastian for action 6');
  }
  return wallet;
}

/**
 * @param {{
 *   env?: NodeJS.ProcessEnv,
 *   router: object,
 *   journalStore: object,
 *   debtRoot?: string,
 *   decimals?: number | null,
 * }} deps
 */
async function debtReadTokenDecimals(deps) {
  if (deps.decimals != null) {
    return deps.decimals;
  }
  const token = deps.router?.capyToken;
  if (typeof token?.getDecimals === 'function') {
    return Number(await token.getDecimals());
  }
  throw validationError('token decimals are required for a debt amount');
}

/**
 * @param {{ journalStore: object, router: object }} deps
 * @param {string} child
 */
async function debtReadEventsFor(deps, child) {
  const { throwJournalStoreRequired } = require('../journals/FailClosedJournalStore');
  const store = deps.journalStore;
  if (!store || typeof store.listDebtPayloads !== 'function') {
    throwJournalStoreRequired(
      'debt read requires journalStore listDebtPayloads Soft≠Live',
    );
  }
  const scope = debtReadScope(deps);
  return Promise.resolve(
    store.listDebtPayloads({
      mode: scope.mode,
      child: String(child).trim().toLowerCase(),
    }),
  );
}

/**
 * @param {object} deps
 * @param {string} child
 */
function debtReadJournalFile(deps, child) {
  return getChildDebtPath({
    child,
    scope: debtReadScope(deps),
    debtRoot: deps.debtRoot,
    mode: debtReadScope(deps).mode,
  });
}

/**
 * @param {Array<Record<string, unknown>>} events
 * @param {string} debtId
 * @returns {Array<{ fineId: string, amount: string, reason: string }>}
 */
function activeFinesOnCard(events, debtId) {
  const cancelledIds = new Set();
  for (const event of events) {
    if (event?.debt_id !== debtId || event.type !== 'cancel-fine') {
      continue;
    }
    if (event.operation_id != null && String(event.operation_id).trim()) {
      cancelledIds.add(String(event.operation_id).trim());
    }
  }
  const fines = [];
  for (const event of events) {
    if (event?.debt_id !== debtId || event.type !== 'fine') {
      continue;
    }
    const fineId = String(event.event_id ?? '').trim();
    if (!fineId || cancelledIds.has(fineId)) {
      continue;
    }
    const raw = resolveDebtEventAmount(event);
    const amount = typeof raw === 'string' ? raw : String(raw ?? '0');
    fines.push({
      fineId,
      amount,
      reason: typeof event.comment === 'string' ? event.comment : '',
    });
  }
  return fines;
}

/**
 * @param {Array<Record<string, unknown>>} events
 * @param {string} debtId
 * @param {number} decimals
 * @param {Date} now
 */
function debtCardFor(events, debtId, decimals, now) {
  let original = 0n;
  let fines = 0n;
  let settled = 0n;
  let forgiven = 0n;
  for (const event of events) {
    if (event?.debt_id !== debtId) {
      continue;
    }
    const raw = resolveDebtEventAmount(event);
    const amount = typeof raw === 'string' ? BigInt(raw) : 0n;
    if (event.type === 'create') {
      original += amount;
    } else if (event.type === 'fine') {
      fines += amount;
    } else if (event.type === 'cancel-fine') {
      fines -= amount;
    } else if (event.type === 'repay-settled') {
      settled += amount;
    } else if (event.type === 'forgive') {
      forgiven += amount;
    }
  }
  const remainder = projectDebtRemainder(events, debtId);
  const due = projectDue(events, debtId);
  const create = events.find((event) => event?.debt_id === debtId && event.type === 'create');
  const comment = typeof create?.comment === 'string' ? create.comment : '';
  return {
    debtId,
    amount_unit: AMOUNT_UNIT_RAW,
    original: original.toString(),
    fines: fines.toString(),
    settled: settled.toString(),
    forgiven: forgiven.toString(),
    remainder: remainder.toString(),
    original_human: formatRawAmount(original, decimals),
    settled_human: formatRawAmount(settled, decimals),
    fines_human: formatRawAmount(fines, decimals),
    forgiven_human: formatRawAmount(forgiven, decimals),
    remainder_human: formatRawAmount(remainder, decimals),
    comment,
    due: due.due,
    dueHistory: due.history,
    overdue: isDebtOverdue({ due: due.due, now, remainder }),
    pending: openRepayOperations(events, debtId).length > 0,
    closureHandoff: remainder === 0n,
    pendingResolve: remainder === 0n && unresolvedSanctions(events, debtId).length > 0,
    sanctions: activeSanctions(events, debtId).map((event) => ({
      sanctionId: event.sanction_id,
      type: event.sanction_type,
      reason: event.comment ?? '',
      dates: event.dates ?? [],
    })),
    activeFines: activeFinesOnCard(events, debtId),
  };
}

/**
 * @param {object} deps
 */
async function runDebtSummaryRead(deps) {
  const limitsEnv = deps.env ?? {};
  const child = debtReadChildName(deps);
  const events = await debtReadEventsFor(deps, child);
  const ids = [];
  const seen = new Set();
  for (const event of events) {
    if (typeof event.debt_id === 'string' && !seen.has(event.debt_id)) {
      seen.add(event.debt_id);
      ids.push(event.debt_id);
    }
  }
  const decimals = await debtReadTokenDecimals(deps);
  const now = deps.now ?? new Date();
  const debts = ids.map((debtId) => debtCardFor(events, debtId, decimals, now));
  const outstanding = debts.reduce((sum, card) => sum + BigInt(card.remainder), 0n);
  /** START_GADGET_MINUTES — debtLimits.js fail-soft default when limits file absent (MHARD-07). */
  const FAILSOFT_GADGET_MINUTES = '60';
  let gadgetMinutes = FAILSOFT_GADGET_MINUTES;
  try {
    const loaded = await loadDebtLimitsFile(deps.limitsPath);
    const limits = resolveChildLimits(loaded, child, limitsEnv);
    gadgetMinutes = limits.gadgetMinutes.toString();
  } catch (error) {
    if (error?.code !== 'EDEBT_LIMITS') {
      throw error;
    }
  }
  const gadgets = mergedGadgets(events, tallinnCalendarDate(now), gadgetMinutes);
  return {
    ok: true,
    action: 6,
    op: 'summary',
    confirmed: false,
    child,
    amount_unit: AMOUNT_UNIT_RAW,
    outstanding: outstanding.toString(),
    outstanding_human: formatRawAmount(outstanding, decimals),
    journalPath: debtReadJournalFile(deps, child),
    scope: debtReadScope(deps),
    mode: debtReadScope(deps).mode,
    debts,
    gadgets: gadgets.current,
    gadgetHistory: gadgets.history,
    unresolvedClosures: debts.filter((card) => card.pendingResolve).map((card) => card.debtId),
  };
}

/**
 * @param {object} deps
 */
async function runDebtShowRead(deps) {
  const child = debtReadChildName(deps);
  const debtId = String(
    deps.command?.debtId ?? deps.env?.CAPYBARA_DEBT_ID ?? '',
  ).trim();
  if (!debtId) {
    throw validationError('CAPYBARA_DEBT_ID is required');
  }
  const events = await debtReadEventsFor(deps, child);
  if (!events.some((event) => event.debt_id === debtId)) {
    throw validationError(`debt_id not found: ${debtId}`);
  }
  const decimals = await debtReadTokenDecimals(deps);
  const now = deps.now ?? new Date();
  return {
    ok: true,
    action: 6,
    op: 'show',
    confirmed: false,
    child,
    amount_unit: AMOUNT_UNIT_RAW,
    journalPath: debtReadJournalFile(deps, child),
    scope: debtReadScope(deps),
    mode: debtReadScope(deps).mode,
    card: debtCardFor(events, debtId, decimals, now),
  };
}

module.exports = {
  runDebtSummaryRead,
  runDebtShowRead,
  debtCardFor,
  validationError,
};