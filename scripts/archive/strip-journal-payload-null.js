#!/usr/bin/env node
'use strict';

/**
 * АРХИВ REQ-17. Не запускать и не вызывать из нового переноса.
 * След неудачной очистки payload в трёх широких журналах.
 * Требуемый перенос: capybara/docs/requirements/17-ledger-postings-and-documents.md
 *
 * Soft≠Live JNORM-17 — SET payload = NULL strip CLI (inventory + attrs-miss gate).
 * Soft≠Live · ≠ invent Live strip Pass / DROP Done / REQ-16 Done Soft≠Live.
 *
 * Usage:
 *   node scripts/strip-journal-payload-null.js --dry-run
 *   node scripts/strip-journal-payload-null.js --apply [--kind activity|debt|advance]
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
const { runPgPayloadNullStrip } = require('../packages/core/src/journals/pgPayloadNullStripRunner');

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

/**
 * @param {string[]} argv
 */
function parseArgs(argv) {
  const out = {
    dryRun: true,
    apply: false,
    kinds: null,
    help: false,
    pageSize: 500,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--help' || a === '-h') out.help = true;
    else if (a === '--dry-run') {
      out.dryRun = true;
      out.apply = false;
    } else if (a === '--apply') {
      out.apply = true;
      out.dryRun = false;
    } else if (a === '--kind') {
      const k = String(argv[++i] || '').trim();
      if (k === 'activity' || k === 'debt' || k === 'advance') out.kinds = [k];
    } else if (a === '--page-size') {
      const n = Number(argv[++i]);
      if (Number.isFinite(n) && n > 0) out.pageSize = n;
    }
  }
  return out;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    process.stdout.write(
      [
        'strip-journal-payload-null.js — Soft≠Live JNORM-17',
        '  --dry-run              eligible / blocked / orphan / attrs-miss (default)',
        '  --apply                SET payload = NULL when eligible',
        '  --kind activity|debt|advance',
        '  --page-size N          default 500',
        'Soft≠Live · Live strip/DROP → OP checklist · ≠ invent REQ-16 Done',
        '',
      ].join('\n'),
    );
    return;
  }

  const soft = tryCreateSoftClient();
  if (!soft) {
    process.stderr.write(
      'Supabase client Absent Soft≠Live · set SUPABASE_URL + service key · unit tests cover runner Soft\n',
    );
    process.exitCode = 2;
    return;
  }

  const store = new PostgresJournalStore({ client: soft.client });
  const result = await runPgPayloadNullStrip({
    store,
    kinds: args.kinds || undefined,
    dryRun: args.dryRun,
    pageSize: args.pageSize,
  });

  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
}

main().catch((err) => {
  process.stderr.write(`${err?.stack || err}\n`);
  process.exitCode = 1;
});