#!/usr/bin/env node
'use strict';

/**
 * АРХИВ REQ-17. Не запускать и не вызывать из нового переноса.
 * След неудачной нормализации трёх широких журналов.
 * Требуемый перенос: capybara/docs/requirements/17-ledger-postings-and-documents.md
 *
 * Soft≠Live JNORM-02 — canonical remigrate CLI alias Soft.
 * Delegates to remigrate-journals-normalized.js Soft≠Live Soft.
 * Soft≠Live ≠ invent Live Pass / REQ-16 Done · Live → JNORM-05.
 *
 * Usage:
 *   node scripts/remigrate-journals.js --dry-run [--logs-root PATH]
 *   node scripts/remigrate-journals.js --apply [--logs-root PATH] [--reconcile-pg]
 *   node scripts/remigrate-journals.js --print-tristan-sql
 */

const path = require('path');

const {
  softTristanUserIdSql,
} = require('../packages/core/src/journals');

if (process.argv.includes('--print-tristan-sql')) {
  process.stdout.write(`${softTristanUserIdSql()}\n`);
  process.exit(0);
}

// Re-exec normalized CLI Soft with same argv Soft (minus this wrapper Soft).
require(path.join(__dirname, 'remigrate-journals-normalized.js'));
