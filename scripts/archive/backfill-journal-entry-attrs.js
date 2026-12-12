#!/usr/bin/env node
'use strict';

/**
 * АРХИВ REQ-17. Не запускать и не вызывать из нового переноса.
 * След неудачного выноса attrs из трёх широких журналов.
 * Требуемый перенос: capybara/docs/requirements/17-ledger-postings-and-documents.md
 *
 * Soft≠Live JNORM-18 — explode jsonb attrs into journal_entry_attrs rows.
 * Soft≠Live · ≠ invent Live Pass / DROP attrs Done Soft≠Live.
 *
 * Usage:
 *   node scripts/backfill-journal-entry-attrs.js --dry-run
 *   node scripts/backfill-journal-entry-attrs.js --apply [--kind activity|debt|advance]
 */

const {
  CAPYBARA_DOTENV_PATH,
} = require('../packages/core/src/env-path');

try {
  require('dotenv').config({ path: CAPYBARA_DOTENV_PATH });
} catch {
  // dotenv optional Soft
}

const { PostgresJournalStore } = require('../packages/core/src/journals');
const { runPgJournalEntryAttrsExplodeBackfill } = require('../packages/core/src/journals/journalEntryAttrs');

function tryLoadCreateClient() {
  try {
    const mod = require('@supabase/supabase-js');
    return typeof mod.createClient === 'function' ? mod.createClient : null;
  } catch {
    return null;
  }
}

function tryCreateSoftClient() {
  const bag = process.env;
  const url = typeof bag.SUPABASE_URL === 'string' ? bag.SUPABASE_URL.trim() : '';
  const key =
    typeof bag.SUPABASE_SERVICE_ROLE_KEY === 'string'
      ? bag.SUPABASE_SERVICE_ROLE_KEY.trim()
      : typeof bag.SUPABASE_SECRET_KEY === 'string'
        ? bag.SUPABASE_SECRET_KEY.trim()
        : '';
  const createClient = tryLoadCreateClient();
  if (!url || !key || !createClient) return null;
  return { client: createClient(url, key, { auth: { persistSession: false } }) };
}

function parseArgv(argv) {
  const apply = argv.includes('--apply');
  const dryRun = !apply;
  let kind = null;
  const ki = argv.indexOf('--kind');
  if (ki >= 0 && argv[ki + 1]) kind = argv[ki + 1];
  const kinds = kind ? [kind] : undefined;
  return { dryRun, kinds };
}

async function main() {
  const { dryRun, kinds } = parseArgv(process.argv.slice(2));
  const soft = tryCreateSoftClient();
  if (!soft) {
    console.error('Soft client unavailable (SUPABASE_URL + service key) Soft≠Live');
    process.exitCode = 2;
    return;
  }
  const store = new PostgresJournalStore(soft.client);
  const result = await runPgJournalEntryAttrsExplodeBackfill({
    store,
    kinds,
    dryRun,
    pageSize: 100,
  });
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});