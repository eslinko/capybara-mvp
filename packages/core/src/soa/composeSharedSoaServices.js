'use strict';

/**
 * SOA-01 shared services DI — same Supabase compose as host (DP7).
 * Fail-closed: no valid compose → no silent NDJSON SoT for durable SOA ops.
 * Soft≠Live · ≠ invent REQ-18 Accept.
 */

const { FailClosedJournalStore } = require('../journals/FailClosedJournalStore');
const {
  resolveJournalStoreFromEnv,
  withSupabaseKeyAlias,
} = require('../journals/composeJournalStore');
const { SoaMappingStore } = require('./SoaMappingStore');
const {
  registerStatementReportMapping,
  STATEMENT_REPORT_CONTRACT,
} = require('./statementReportService');
const {
  registerDebtAdvanceReadMappings,
  DEBT_SUMMARY_CONTRACT,
} = require('./debtAdvanceReadContracts');
const {
  registerDebtAdvanceMutateMappings,
  DEBT_CREATE_CONTRACT,
} = require('./debtAdvanceMutateContracts');
const {
  registerMoneyToolsMappings,
  PAYOUT_DAILY_CONTRACT,
} = require('./moneyToolsContracts');
const {
  registerSweepMapping,
  CAPY_SWEEP_CONTRACT,
} = require('./sweepContracts');

const FAIL_CLOSED_MSG =
  'SOA compose fail-closed: SUPABASE_URL and SUPABASE_SECRET_KEY (or SUPABASE_SERVICE_ROLE_KEY alias) required — NDJSON is not runtime SoT';

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} env
 * @returns {{ supabaseUrl: string, supabaseKey: string } | null}
 */
function readSupabaseConfigFromEnv(env = process.env) {
  const bag = withSupabaseKeyAlias(env || {});
  const supabaseUrl =
    typeof bag.SUPABASE_URL === 'string' ? bag.SUPABASE_URL.trim() : '';
  const supabaseKey =
    typeof bag.SUPABASE_SECRET_KEY === 'string'
      ? bag.SUPABASE_SECRET_KEY.trim()
      : '';
  if (!supabaseUrl || !supabaseKey) return null;
  return { supabaseUrl, supabaseKey };
}

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} [env]
 * @param {{
 *   createClient?: Function,
 *   journalStore?: object|null,
 *   mode?: string,
 *   mappingStore?: SoaMappingStore,
 *   requireDurableSoa?: boolean,
 * }} [opts]
 */
function composeSharedSoaServicesFromEnv(env = process.env, opts = {}) {
  const bag = withSupabaseKeyAlias(env || {});
  const supabaseConfig = readSupabaseConfigFromEnv(bag);
  const mode = String(opts.mode ?? bag.CAPY_MODE ?? 'mock').trim();
  const requireDurableSoa =
    opts.requireDurableSoa === true || mode === 'gfl_reality';

  const journalComposed = resolveJournalStoreFromEnv(bag, {
    createClient: opts.createClient,
    journalStore: opts.journalStore,
    mode,
  });

  let { journalStore, journalStoreKind } = journalComposed;

  if (requireDurableSoa && !supabaseConfig) {
    journalStore = new FailClosedJournalStore(FAIL_CLOSED_MSG);
    journalStoreKind = 'fail-closed-journal';
  }

  const mappingStore = opts.mappingStore || new SoaMappingStore();
  if (!mappingStore.resolve(STATEMENT_REPORT_CONTRACT)) {
    registerStatementReportMapping(mappingStore);
  }
  if (!mappingStore.resolve(DEBT_SUMMARY_CONTRACT)) {
    registerDebtAdvanceReadMappings(mappingStore);
  }
  if (!mappingStore.resolve(DEBT_CREATE_CONTRACT)) {
    registerDebtAdvanceMutateMappings(mappingStore);
  }
  if (!mappingStore.resolve(PAYOUT_DAILY_CONTRACT)) {
    registerMoneyToolsMappings(mappingStore);
  }
  if (!mappingStore.resolve(CAPY_SWEEP_CONTRACT)) {
    registerSweepMapping(mappingStore);
  }

  /**
   * Durable SOA DB path — throws if compose invalid (no NDJSON fallback).
   */
  function assertSoaCompose() {
    if (!supabaseConfig) {
      const err = new Error(FAIL_CLOSED_MSG);
      err.code = 'ESOA_COMPOSE_REQUIRED';
      throw err;
    }
    if (journalStoreKind === 'fail-closed-journal') {
      const err = new Error(FAIL_CLOSED_MSG);
      err.code = 'ESOA_COMPOSE_FAIL_CLOSED';
      throw err;
    }
  }

  return {
    mappingStore,
    journalStore,
    journalStoreKind,
    supabaseConfig,
    mode,
    withSupabaseKeyAlias,
    assertSoaCompose,
    readSupabaseConfigFromEnv: () =>
      supabaseConfig ? { ...supabaseConfig } : null,
  };
}

module.exports = {
  composeSharedSoaServicesFromEnv,
  readSupabaseConfigFromEnv,
  FAIL_CLOSED_MSG,
};