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
const debtAdvanceReadContracts = require('./debtAdvanceReadContracts');

module.exports = {
  composeSharedSoaServicesFromEnv,
  readSupabaseConfigFromEnv,
  FAIL_CLOSED_MSG,
  SoaMappingStore,
  executeStatementReportFromEnv,
  executeDebtAdvanceReadFromEnv,
  ...statementReport,
  ...debtAdvanceReadContracts,
};