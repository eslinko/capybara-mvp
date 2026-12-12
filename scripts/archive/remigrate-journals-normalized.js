#!/usr/bin/env node
'use strict';

/**
 * АРХИВ REQ-17. Не запускать и не вызывать из нового переноса.
 * След неудачной нормализации трёх широких журналов.
 * Требуемый перенос: capybara/docs/requirements/17-ledger-postings-and-documents.md
 *
 * Soft≠Live JNORM-02 — laptop remigrate dry-run/apply + remap completeness.
 * Soft≠Live ≠ invent Live Pass / REQ-16 Done · Live remigrate Pass → JNORM-05.
 *
 * Usage:
 *   node scripts/remigrate-journals-normalized.js --dry-run [--logs-root PATH]
 *   node scripts/remigrate-journals-normalized.js --apply [--logs-root PATH] [--reconcile-pg]
 *   node scripts/remigrate-journals-normalized.js --memberships-json PATH  (optional Soft inject Soft)
 *   node scripts/remigrate-journals-normalized.js --print-tristan-sql
 */

const fs = require('fs/promises');
const path = require('path');
const {
  CAPYBARA_ROOT,
  CAPYBARA_DOTENV_PATH,
} = require('../packages/core/src/env-path');

try {
  require('dotenv').config({ path: CAPYBARA_DOTENV_PATH });
} catch {
  // dotenv Absent Soft
}

const {
  PostgresJournalStore,
  resolveAddressMap,
  runRemigrateNormalized,
  loadMembershipsReadonly,
  softTristanUserIdSql,
} = require('../packages/core/src/journals');

/**
 * @param {string[]} argv
 */
function parseArgs(argv) {
  const out = {
    dryRun: true,
    apply: false,
    logsRoot: path.join(CAPYBARA_ROOT, 'logs', 'capybara'),
    membershipsJson: null,
    reconcilePg: false,
    printTristanSql: false,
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
      out.logsRoot = path.resolve(argv[++i] || '');
    } else if (a === '--memberships-json') {
      out.membershipsJson = path.resolve(argv[++i] || '');
    } else if (a === '--reconcile-pg') {
      out.reconcilePg = true;
    } else if (a === '--print-tristan-sql') {
      out.printTristanSql = true;
    }
  }
  return out;
}

function tryLoadCreateClient() {
  try {
    const mod = require('@supabase/supabase-js');
    return typeof mod.createClient === 'function' ? mod.createClient : null;
  } catch {
    return null;
  }
}

/**
 * @returns {{ client: object, url: string }|null}
 */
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

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    process.stdout.write(
      [
        'remigrate-journals-normalized.js — Soft≠Live JNORM-02',
        '  --dry-run              mapping matrix (default)',
        '  --apply                hard-fail if unmapped>0; upsert columns Soft',
        '  --logs-root PATH       default capybara/logs/capybara',
        '  --memberships-json PATH  optional Soft inject Soft (AC-N04 read-only Soft)',
        '  --reconcile-pg         Soft Q5 Soft count Soft after Soft apply Soft',
        '  --print-tristan-sql    Soft Tristan user_id SQL Soft (AC-N06 Soft)',
        'Soft≠Live · Live remigrate Pass → JNORM-05',
        '',
      ].join('\n'),
    );
    return;
  }

  if (args.printTristanSql) {
    process.stdout.write(`${softTristanUserIdSql()}\n`);
    return;
  }

  /** @type {Array<object>} */
  let memberships;
  if (args.membershipsJson) {
    const raw = await fs.readFile(args.membershipsJson, 'utf8');
    memberships = JSON.parse(raw);
    if (!Array.isArray(memberships)) {
      throw new Error('--memberships-json must be a JSON array Soft');
    }
  } else {
    const soft = tryCreateSoftClient();
    if (!soft) {
      const err = new Error(
        'memberships require Soft SUPABASE_URL+key or --memberships-json Soft≠Live',
      );
      err.code = 'EREMIGRATE_NO_CLIENT';
      throw err;
    }
    memberships = await loadMembershipsReadonly(soft.client);
  }

  /** @type {object|null} */
  let journalStore = null;
  if (args.apply) {
    const soft = tryCreateSoftClient();
    if (!soft) {
      const err = new Error(
        '--apply requires Soft SUPABASE_URL + service key Soft≠Live',
      );
      err.code = 'EREMIGRATE_NO_STORE';
      throw err;
    }
    journalStore = new PostgresJournalStore({ client: soft.client });
  }

  const result = await runRemigrateNormalized({
    logsRoot: args.logsRoot,
    memberships,
    addressMap: resolveAddressMap(process.env),
    journalStore,
    apply: args.apply,
    dryRun: args.dryRun,
    reconcilePg: args.reconcilePg,
  });

  process.stdout.write(
    `${JSON.stringify(
      {
        ok: true,
        tool: 'remigrate-journals-normalized.js',
        ...result,
      },
      null,
      2,
    )}\n`,
  );
}

main().catch((err) => {
  process.stderr.write(
    `${JSON.stringify({
      ok: false,
      code: err && err.code ? err.code : 'EREMIGRATE_FAIL',
      error: String(err && err.message ? err.message : err),
      matrix: err && err.matrix ? err.matrix : undefined,
      Soft_ne_Live: true,
      live_pass: false,
    })}\n`,
  );
  process.exit(1);
});
