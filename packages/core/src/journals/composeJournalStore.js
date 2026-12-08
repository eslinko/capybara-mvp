'use strict';

/**
 * Soft≠Live JCUT-02 — compose PostgresJournalStore from same Auth createClient,
 * or FailClosed when durable journal required but client Absent.
 * Soft≠Live ≠ invent Live Pass / REQ-14 Done.
 */

const { PostgresJournalStore } = require('./PostgresJournalStore');
const { FailClosedJournalStore } = require('./FailClosedJournalStore');
const {
  createServiceSupabaseClient,
} = require('../supabase/createServiceClient');
const {
  withSupabaseKeyAlias,
} = require('../supabase/withSupabaseKeyAlias');

/**
 * @param {{
 *   supabaseUrl?: string,
 *   supabaseKey?: string,
 * }|null|undefined} config
 * @param {{
 *   createClient?: Function,
 *   journalStore?: object|null,
 *   requireDurableJournal?: boolean,
 *   failClosedReason?: string,
 * }} [opts]
 * @returns {{
 *   journalStore: object|null,
 *   journalStoreKind: 'postgres-journal'|'fail-closed-journal'|'memory-inject'|'absent'
 * }}
 */
function resolveJournalStore(config, opts = {}) {
  if (opts.journalStore) {
    const kind =
      typeof opts.journalStore.kind === 'string'
        ? opts.journalStore.kind
        : 'memory-inject';
    return { journalStore: opts.journalStore, journalStoreKind: kind };
  }

  const requireDurable = opts.requireDurableJournal === true;
  if (!config || typeof opts.createClient !== 'function') {
    if (requireDurable) {
      const reason =
        opts.failClosedReason ||
        'Durable journalStore requires Auth config + supabase-js createClient (host compose)';
      return {
        journalStore: new FailClosedJournalStore(reason),
        journalStoreKind: 'fail-closed-journal',
      };
    }
    return { journalStore: null, journalStoreKind: 'absent' };
  }

  try {
    const client = createServiceSupabaseClient({
      supabaseUrl: config.supabaseUrl,
      supabaseKey: config.supabaseKey,
      createClient: opts.createClient,
    });
    return {
      journalStore: new PostgresJournalStore({ client }),
      journalStoreKind: 'postgres-journal',
    };
  } catch (err) {
    if (!requireDurable) {
      return { journalStore: null, journalStoreKind: 'absent' };
    }
    const reason =
      (err && err.message) ||
      'Supabase service client unavailable for durable journalStore';
    return {
      journalStore: new FailClosedJournalStore(reason),
      journalStoreKind: 'fail-closed-journal',
    };
  }
}

/**
 * Soft≠Live JCUT-02 CLI/process compose from env Soft.
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} [env]
 * @param {{
 *   createClient?: Function,
 *   journalStore?: object|null,
 *   mode?: string,
 * }} [opts]
 */
function resolveJournalStoreFromEnv(env = process.env, opts = {}) {
  // Same contract as host Auth Soft≠Live (shared withSupabaseKeyAlias).
  const bag = withSupabaseKeyAlias(env || {});
  const url =
    typeof bag.SUPABASE_URL === 'string' ? bag.SUPABASE_URL.trim() : '';
  const key =
    typeof bag.SUPABASE_SECRET_KEY === 'string'
      ? bag.SUPABASE_SECRET_KEY.trim()
      : '';
  const config =
    url && key ? { supabaseUrl: url, supabaseKey: key } : null;

  let createClient = opts.createClient;
  if (typeof createClient !== 'function') {
    try {
      const mod = require('@supabase/supabase-js');
      createClient =
        typeof mod.createClient === 'function' ? mod.createClient : null;
    } catch {
      createClient = null;
    }
  }

  const mode = String(opts.mode ?? bag.CAPY_MODE ?? 'mock').trim();
  const requireDurableJournal = mode === 'gfl_reality';

  return resolveJournalStore(config, {
    createClient: createClient || undefined,
    journalStore: opts.journalStore,
    requireDurableJournal,
  });
}

module.exports = {
  resolveJournalStore,
  resolveJournalStoreFromEnv,
  withSupabaseKeyAlias,
};
