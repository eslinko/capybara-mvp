'use strict';

/**
 * SOA-05 — advance.summary / advance.show domain reads (shared service).
 * Soft≠Live · reads only.
 */

const { getChildAdvancePath } = require('../advance/advancePath');
const {
  projectAdvanceRemainder,
  resolveAdvanceEventAmount,
} = require('../advance/advanceProjection');
const { formatRawAmount, AMOUNT_UNIT_RAW } = require('../debt/debtAmount');
const { advanceLedgerCommandToEnvShim } = require('./advanceLedgerCommand');

/**
 * @param {string} message
 * @returns {Error}
 */
function validationError(message) {
  const error = new Error(message);
  error.code = 'EADVANCE_VALIDATION';
  return error;
}

/**
 * @param {{ router: object }} deps
 */
function advanceReadScope(deps) {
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
 */
function advanceReadChildName(deps) {
  const wallet = String(
    deps.command?.child ?? deps.env?.CAPYBARA_WALLET ?? '',
  ).trim().toLowerCase();
  if (wallet !== 'tristan' && wallet !== 'bastian') {
    throw validationError('CAPYBARA_WALLET must be tristan or bastian for action 7');
  }
  return wallet;
}

/**
 * @param {{ journalStore: object, router: object }} deps
 * @param {string} child
 */
async function advanceReadEventsFor(deps, child) {
  const { throwJournalStoreRequired } = require('../journals/FailClosedJournalStore');
  const store = deps.journalStore;
  if (!store || typeof store.listAdvancePayloads !== 'function') {
    throwJournalStoreRequired(
      'advance read requires journalStore listAdvancePayloads Soft≠Live',
    );
  }
  const scope = advanceReadScope(deps);
  return Promise.resolve(
    store.listAdvancePayloads({
      mode: scope.mode,
      child: String(child).trim().toLowerCase(),
    }),
  );
}

/**
 * @param {object} deps
 * @param {string} child
 */
function advanceReadJournalFile(deps, child) {
  return getChildAdvancePath({
    child,
    scope: advanceReadScope(deps),
    advanceRoot: deps.advanceRoot,
    mode: advanceReadScope(deps).mode,
  });
}

/**
 * @param {{ router: object, decimals?: number | null }} deps
 */
async function advanceReadTokenDecimals(deps) {
  if (deps.decimals != null) {
    return deps.decimals;
  }
  const token = deps.router?.capyToken;
  if (typeof token?.getDecimals === 'function') {
    return Number(await token.getDecimals());
  }
  throw validationError('token decimals are required for an advance amount');
}

/**
 * @param {Array<Record<string, unknown>>} events
 * @param {string} advanceId
 * @param {number} decimals
 */
function advanceCardFor(events, advanceId, decimals) {
  const mine = events.filter((event) => event.advance_id === advanceId);
  const issue = mine.find((event) => event.type === 'issue');
  const remainder = projectAdvanceRemainder(events, advanceId);
  const issueAmount = resolveAdvanceEventAmount(issue);
  const original = issueAmount != null ? BigInt(String(issueAmount)) : 0n;
  return {
    advanceId,
    comment: issue?.comment ?? '',
    original: original.toString(),
    original_human: formatRawAmount(original, decimals),
    remainder: remainder.toString(),
    remainder_human: formatRawAmount(remainder, decimals),
    txHash: issue?.tx_hash ?? '',
    recordedAt: issue?.timestamps?.recorded_at ?? '',
  };
}

/**
 * @param {Array<Record<string, unknown>>} events
 */
function advanceIdsFromEvents(events) {
  const ids = [];
  const seen = new Set();
  for (const event of events) {
    if (typeof event.advance_id === 'string' && !seen.has(event.advance_id)) {
      seen.add(event.advance_id);
      ids.push(event.advance_id);
    }
  }
  return ids;
}

/**
 * @param {object} deps
 */
async function runAdvanceSummaryRead(deps) {
  const child = advanceReadChildName(deps);
  const events = await advanceReadEventsFor(deps, child);
  const decimals = await advanceReadTokenDecimals(deps);
  const advances = advanceIdsFromEvents(events)
    .map((advanceId) => advanceCardFor(events, advanceId, decimals))
    .filter((card) => BigInt(String(card.remainder)) > 0n);
  const outstanding = advances.reduce(
    (sum, card) => sum + BigInt(String(card.remainder)),
    0n,
  );
  return {
    ok: true,
    action: 7,
    op: 'summary',
    confirmed: false,
    child,
    amount_unit: AMOUNT_UNIT_RAW,
    outstanding: outstanding.toString(),
    outstanding_human: formatRawAmount(outstanding, decimals),
    journalPath: advanceReadJournalFile(deps, child),
    scope: advanceReadScope(deps),
    mode: advanceReadScope(deps).mode,
    advances,
  };
}

/**
 * @param {object} deps
 */
async function runAdvanceShowRead(deps) {
  const child = advanceReadChildName(deps);
  const envBag =
    deps.env ?? (deps.command ? advanceLedgerCommandToEnvShim(deps.command) : {});
  const advanceId = String(
    deps.command?.advanceId ?? envBag.CAPYBARA_ADVANCE_ID ?? '',
  ).trim();
  if (!advanceId) {
    throw validationError('CAPYBARA_ADVANCE_ID is required');
  }
  const events = await advanceReadEventsFor(deps, child);
  const history = events.filter((event) => event.advance_id === advanceId);
  if (history.length === 0) {
    throw validationError(`advance_id not found: ${advanceId}`);
  }
  const decimals = await advanceReadTokenDecimals(deps);
  return {
    ok: true,
    action: 7,
    op: 'show',
    confirmed: false,
    child,
    amount_unit: AMOUNT_UNIT_RAW,
    journalPath: advanceReadJournalFile(deps, child),
    scope: advanceReadScope(deps),
    mode: advanceReadScope(deps).mode,
    card: advanceCardFor(events, advanceId, decimals),
    history,
  };
}

module.exports = {
  runAdvanceSummaryRead,
  runAdvanceShowRead,
  advanceCardFor,
  validationError,
};