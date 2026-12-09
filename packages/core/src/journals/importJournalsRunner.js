'use strict';

/**
 * Soft≠Live JCUT-03 — discover NDJSON sources + dry-run/apply into journalStore.
 * Soft runner ≠ invent Live Pass / REQ-14 Done (Live apply evidence → JCUT-05).
 * Arch: 02-import-contracts Q2 · Q5 · Q8 · U3.
 */

const fs = require('fs/promises');
const path = require('path');
const { assertJournalMode } = require('./journalMode');
const { resolveIdempotentJournalId } = require('./importJournalId');
const { prepareColumnsPrimaryJournalAppend } = require('./columnsPrimaryWrite');

/**
 * @param {unknown} err
 * @returns {boolean}
 */
function isDuplicateError(err) {
  if (!err || typeof err !== 'object') return false;
  if (err.code === 'EJOURNAL_DUPLICATE') return true;
  const msg = String(err.message || '');
  return /duplicate|unique|already exists/i.test(msg);
}

/**
 * @param {string} filePath
 * @returns {Promise<object[]>}
 */
async function readNdjsonLines(filePath) {
  let content;
  try {
    content = await fs.readFile(filePath, 'utf8');
  } catch (error) {
    if (error && error.code === 'ENOENT') return [];
    throw error;
  }
  const out = [];
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const row = JSON.parse(trimmed);
      if (row && typeof row === 'object') out.push(row);
    } catch {
      // skip malformed Soft
    }
  }
  return out;
}

/**
 * @param {string} dir
 * @returns {Promise<string[]>}
 */
async function listDirSafe(dir) {
  try {
    return await fs.readdir(dir);
  } catch (error) {
    if (error && error.code === 'ENOENT') return [];
    throw error;
  }
}

/**
 * @param {string} dir
 * @returns {Promise<boolean>}
 */
async function isDir(dir) {
  try {
    const st = await fs.stat(dir);
    return st.isDirectory();
  } catch {
    return false;
  }
}

/**
 * Infer mode from path under logs/capybara Soft.
 * @param {string} relativePath posix-ish relative
 * @param {object} payload
 * @returns {'mock'|'gfl_reality'}
 */
function inferMode(relativePath, payload) {
  if (payload && (payload.mode === 'mock' || payload.mode === 'gfl_reality')) {
    return payload.mode;
  }
  const norm = relativePath.replace(/\\/g, '/');
  if (
    /(^|\/)mock(\/|$)/.test(norm) ||
    /(^|\/)debt\/mock(\/|$)/.test(norm) ||
    /(^|\/)advance\/mock(\/|$)/.test(norm)
  ) {
    return 'mock';
  }
  // scopeKey often starts with mode--
  const parts = norm.split('/');
  for (const part of parts) {
    if (part.startsWith('mock--')) return 'mock';
    if (part.startsWith('gfl_reality--')) return 'gfl_reality';
  }
  return 'gfl_reality';
}

/**
 * Discover importable NDJSON sources under logs root Soft (Q5).
 * @param {string} logsRoot
 * @returns {Promise<Array<{
 *   kind: 'activity'|'debt'|'advance',
 *   filePath: string,
 *   relativePath: string,
 *   wallet: string,
 *   mode: 'mock'|'gfl_reality',
 * }>>}
 */
async function discoverImportSources(logsRoot) {
  const root = path.resolve(logsRoot);
  /** @type {Array<object>} */
  const sources = [];

  /**
   * @param {string} absDir
   * @param {string} relBase
   * @param {'activity'|'debt'|'advance'} kind
   */
  async function walkNdjson(absDir, relBase, kind) {
    const names = await listDirSafe(absDir);
    for (const name of names) {
      const abs = path.join(absDir, name);
      const rel = relBase ? `${relBase}/${name}` : name;
      if (await isDir(abs)) {
        // skip nested debt/advance from activity walk at root
        if (kind === 'activity' && (name === 'debt' || name === 'advance')) {
          continue;
        }
        await walkNdjson(abs, rel, kind);
        continue;
      }
      if (!name.endsWith('.ndjson')) continue;
      const stem = name.slice(0, -'.ndjson'.length).toLowerCase();
      const probePayload = {};
      const mode = inferMode(rel, probePayload);
      sources.push({
        kind,
        filePath: abs,
        relativePath: rel,
        wallet: stem,
        mode,
      });
    }
  }

  // activity: root + mock (exclude debt/advance trees)
  await walkNdjson(root, '', 'activity');
  // debt / advance dedicated trees (include mock subdirs)
  const debtRoot = path.join(root, 'debt');
  if (await isDir(debtRoot)) {
    await walkNdjson(debtRoot, 'debt', 'debt');
  }
  const advanceRoot = path.join(root, 'advance');
  if (await isDir(advanceRoot)) {
    await walkNdjson(advanceRoot, 'advance', 'advance');
  }

  // walkNdjson on root already descended into debt/advance if present —
  // we skipped those dirs for activity. Separate walks cover them.
  // But root walk may have picked activity files only. Good.

  // Deduplicate by filePath (activity walk never enters debt/advance)
  const seen = new Set();
  return sources.filter((s) => {
    if (seen.has(s.filePath)) return false;
    seen.add(s.filePath);
    return true;
  });
}

