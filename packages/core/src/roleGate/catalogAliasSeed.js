'use strict';

const {
  CAPABILITIES,
  TOKEN_MINT_CAPABILITY,
  TOKEN_DEPLOY_CAPABILITY,
} = require('./capabilities');

/**
 * AC-C06 successor path: documented seed alias map (arch-01 / REQ §0).
 * Do **not** silent-guess outside this table. Export for tests/docs.
 *
 * @type {Readonly<Record<string, string>>}
 */
const CATALOG_ALIAS_SEED = Object.freeze({
  // identity
  [CAPABILITIES.PROFILE_SELF]: CAPABILITIES.PROFILE_SELF,

  // family
  'family.invite_member': CAPABILITIES.FAMILY_MEMBERS_SETTINGS,
  'family.settings': CAPABILITIES.FAMILY_MEMBERS_SETTINGS,

  // pool / ledger
  'pool.view': CAPABILITIES.POOL_BALANCE,
  'pool.payout_out': CAPABILITIES.PAYOUT_FIXED_EDU_DAILY,
  'charge.single': CAPABILITIES.MULTI_CHILD_DEBIT,
  'charge.group': CAPABILITIES.MULTI_CHILD_DEBIT,
  'transfer.child_to_pool': CAPABILITIES.CAPY_RETURN_TO_PARENT,
  'academic.record': CAPABILITIES.EDUCATION_RECORDS,

  // debt / sanctions / cashout / history
  'debt.create': CAPABILITIES.DEBT,
  'debt.forgive': CAPABILITIES.DEBT,
  'debt.fine': CAPABILITIES.DEBT,
  'debt.limits': CAPABILITIES.DEBT,
  'debt.repay': CAPABILITIES.DEBT,
  'debt.view': CAPABILITIES.DEBT,
  'debt.sanction': CAPABILITIES.SANCTIONS,
  'cashout.create': CAPABILITIES.CASHOUT_REQUEST,
  'cashout.fulfill': CAPABILITIES.CASHOUT_REQUEST,
  'cashout.view_own': CAPABILITIES.CASHOUT_REQUEST,
  'cashout.view_family': CAPABILITIES.CASHOUT_REQUEST,
  'history.family': CAPABILITIES.FAMILY_JOURNAL,
  'history.self': CAPABILITIES.FAMILY_JOURNAL,
  'statement.view': CAPABILITIES.FAMILY_JOURNAL,

  // advance → coarse family.journal (MHARD-02 · AC-H04 · Q4)
  // Do **not** invent CAPABILITIES.ADVANCE Soft≠Live
  'advance.view': CAPABILITIES.FAMILY_JOURNAL,
  'advance.create': CAPABILITIES.FAMILY_JOURNAL,
  'advance.forgive': CAPABILITIES.FAMILY_JOURNAL,
  'advance.settle_ops': CAPABILITIES.FAMILY_JOURNAL,
});

/**
 * Ids that must never be aliased into RoleGate (AUTH bootstrap flow).
 * @type {ReadonlySet<string>}
 */
const CATALOG_NON_ALIASED = Object.freeze(
  new Set(['bootstrap.pool_and_founder']),
);

/**
 * Deny-always ids (AC-C05) — alias kind before isKnownCapability; RoleGate decide also denies.
 * @type {ReadonlySet<string>}
 */
const CATALOG_DENY_ALWAYS = Object.freeze(
  new Set([TOKEN_MINT_CAPABILITY, TOKEN_DEPLOY_CAPABILITY]),
);

/**
 * Explicit unmapped deny (fail-closed until product decides).
 * Prefix match for advance.*.
 * @type {ReadonlySet<string>}
 */
const CATALOG_UNMAPPED_EXPLICIT = Object.freeze(
  new Set(['family.overview']),
);

/**
 * Fail-closed for advance leftovers not in CATALOG_ALIAS_SEED.
 * Mapped advance.* ids are **not** unmapped (MHARD-02 · AC-H04 · Q4).
 *
 * @param {string} capabilityId
 * @returns {boolean}
 */
function isAdvanceUnmapped(capabilityId) {
  if (typeof capabilityId !== 'string') return false;
  if (!(capabilityId === 'advance' || capabilityId.startsWith('advance.'))) {
    return false;
  }
  if (Object.prototype.hasOwnProperty.call(CATALOG_ALIAS_SEED, capabilityId)) {
    return false;
  }
  return true;
}

module.exports = {
  CATALOG_ALIAS_SEED,
  CATALOG_NON_ALIASED,
  CATALOG_DENY_ALWAYS,
  CATALOG_UNMAPPED_EXPLICIT,
  isAdvanceUnmapped,
};
