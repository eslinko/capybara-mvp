'use strict';

/**
 * PGDUR-04 journal seam — Postgres primary for activity/advance/debt.
 * Soft≠Live: unit/adapters ≠ invent Live Pass / REQ-12 Done (→ PGDUR-05).
 * NDJSON under logs/capybara/ = archive residual when journalStore Present.
 */

const { JOURNAL_MODES, assertJournalMode } = require('./journalMode');
const { MemoryJournalStore } = require('./MemoryJournalStore');
const {
  PostgresJournalStore,
  JOURNAL_TABLES,
} = require('./PostgresJournalStore');
const {
  matchJournalListFilter,
  payloadFromRow,
  normalizeChildToken,
  childTokenFromPayloadOrRow,
  childMatchesViaAddressMap,
} = require('./journalListFilter');
const { FailClosedJournalStore } = require('./FailClosedJournalStore');
const {
  resolveJournalStore,
  resolveJournalStoreFromEnv,
  withSupabaseKeyAlias,
} = require('./composeJournalStore');
const {
  resolveIdempotentJournalId,
  canonicalJson,
  keyFieldsMaterial,
} = require('./importJournalId');
const {
  discoverImportSources,
  runImportJournals,
  readNdjsonLines,
  inferMode,
  isDuplicateError,
} = require('./importJournalsRunner');
const {
  IN_SCOPE_WALLETS,
  DEFAULT_ADDRESS_MAP,
  SOFT_TRISTAN_USER_ID,
  resolveAddressMap,
  indexMembershipsByAddress,
  discoverRemigrateSources,
  resolveSubjectBind,
  buildNormalizedColumns,
  buildAttrsResidual,
  ACTIVITY_ATTRS_KEYS_BY_TYPE,
  ACTIVITY_FLAT_PAYLOAD_KEYS,
  pickActivityAttrsFallback,
  DEBT_ADVANCE_ATTRS_KEYS,
  runRemigrateNormalized,
  loadMembershipsReadonly,
  softTristanUserIdSql,
} = require('./remigrateNormalizedRunner');
const {
  BIND_CHILD_NAMES,
  isChildWalletName,
  resolveMembershipBindByAddress,
  resolveWalletNameMembershipBind,
  resolveJournalBindOrNull,
  throwBindRequired,
} = require('./membershipBindLookup');
const {
  enrichJournalAppendParams,
  loadMembershipsForJournalAppend,
  resolveTxAddressFromRouter,
} = require('./journalAppendBindContext');
const {
  payloadPreferNormalizedColumns,
  assertNoDualWriteForever,
  corpusPayloadNullSoft,
} = require('./dualReadPreferColumns');
const {
  CLASS_MOCK_OOS,
  CLASS_BINDABLE,
  CLASS_ACCEPT_UNBOUND,
  isMockOosResidual,
  residualAddressCandidates,
  classifyResidualActivityRow,
  classifyResidualActivityInventory,
  bindOrAcceptResidualActivity,
  residualPostCountHonesty,
} = require('./residualUnboundActivityBind');
const {
  projectChildLedgerColumnsSoft,
  softChildLedgerDebtAdvanceFidelity,
  softChildLedgerAttrsSummary,
  childLedgerViewHonestySoft,
} = require('./childLedgerColumnsViewSoft');
const {
  INVENTORY_COLUMNS_BY_KIND,
  buildBackfillPatch,
  rowNeedsBackfill,
  rowOrphanEmpty,
  runPgPayloadColumnsBackfill,
  attrsMissKeysForRow,
} = require('./pgPayloadColumnsBackfillRunner');
const {
  rowHasPayload,
  rowInventoryFilled,
  classifyStripRow,
  runPgPayloadNullStrip,
} = require('./pgPayloadNullStripRunner');
const { prepareColumnsPrimaryJournalAppend } = require('./columnsPrimaryWrite');
const {
  JOURNAL_ENTRY_ATTRS_TABLE,
  explodeObjectToAttrRows,
  collectAttrsMapForExplode,
  assembleAttrsMapFromRows,
  resolveEntryAttrsOverlay,
  fetchEntryAttrsMapsForKind,
  upsertJournalEntryAttrs,
  runPgJournalEntryAttrsExplodeBackfill,
} = require('./journalEntryAttrs');
const {
  buildLedgerMigratePlan,
  mergeLedgerEventsByKey,
  resolveLedgerEventMode,
  humanAmountToRaw,
  isTrialLedgerAddress,
  LEDGER_FAMILY_SSOT,
} = require('./ledgerJsonMigratePlan');
const {
  loadLedgerMigrateSources,
  loadLedgerFileEvents,
  loadLedgerPayloadEvents,
} = require('./ledgerMigrateSources');
const {
  MemoryLedgerMigrateStore,
  createSupabaseLedgerMigrateStore,
  applyLedgerMigratePlan,
  countPostingSourceEvents,
  countMergedEventsWithPosting,
} = require('./ledgerMigrateApply');
const { runLedgerMigrate, formatDryRunReport } = require('./ledgerMigrateRunner');
const {
  writeActivityJournalPayload,
  writeDebtJournalPayload,
  writeAdvanceJournalPayload,
} = require('./ledgerWriterFromJournalPayload');

