#!/usr/bin/env node
'use strict';

/**
 * АРХИВ REQ-17. Не запускать и не вызывать из нового переноса.
 * След неудачной загрузки в три широких журнала.
 * Требуемый перенос: capybara/docs/requirements/17-ledger-postings-and-documents.md
 *
 * Soft≠Live JCUT-03 — operator NDJSON → journal tables (dry-run / apply).
 * Workstation → Live/local Supabase service-role Soft.
 * Soft≠Live ≠ invent Live Pass / REQ-14 Done · Live apply evidence → JCUT-05.
 *
 * Usage:
 *   node scripts/import-journals.js --dry-run [--logs-root PATH] [--mode mock|gfl_reality]
 *   node scripts/import-journals.js --apply [--logs-root PATH] [--mode mock|gfl_reality]
 */

const path = require('path');
const {
  CAPYBARA_ROOT,
  CAPYBARA_DOTENV_PATH,
} = require('../packages/core/src/env-path');

try {
  // optional dotenv Soft
  require('dotenv').config({ path: CAPYBARA_DOTENV_PATH });
} catch {
  // dotenv Absent Soft — env may already be set
}

const {
  resolveJournalStore,
  runImportJournals,
} = require('../packages/core/src/journals');

/**
 * @param {string[]} argv
 */
function parseArgs(argv) {
  const out = {
    dryRun: true,
    apply: false,
    logsRoot: path.join(CAPYBARA_ROOT, 'logs', 'capybara'),
    modeFilter: null,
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
    } else if (a === '--mode') {
      const m = String(argv[++i] || '').trim();
      if (m === 'mock' || m === 'gfl_reality') out.modeFilter = m;
      else {
        throw new Error(`--mode must be mock|gfl_reality, got: ${m}`);
      }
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

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    process.stdout.write(
      [
        'import-journals.js — Soft≠Live JCUT-03 operator import',
        '  --dry-run     count only (default; no store required)',
        '  --apply       write via journalStore (idempotent skip)',
        '  --logs-root   path to logs/capybara (default)',
        '  --mode        mock | gfl_reality (optional filter)',
        'Soft≠Live · Live apply evidence → JCUT-05',
        '',
      ].join('\n'),
    );
    return;
  }

  let journalStore = null;
  let journalStoreKind = 'absent';

  if (args.apply) {
    const bag = process.env;
    const url =
      typeof bag.SUPABASE_URL === 'string' ? bag.SUPABASE_URL.trim() : '';
    const key =
      typeof bag.SUPABASE_SECRET_KEY === 'string'
        ? bag.SUPABASE_SECRET_KEY.trim()
        : typeof bag.SUPABASE_SERVICE_ROLE_KEY === 'string'
          ? bag.SUPABASE_SERVICE_ROLE_KEY.trim()
          : '';
    const config = url && key ? { supabaseUrl: url, supabaseKey: key } : null;
    const createClient = tryLoadCreateClient();
    const resolved = resolveJournalStore(config, {
      createClient: createClient || undefined,
      requireDurableJournal: true,
      failClosedReason:
        'import --apply requires SUPABASE_URL + SUPABASE_SECRET_KEY + supabase-js Soft≠Live',
    });
    journalStore = resolved.journalStore;
    journalStoreKind = resolved.journalStoreKind;
    if (!journalStore || journalStoreKind === 'fail-closed-journal') {
      const reason =
        (journalStore && journalStore._reason) ||
        'journalStore Absent for --apply Soft≠Live';
      const err = new Error(String(reason));
      err.code = 'EIMPORT_NO_STORE';
      throw err;
    }
  }

  const result = await runImportJournals({
    logsRoot: args.logsRoot,
    journalStore,
    apply: args.apply,
    dryRun: args.dryRun,
    modeFilter: args.modeFilter,
  });

  process.stdout.write(
    `${JSON.stringify(
      {
        ok: true,
        journalStoreKind,
        ...result,
        Soft_ne_Live: true,
        live_pass: false,
        residual: 'Live apply evidence → JCUT-05',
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
      error: err && err.message ? err.message : String(err),
      code: err && err.code ? err.code : undefined,
    })}\n`,
  );
  process.exitCode = 1;
});
