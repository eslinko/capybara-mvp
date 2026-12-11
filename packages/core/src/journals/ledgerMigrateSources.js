'use strict';

/**
 * LPOST-03 — load JSON events from logs + optional journal payload (read-only).
 * Soft≠Live · ≠ import REQ §8 archive runners.
 */

const fs = require('fs/promises');
const path = require('path');
const { readNdjsonLines } = require('./importJournalsRunner');

const PAYLOAD_TABLES = Object.freeze([
  'activity_journal_entries',
  'debt_journal_entries',
  'advance_journal_entries',
]);

/** @type {number} LPOST-12 — PostgREST page size for payload reads */
const PAYLOAD_PAGE_SIZE = 1000;

/**
 * @param {string} logsRoot
 * @returns {Promise<Array<{ source: 'file', fileBasename: string, pathMock: boolean, json: object }>>}
 */
async function loadLedgerFileEvents(logsRoot) {
  const root = path.resolve(logsRoot);
  /** @type {string[]} */
  const files = [];
  async function walk(dir) {
    let entries;
    try {
      entries = await fs.readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of entries) {
      const abs = path.join(dir, ent.name);
      if (ent.isDirectory()) await walk(abs);
      else if (ent.isFile() && ent.name.toLowerCase().endsWith('.ndjson')) files.push(abs);
    }
  }
  await walk(root);
  /** @type {Array<object>} */
  const events = [];
  for (const abs of files.sort()) {
    const rel = path.relative(root, abs).replace(/\\/g, '/');
    const pathMock = /(?:^|\/)mock(?:\/|$)/i.test(rel);
    const fileBasename = path.basename(abs);
    const lines = await readNdjsonLines(abs);
    for (const json of lines) {
      events.push({ source: 'file', fileBasename, pathMock, json });
    }
  }
  return events;
}

/**
 * Read-only payload from legacy journal tables (not archive script import).
 * @param {import('@supabase/supabase-js').SupabaseClient} client
 */
async function loadLedgerPayloadEvents(client) {
  /** @type {Array<{ source: 'payload', json: object }>} */
  const events = [];
  for (const table of PAYLOAD_TABLES) {
    let offset = 0;
    for (;;) {
      const { data, error } = await client
        .from(table)
        .select('payload')
        .not('payload', 'is', null)
        .order('id', { ascending: true })
        .range(offset, offset + PAYLOAD_PAGE_SIZE - 1);
      if (error) {
        const err = new Error(`LPOST-03: payload read ${table}: ${error.message}`);
        err.code = 'ELPOST_PAYLOAD_READ';
        throw err;
      }
      const page = data || [];
      for (const row of page) {
        if (row.payload && typeof row.payload === 'object') {
          events.push({ source: 'payload', json: row.payload });
        }
      }
      if (page.length < PAYLOAD_PAGE_SIZE) {
        break;
      }
      offset += PAYLOAD_PAGE_SIZE;
    }
  }
  return events;
}

/**
 * @param {{ logsRoot: string, client?: object|null, includePayload?: boolean }} opts
 */
async function loadLedgerMigrateSources(opts) {
  const fileEvents = await loadLedgerFileEvents(opts.logsRoot);
  if (!opts.includePayload || !opts.client) {
    return [...fileEvents];
  }
  const payloadEvents = await loadLedgerPayloadEvents(opts.client);
  return [...fileEvents, ...payloadEvents];
}

module.exports = {
  PAYLOAD_TABLES,
  PAYLOAD_PAGE_SIZE,
  loadLedgerFileEvents,
  loadLedgerPayloadEvents,
  loadLedgerMigrateSources,
};