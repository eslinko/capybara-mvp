'use strict';

const {
  composeSharedSoaServicesFromEnv,
  readSupabaseConfigFromEnv,
  FAIL_CLOSED_MSG,
} = require('./composeSharedSoaServices');
const { SoaMappingStore } = require('./SoaMappingStore');
const statementReport = require('./statementReportService');
const {
  executeStatementReportFromEnv,
} = require('./executeStatementReportFromEnv');
const {
  executeDebtAdvanceReadFromEnv,
} = require('./executeDebtAdvanceReadFromEnv');
const {
  executeDebtAdvanceMutateFromEnv,
} = require('./executeDebtAdvanceMutateFromEnv');
const {
  executeMoneyToolsFromEnv,
} = require('./executeMoneyToolsFromEnv');
const { executeSweepFromEnv } = require('./executeSweepFromEnv');
const debtAdvanceReadContracts = require('./debtAdvanceReadContracts');
const debtAdvanceMutateContracts = require('./debtAdvanceMutateContracts');
const moneyToolsContracts = require('./moneyToolsContracts');
const sweepContracts = require('./sweepContracts');
const req19InScopeToolInventory = require('./req19InScopeToolInventory');
const soaSoftHonestyLocks = require('./soaSoftHonestyLocks');

module.exports = {
  composeSharedSoaServicesFromEnv,
  readSupabaseConfigFromEnv,
  FAIL_CLOSED_MSG,
  SoaMappingStore,
  executeStatementReportFromEnv,
  executeDebtAdvanceReadFromEnv,
  executeDebtAdvanceMutateFromEnv,
  executeMoneyToolsFromEnv,
  executeSweepFromEnv,
  ...statementReport,
  ...debtAdvanceReadContracts,
  ...debtAdvanceMutateContracts,
  ...moneyToolsContracts,
  ...sweepContracts,
  ...req19InScopeToolInventory,
  ...soaSoftHonestyLocks,
};