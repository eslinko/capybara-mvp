'use strict';

/**
 * Soft≠Live JNORM-03 — name → address → membership → user_id + family_id Soft.
 * Soft≠Live ≠ invent Live MCP Pass / REQ-16 Done · Q6 external name tristan|bastian Soft.
 */

const {
  resolveAddressMap,
  indexMembershipsByAddress,
  resolveSubjectBind,
  IN_SCOPE_WALLETS,
} = require('./remigrateNormalizedRunner');

const BIND_CHILD_NAMES = Object.freeze([...IN_SCOPE_WALLETS]);

/**
 * @param {unknown} value
 * @returns {string}
 */
function lower(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase();
}

/**
 * Soft Q6 Soft — wallet name Soft must Soft stay Soft tristan|bastian Soft≠Live Soft.
 * @param {unknown} walletName
 * @returns {boolean}
 */
function isChildWalletName(walletName) {
  const key = lower(walletName);
  return BIND_CHILD_NAMES.includes(key);
}

/**
 * Resolve membership bind Soft from Soft wallet Soft name Soft Soft≠Live Soft.
 * @param {{
 *   walletName: unknown,
 *   addressMap?: Record<string, string>,
 *   memberships?: Array<{ address?: string, user_id?: string|null, family_id?: string|null }>,
 *   membershipsByAddress?: Map<string, Array<object>>,
 * }} args
 * @returns {{
 *   mapped: boolean,
 *   reason?: string,
 *   walletKey?: string,
 *   address?: string,
 *   user_id?: string,
 *   family_id?: string,
 * }}
 */
function resolveWalletNameMembershipBind(args) {
  const walletKey = lower(args?.walletName);
  if (!isChildWalletName(walletKey)) {
    return {
      mapped: false,
      reason: 'wallet-name-not-child',
      walletKey: walletKey || undefined,
    };
  }
  const addressMap =
    args.addressMap && typeof args.addressMap === 'object'
      ? args.addressMap
      : resolveAddressMap();
  const membershipsByAddress =
    args.membershipsByAddress instanceof Map
      ? args.membershipsByAddress
      : indexMembershipsByAddress(args.memberships || []);

  return resolveSubjectBind({
    payload: { child: walletKey },
    filenameWallet: walletKey,
    addressMap,
    membershipsByAddress,
  });
}

/**
 * Soft FailClosed Soft helper Soft when Soft bind Soft Absent Soft Soft≠Live Soft.
 * @param {{
 *   bind?: { user_id?: unknown, family_id?: unknown }|null,
 *   walletName?: unknown,
 *   addressMap?: Record<string, string>,
 *   memberships?: Array<object>,
 *   membershipsByAddress?: Map<string, Array<object>>,
 *   membershipLookup?: (walletName: string) => object,
 * }} params
 * @returns {{ user_id: string, family_id?: string }|null}
 */
function resolveJournalBindOrNull(params) {
  if (params?.bind && params.bind.user_id != null) {
    const userId = String(params.bind.user_id).trim();
    if (userId) {
      const family =
        params.bind.family_id != null
          ? String(params.bind.family_id).trim()
          : '';
      return {
        user_id: userId,
        ...(family ? { family_id: family } : {}),
      };
    }
  }

  if (typeof params?.membershipLookup === 'function') {
    const walletName = lower(params.walletName);
    const got = params.membershipLookup(walletName);
    if (got && got.mapped && got.user_id) {
      const family =
        got.family_id != null ? String(got.family_id).trim() : '';
      return {
        user_id: String(got.user_id).trim(),
        ...(family ? { family_id: family } : {}),
      };
    }
    return null;
  }

  if (
    Array.isArray(params?.memberships) ||
    params?.membershipsByAddress instanceof Map
  ) {
    const bind = resolveWalletNameMembershipBind({
      walletName: params.walletName,
      addressMap: params.addressMap,
      memberships: params.memberships,
      membershipsByAddress: params.membershipsByAddress,
    });
    if (bind.mapped && bind.user_id) {
      return {
        user_id: bind.user_id,
        ...(bind.family_id ? { family_id: bind.family_id } : {}),
      };
    }
    return null;
  }

  return null;
}

/**
 * Soft FailClosed Soft throw Soft Soft≠Live Soft (AC-N07 Soft).
 * @param {string} [reason]
 * @returns {never}
 */
function throwBindRequired(reason) {
  const err = new Error(
    reason ||
      'journal append FailClosed: user_id bind required Soft≠Live Soft',
  );
  err.code = 'EJOURNAL_BIND_REQUIRED';
  throw err;
}

module.exports = {
  BIND_CHILD_NAMES,
  isChildWalletName,
  resolveWalletNameMembershipBind,
  resolveJournalBindOrNull,
  throwBindRequired,
};
