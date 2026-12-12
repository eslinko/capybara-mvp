'use strict';

const {
  composeSharedSoaServicesFromEnv,
  readSupabaseConfigFromEnv,
  FAIL_CLOSED_MSG,
} = require('./composeSharedSoaServices');
const { SoaMappingStore } = require('./SoaMappingStore');
const statementReport = require('./statementReportService');

module.exports = {
  composeSharedSoaServicesFromEnv,
  readSupabaseConfigFromEnv,
  FAIL_CLOSED_MSG,
  SoaMappingStore,
  ...statementReport,
};