module.exports = {
  JOURNAL_MODES,
  assertJournalMode,
  MemoryJournalStore,
  PostgresJournalStore,
  JOURNAL_TABLES,
  matchJournalListFilter,
  payloadFromRow,
  normalizeChildToken,
  childTokenFromPayloadOrRow,
  childMatchesViaAddressMap,
  FailClosedJournalStore,
  resolveJournalStore,
  resolveJournalStoreFromEnv,
  withSupabaseKeyAlias,
  resolveIdempotentJournalId,
  canonicalJson,
  keyFieldsMaterial,
  discoverImportSources,
  runImportJournals,
  readNdjsonLines,
  inferMode,
  isDuplicateError,
  IN_SCOPE_WALLETS,
  DEFAULT_ADDRESS_MAP,
  SOFT_TRISTAN_USER_ID,
  resolveAddressMap,
  indexMembershipsByAddress,
  discoverRemigrateSources,
  resolveSubjectBind,
  buildNormalizedColumns,
  buildAttrsResidual,
  ACTIVITY_ATTRS_KEYS_BY_TYPE,
  ACTIVITY_FLAT_PAYLOAD_KEYS,
  pickActivityAttrsFallback,
  DEBT_ADVANCE_ATTRS_KEYS,
  runRemigrateNormalized,
  loadMembershipsReadonly,
  softTristanUserIdSql,
  BIND_CHILD_NAMES,
  isChildWalletName,
  resolveMembershipBindByAddress,
  resolveWalletNameMembershipBind,
  resolveJournalBindOrNull,
  throwBindRequired,
  enrichJournalAppendParams,
  loadMembershipsForJournalAppend,
  resolveTxAddressFromRouter,
  payloadPreferNormalizedColumns,
  assertNoDualWriteForever,
  corpusPayloadNullSoft,
  CLASS_MOCK_OOS,
  CLASS_BINDABLE,
  CLASS_ACCEPT_UNBOUND,
  isMockOosResidual,
  residualAddressCandidates,
  classifyResidualActivityRow,
  classifyResidualActivityInventory,
  bindOrAcceptResidualActivity,
  residualPostCountHonesty,
  projectChildLedgerColumnsSoft,
  softChildLedgerDebtAdvanceFidelity,
  softChildLedgerAttrsSummary,
  childLedgerViewHonestySoft,
  INVENTORY_COLUMNS_BY_KIND,
  buildBackfillPatch,
  rowNeedsBackfill,
  rowOrphanEmpty,
  runPgPayloadColumnsBackfill,
  attrsMissKeysForRow,
  rowHasPayload,
  rowInventoryFilled,
  classifyStripRow,
  runPgPayloadNullStrip,
  prepareColumnsPrimaryJournalAppend,
  JOURNAL_ENTRY_ATTRS_TABLE,
  explodeObjectToAttrRows,
  collectAttrsMapForExplode,
  assembleAttrsMapFromRows,
  resolveEntryAttrsOverlay,
  fetchEntryAttrsMapsForKind,
  upsertJournalEntryAttrs,
  runPgJournalEntryAttrsExplodeBackfill,
  buildLedgerMigratePlan,
  mergeLedgerEventsByKey,
  resolveLedgerEventMode,
  humanAmountToRaw,
  isTrialLedgerAddress,
  LEDGER_FAMILY_SSOT,
  loadLedgerMigrateSources,
  loadLedgerFileEvents,
  loadLedgerPayloadEvents,
  MemoryLedgerMigrateStore,
  createSupabaseLedgerMigrateStore,
  applyLedgerMigratePlan,
  countPostingSourceEvents,
  countMergedEventsWithPosting,
  runLedgerMigrate,
  formatDryRunReport,
  writeActivityJournalPayload,
  writeDebtJournalPayload,
  writeAdvanceJournalPayload,
};
