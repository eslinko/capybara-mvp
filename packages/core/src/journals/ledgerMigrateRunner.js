'use strict';

/**
 * LPOST-03 — dry-run stdout + optional apply.
 * Soft≠Live · calls LPOST-02 plan only.
 */

const path = require('path');
const { buildLedgerMigratePlan, mergeLedgerEventsByKey } = require('./ledgerJsonMigratePlan');
const { loadLedgerMigrateSources } = require('./ledgerMigrateSources');
const {
  applyLedgerMigratePlan,
  countMergedEventsWithPosting,
  MemoryLedgerMigrateStore,
  createSupabaseLedgerMigrateStore,
} = require('./ledgerMigrateApply');

/** Archive migrate input — `*.ndjson` under logs; outside runtime host/MCP/CLI path (SOA-04 DP9). */
const ARCHIVE_LOGS_ROOT = path.join(__dirname, '../../../../logs/capybara');
const DEFAULT_LOGS_ROOT = ARCHIVE_LOGS_ROOT;

/**
 * @param {object} plan
 */
function formatDryRunReport(plan) {
  const lines = [
    `проводок: ${plan.postings.length}`,
    `расчётов: ${plan.allowances.length}`,
    `зачётов: ${plan.assessments.length}`,
    `долгов: ${plan.debts.length}`,
    `авансов: ${plan.advances.length}`,
  ];
  if (plan.skipped.length) {
    lines.push('не переносятся:');
    for (const s of plan.skipped) {
      lines.push(`  - ${s.reason}; type=${s.type}; key=${s.key}`);
    }
  }
  return `${lines.join('\n')}\n`;
}

/**
 * @param {{ dryRun: boolean, apply: boolean, logsRoot?: string, client?: object|null, store?: object }} opts
 */
async function runLedgerMigrate(opts) {
  const logsRoot = opts.logsRoot || DEFAULT_LOGS_ROOT;
  // LPOST-13: client writes §4 on apply; plan input is files-only on this runner path.
  const includePayload = false;
  const events = await loadLedgerMigrateSources({
    logsRoot,
    client: opts.client || null,
    includePayload,
  });
  const plan = buildLedgerMigratePlan(events);
  if (!plan.ok) {
    return {
      ok: false,
      error: plan.error,
      dryRunText: '',
      plan,
    };
  }

  const merged = mergeLedgerEventsByKey(events);
  const dryRunText = formatDryRunReport(plan);
  const expectedPostingEvents = countMergedEventsWithPosting(merged);
  if (plan.postings.length !== expectedPostingEvents) {
    return {
      ok: false,
      error: `LPOST-03: posting recount mismatch (plan ${plan.postings.length} vs transfer events ${expectedPostingEvents})`,
      dryRunText,
      plan,
      merged,
    };
  }

  if (opts.dryRun && !opts.apply) {
    return {
      ok: true,
      dryRunText,
      plan,
      merged,
      applied: false,
      payloadIncluded: includePayload,
    };
  }

  if (opts.apply) {
    const store =
      opts.store ||
      (opts.client
        ? createSupabaseLedgerMigrateStore(opts.client)
        : new MemoryLedgerMigrateStore());
    const applyStats = await applyLedgerMigratePlan(plan, store);
    if (applyStats.postingCount !== expectedPostingEvents) {
      return {
        ok: false,
        error: 'LPOST-03: apply posting recount mismatch',
        dryRunText,
        plan,
        applyStats,
      };
    }
    return {
      ok: true,
      dryRunText,
      plan,
      merged,
      applied: true,
      applyStats,
      store,
    };
  }

  return { ok: true, dryRunText, plan, merged, applied: false };
}

module.exports = {
  ARCHIVE_LOGS_ROOT,
  DEFAULT_LOGS_ROOT,
  formatDryRunReport,
  runLedgerMigrate,
};