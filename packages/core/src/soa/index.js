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
const debtAdvanceReadContracts = require('./debtAdvanceReadContracts');
const debtAdvanceMutateContracts = require('./debtAdvanceMutateContracts');

module.exports = {
  composeSharedSoaServicesFromEnv,
  readSupabaseConfigFromEnv,
  FAIL_CLOSED_MSG,
  SoaMappingStore,
  executeStatementReportFromEnv,
  executeDebtAdvanceReadFromEnv,
  executeDebtAdvanceMutateFromEnv,
  ...statementReport,
  ...debtAdvanceReadContracts,
  ...debtAdvanceMutateContracts,
};