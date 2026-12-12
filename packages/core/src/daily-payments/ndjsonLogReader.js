'use strict';

const fs = require('fs/promises');
const path = require('path');
const { CAPYBARA_ROOT } = require('../env-path');
const { throwJournalStoreRequired } = require('../journals/FailClosedJournalStore');

/** Archive NDJSON tree — migrate / operator tooling only; ≠ runtime SoT (SOA-04). */
const ARCHIVE_NDJSON_LOG_DIR = path.join(CAPYBARA_ROOT, 'logs', 'capybara');
/** @deprecated use ARCHIVE_NDJSON_LOG_DIR — same path, archive semantics */
const DEFAULT_LOG_DIR = ARCHIVE_NDJSON_LOG_DIR;
const MOCK_LOG_SUBDIR = 'mock';

/** Runtime reconcile/writes require journalStore (§4 tables); NDJSON files are not SoT. */
const RUNTIME_NDJSON_NOT_SOT = true;

/**
 * @param {string} [logDir]
 * @returns {string}
 */
function getProdLogDir(logDir = DEFAULT_LOG_DIR) {
  return logDir;
}

/**
 * @param {string} [logDir]
 * @returns {string}
 */
function getMockLogDir(logDir = DEFAULT_LOG_DIR) {
  return path.join(getProdLogDir(logDir), MOCK_LOG_SUBDIR);
}

/**
 * @param {string} [logDir]
 * @param {'mock'|'gfl_reality'} mode
 * @returns {string}
 */
function resolveLogDirForMode(logDir, mode) {
  return mode === 'gfl_reality' ? getProdLogDir(logDir) : getMockLogDir(logDir);
}

/**
 * @param {string} wallet
 * @param {string} [logDir]
 * @returns {string}
 */
function getWalletLogPath(wallet, logDir = DEFAULT_LOG_DIR) {
  const key = String(wallet).toLowerCase().trim();
  return path.join(logDir, `${key}.ndjson`);
}

/**
 * LPOST-08 — §4 allowance_line cursor; no ndjson file read.
 * @param {string} wallet
 * @param {string} [logDir]
 * @param {{ journalStore?: { listAllowanceLines?: Function }|null, mode?: string }} [opts]
 * @returns {Promise<string|null>} latest YYYY-MM-DD
 */
async function readLastLogDate(wallet, logDir = DEFAULT_LOG_DIR, opts = {}) {
  void logDir;
  const journalStore = opts?.journalStore ?? null;
  const mode = opts?.mode ?? 'gfl_reality';
  if (
    !journalStore ||
    typeof journalStore.listAllowanceLines !== 'function'
  ) {
    throwJournalStoreRequired(
      'readLastLogDate requires journalStore with listAllowanceLines Soft≠Live',
    );
  }
  const child = String(wallet).toLowerCase().trim();
  const rows = await Promise.resolve(
    journalStore.listAllowanceLines({ mode, child }),
  );
  let lastDate = null;
  for (const row of rows) {
    const date = row?.date ?? row?.day;
    if (date && (!lastDate || date > lastDate)) {
      lastDate = date;
    }
  }
  return lastDate;
}

/**
 * @param {string} wallet
 * @param {string} [logDir]
 * @returns {Promise<Set<string>>}
 */
/** Archive-only: reads historical `*.ndjson` for migrate/operator; not runtime SoT path. */
async function readExistingDayDates(wallet, logDir = DEFAULT_LOG_DIR) {
  const filePath = getWalletLogPath(wallet, logDir);
  const dates = new Set();
  let content;
  try {
    content = await fs.readFile(filePath, 'utf8');
  } catch (error) {
    if (error && error.code === 'ENOENT') {
      return dates;
    }
    throw error;
  }

  for (const line of content.split('\n').map((l) => l.trim()).filter(Boolean)) {
    try {
      const row = JSON.parse(line);
      if (row.type === 'day' && row.date) {
        dates.add(row.date);
      }
    } catch {
      continue;
    }
  }
  return dates;
}

/**
 * LPOST-08 — actual_raw from allowance_line per day; no ndjson file read.
 * @param {string} wallet
 * @param {string[]} periodDays
 * @param {string} [logDir]
 * @param {{ journalStore?: { listAllowanceLines?: Function }|null, mode?: string }} [opts]
 * @returns {Promise<Record<string, bigint>>}
 */
async function actualByDayFromJournal(
  wallet,
  periodDays,
  logDir = DEFAULT_LOG_DIR,
  opts = {},
) {
  void logDir;
  const periodSet = new Set(periodDays);
  /** @type {Record<string, bigint>} */
  const actualByDay = {};
  for (const day of periodDays) {
    actualByDay[day] = 0n;
  }

  const journalStore = opts?.journalStore ?? null;
  const mode = opts?.mode ?? 'gfl_reality';
  if (
    !journalStore ||
    typeof journalStore.listAllowanceLines !== 'function'
  ) {
    throwJournalStoreRequired(
      'actualByDayFromJournal requires journalStore with listAllowanceLines Soft≠Live',
    );
  }
  const child = String(wallet).toLowerCase().trim();
  const rows = await Promise.resolve(
    journalStore.listAllowanceLines({ mode, child }),
  );
  for (const row of rows) {
    const date = row?.date ?? row?.day;
    const actual = row?.actual ?? row?.actual_raw;
    if (date) {
      addJournalAmount(actualByDay, periodSet, date, actual);
    }
  }
  return actualByDay;
}

/**
 * @param {Record<string, bigint>} actualByDay
 * @param {Set<string>} periodSet
 * @param {unknown} date
 * @param {unknown} raw
 */
function addJournalAmount(actualByDay, periodSet, date, raw) {
  if (typeof date !== 'string' || !periodSet.has(date)) {
    return;
  }
  if (raw === undefined || raw === null || String(raw).trim() === '') {
    return;
  }
  let value;
  try {
    value = BigInt(String(raw).trim());
  } catch {
    return;
  }
  actualByDay[date] += value;
}

module.exports = {
  ARCHIVE_NDJSON_LOG_DIR,
  DEFAULT_LOG_DIR,
  RUNTIME_NDJSON_NOT_SOT,
  MOCK_LOG_SUBDIR,
  getProdLogDir,
  getMockLogDir,
  resolveLogDirForMode,
  getWalletLogPath,
  readLastLogDate,
  readExistingDayDates,
  actualByDayFromJournal,
};