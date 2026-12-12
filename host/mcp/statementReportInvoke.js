'use strict';

/**
 * SOA-02 thin MCP invoke → statement service (read-only).
 * Soft≠Live · delegates to shared SOA-03 core facade (≠ duplicate query logic).
 */

const {
  executeStatementReportFromEnv,
} = require('../../packages/core/src/soa/executeStatementReportFromEnv');

/**
 * @param {{
 *   args?: Record<string, unknown>,
 *   baseEnv?: NodeJS.ProcessEnv | Record<string, string | undefined>,
 *   createClient?: (url: string, key: string) => object,
 * }} input
 */
async function executeStatementReportTool(input) {
  return executeStatementReportFromEnv(input);
}

module.exports = {
  executeStatementReportTool,
};