#!/usr/bin/env node
'use strict';

/**
 * LPOST-03 — ledger JSON → §4 tables (dry-run / apply).
 * Soft≠Live · ≠ import REQ §8 archive scripts · --drop-old (LPOST-06).
 *
 * Usage:
 *   node scripts/migrate-ledger-from-json.js --dry-run [--logs-root PATH]
 *   node scripts/migrate-ledger-from-json.js --apply [--logs-root PATH]
 *   node scripts/migrate-ledger-from-json.js --drop-old
 */

const path = require('path');
const { CAPYBARA_DOTENV_PATH } = require('../packages/core/src/env-path');

try {
  require('dotenv').config({ path: CAPYBARA_DOTENV_PATH });
} catch {
  // optional
}

const { runLedgerMigrate } = require('../packages/core/src/journals/ledgerMigrateRunner');
const {
  createSupabaseLedgerDropOldStore,
  runLedgerDropOld,
} = require('../packages/core/src/journals/ledgerMigrateDropOld');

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
    typeof bag.SUPABASE_SECRET_KEY === 'string'
      ? bag.SUPABASE_SECRET_KEY.trim()
      : typeof bag.SUPABASE_SERVICE_ROLE_KEY === 'string'
        ? bag.SUPABASE_SERVICE_ROLE_KEY.trim()
        : '';
  const createClient = tryLoadCreateClient();
  if (!url || !key || !createClient) return null;
  return {
    client: createClient(url, key, { auth: { persistSession: false } }),
    url,
  };
}

/**
 * @param {string[]} argv
 */
function parseArgs(argv) {
  const out = {
    dryRun: false,
    apply: false,
    dropOld: false,
    logsRoot: path.join(__dirname, '..', 'logs', 'capybara'),
    help: false,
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
    } else if (a === '--logs-root') {
      out.logsRoot = path.resolve(String(argv[++i] || ''));
    } else if (a === '--drop-old') {
      out.dropOld = true;
      out.dryRun = false;
      out.apply = false;
    }
  }
  if (out.dropOld && (out.dryRun || out.apply)) {
    const err = new Error('LPOST-06: --drop-old is a standalone command');
    err.code = 'ELPOST_DROP_OLD_ARGS';
    throw err;
  }
  if (!out.dryRun && !out.apply && !out.dropOld) out.dryRun = true;
  return out;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    process.stdout.write(
      [
        'migrate-ledger-from-json.js — LPOST-03 Soft≠Live',
        '  --dry-run              counts + skipped (default)',
        '  --apply                insert §4 tables + recount',
        '  --drop-old             DROP three legacy journal tables (LPOST-06)',
        '  --logs-root PATH       default capybara/logs/capybara',
        'Soft≠Live · no REQ §8 archive import',
        '',
      ].join('\n'),
    );
    return;
  }

  if (args.dropOld) {
    const soft = tryCreateSoftClient();
    if (!soft) {
      process.stderr.write(
        'LPOST-06: missing SUPABASE_URL and SUPABASE_SECRET_KEY or SUPABASE_SERVICE_ROLE_KEY — stop before DROP\n',
      );
      process.exitCode = 2;
      return;
    }
    try {
      const store = createSupabaseLedgerDropOldStore(soft.client);
      const result = await runLedgerDropOld({ store });
      process.stdout.write(`${result.sql}\n`);
      process.stdout.write(`drop-old: dropped=${result.dropped.join(',')}\n`);
    } catch (err) {
      process.stderr.write(`${err.message || err}\n`);
      process.exitCode = 1;
    }
    return;
  }

  const soft = tryCreateSoftClient();
  let client = null;
  if (args.apply) {
    if (!soft) {
      process.stderr.write(
        'LPOST-03: missing SUPABASE_URL and SUPABASE_SECRET_KEY or SUPABASE_SERVICE_ROLE_KEY — stop before write\n',
      );
      process.exitCode = 2;
      return;
    }
    client = soft.client;
  } else if (args.dryRun) {
    client = soft?.client || null;
    if (!client) {
      process.stderr.write(
        'LPOST-03: dry-run without Supabase — NDJSON files only; journal payload tables skipped (set SUPABASE_URL+key for full dry-run)\n',
      );
    }
  }

  const result = await runLedgerMigrate({
    dryRun: args.dryRun,
    apply: args.apply,
    logsRoot: args.logsRoot,
    client,
  });

  if (!result.ok) {
    process.stderr.write(`${result.error}\n`);
    process.exitCode = 1;
    return;
  }

  process.stdout.write(result.dryRunText);
  if (args.apply && result.applyStats) {
    process.stdout.write(
      `apply: postings=${result.applyStats.postingCount} inserted=${result.applyStats.postingsInserted}\n`,
    );
  }
}

main().catch((err) => {
  process.stderr.write(`${err.message || err}\n`);
  process.exitCode = 1;
});