/**
 * @param {{
 *   kind: 'activity'|'debt'|'advance',
 *   store: object,
 *   id: string,
 *   mode: string,
 *   payload: object,
 * }} args
 */
async function appendByKind(args) {
  const { kind, store, id, mode, payload } = args;
  const legacyUnbound =
    mode === 'gfl_reality' &&
    payload?.user_id == null &&
    payload?.bind?.user_id == null;
  const userId = payload?.user_id ?? payload?.bind?.user_id ?? null;
  const appendOpts = prepareColumnsPrimaryJournalAppend({
    kind,
    id,
    mode,
    payload,
    legacyUnbound,
    ...(userId != null
      ? {
          user_id: userId,
          family_id: payload?.family_id ?? payload?.bind?.family_id,
        }
      : {}),
  });
  if (kind === 'activity') {
    return store.appendActivity(appendOpts);
  }
  if (kind === 'debt') {
    return store.appendDebt(appendOpts);
  }
  if (kind === 'advance') {
    return store.appendAdvance(appendOpts);
  }
  const err = new Error(`unknown journal kind: ${kind}`);
  err.code = 'EJOURNAL_BAD_KIND';
  throw err;
}

/**
 * Dry-run or apply import Soft.
 * @param {{
 *   logsRoot: string,
 *   journalStore: {
 *     appendActivity: Function,
 *     appendDebt: Function,
 *     appendAdvance: Function,
 *   },
 *   dryRun?: boolean,
 *   modeFilter?: 'mock'|'gfl_reality'|null,
 * }} opts
 * @returns {Promise<{
 *   dryRun: boolean,
 *   sources: number,
 *   byKind: Record<string, { read: number, inserted: number, skipped: number }>,
 *   totalRead: number,
 *   totalInserted: number,
 *   totalSkipped: number,
 * }>}
 */
async function runImportJournals(opts) {
  if (!opts || typeof opts.logsRoot !== 'string' || !opts.logsRoot.trim()) {
    const err = new Error('logsRoot required');
    err.code = 'EIMPORT_BAD_ROOT';
    throw err;
  }
  // Safer operator default: dry-run unless apply:true or dryRun:false Soft.
  const effectiveDryRun =
    opts.apply === true ? false : opts.dryRun === false ? false : true;

  const store = opts.journalStore;
  if (!effectiveDryRun) {
    if (
      !store ||
      typeof store.appendActivity !== 'function' ||
      typeof store.appendDebt !== 'function' ||
      typeof store.appendAdvance !== 'function'
    ) {
      const err = new Error(
        'journalStore with appendActivity/Debt/Advance required for apply',
      );
      err.code = 'EIMPORT_NO_STORE';
      throw err;
    }
  }

  const modeFilter =
    opts.modeFilter === 'mock' || opts.modeFilter === 'gfl_reality'
      ? opts.modeFilter
      : null;

  const byKind = {
    activity: { read: 0, inserted: 0, skipped: 0 },
    debt: { read: 0, inserted: 0, skipped: 0 },
    advance: { read: 0, inserted: 0, skipped: 0 },
  };

  let sources = await discoverImportSources(opts.logsRoot);
  if (modeFilter) {
    sources = sources.filter((s) => s.mode === modeFilter);
  }

  for (const src of sources) {
    const lines = await readNdjsonLines(src.filePath);
    for (const payload of lines) {
      const mode = assertJournalMode(
        payload.mode === 'mock' || payload.mode === 'gfl_reality'
          ? payload.mode
          : src.mode,
      );
      if (modeFilter && mode !== modeFilter) continue;

      const wallet = String(
        payload.wallet ?? payload.child ?? src.wallet,
      )
        .trim()
        .toLowerCase();
      const id = resolveIdempotentJournalId(payload, { wallet, mode });
      byKind[src.kind].read += 1;

      if (effectiveDryRun) {
        continue;
      }

      try {
        await Promise.resolve(
          appendByKind({
            kind: src.kind,
            store,
            id,
            mode,
            payload: { ...payload, wallet: payload.wallet ?? wallet },
          }),
        );
        byKind[src.kind].inserted += 1;
      } catch (err) {
        if (isDuplicateError(err)) {
          byKind[src.kind].skipped += 1;
          continue;
        }
        throw err;
      }
    }
  }

  const totalRead =
    byKind.activity.read + byKind.debt.read + byKind.advance.read;
  const totalInserted =
    byKind.activity.inserted + byKind.debt.inserted + byKind.advance.inserted;
  const totalSkipped =
    byKind.activity.skipped + byKind.debt.skipped + byKind.advance.skipped;

  return {
    dryRun: effectiveDryRun,
    sources: sources.length,
    byKind,
    totalRead,
    totalInserted,
    totalSkipped,
  };
}

module.exports = {
  discoverImportSources,
  runImportJournals,
  readNdjsonLines,
  inferMode,
  isDuplicateError,
};
