'use strict';

/**
 * Soft≠Live JNORM-07 — tx address + read-only memberships for journal append bind.
 */

const { loadMembershipsReadonly } = require('./remigrateNormalizedRunner');

/**
 * @param {object|null|undefined} journalStore
 * @returns {{ from: Function }|null}
 */
function getSupabaseClientFromJournalStore(journalStore) {
  if (!journalStore || journalStore.kind !== 'postgres-journal') {
    return null;
  }
  const client = journalStore._client;
  if (client && typeof client.from === 'function') {
    return client;
  }
  return null;
}

/**
 * @param {import('../CapybaraRouter')|{ walletRegistry?: { resolve: Function } }}|null} router
 * @param {unknown} walletName
 * @returns {string|null}
 */
function resolveTxAddressFromRouter(router, walletName) {
  if (!router?.walletRegistry || walletName == null) {
    return null;
  }
  try {
    const resolved = router.walletRegistry.resolve(String(walletName));
    const addr =
      typeof resolved?.address === 'string' ? resolved.address.trim() : '';
    return addr || null;
  } catch {
    return null;
  }
}

/**
 * @param {object|null|undefined} journalStore
 * @returns {Promise<Array<object>|null>}
 */
async function loadMembershipsForJournalAppend(journalStore) {
  const client = getSupabaseClientFromJournalStore(journalStore);
  if (!client) {
    return null;
  }
  return loadMembershipsReadonly(client);
}

/**
 * Merge bind fields for writer append (address-first + memberships when postgres store).
 * @param {object|null} router
 * @param {object|null} journalStore
 * @param {Record<string, unknown>} base
 * @returns {Promise<Record<string, unknown>>}
 */
async function enrichJournalAppendParams(router, journalStore, base = {}) {
  if (!journalStore) {
    return { ...base };
  }
  const out = { ...base };
  const walletName =
    base.child ?? base.wallet ?? base.walletName ?? null;

  if (
    !out.txAddress &&
    !out.walletAddress &&
    walletName != null &&
    String(walletName).trim()
  ) {
    const addr = resolveTxAddressFromRouter(router, walletName);
    if (addr) {
      out.txAddress = addr;
    }
  }

  if (!out.memberships) {
    const memberships = await loadMembershipsForJournalAppend(journalStore);
    if (memberships) {
      out.memberships = memberships;
    }
  }
  return out;
}

module.exports = {
  getSupabaseClientFromJournalStore,
  resolveTxAddressFromRouter,
  loadMembershipsForJournalAppend,
  enrichJournalAppendParams,
};