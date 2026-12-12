'use strict';

/**
 * SOA-03 thin CLI facade → same shared statement service as MCP `statement.report`.
 * Local process + `.env` SUPABASE · ≠ REST-to-host product channel.
 */

const {
  executeStatementReportFromEnv,
} = require('../packages/core/src/soa/executeStatementReportFromEnv');

/** SOA-03 CLI action id (read-only statement; ≠ actions 51/52). */
const STATEMENT_REPORT_CLI_ACTION = 53;

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} [env]
 */
function buildStatementReportArgsFromEnv(env = process.env) {
  const bag = env || {};
  return {
    child_membership_id: bag.CAPYBARA_STATEMENT_CHILD_MEMBERSHIP_ID,
    mode: bag.CAPYBARA_STATEMENT_MODE ?? bag.CAPY_MODE,
    date_from: bag.CAPYBARA_STATEMENT_DATE_FROM,
    date_to: bag.CAPYBARA_STATEMENT_DATE_TO,
  };
}

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} [env]
 * @param {{ createClient?: (url: string, key: string) => object }} [opts]
 */
async function runStatementReportCli(env = process.env, opts = {}) {
  return executeStatementReportFromEnv({
    args: buildStatementReportArgsFromEnv(env),
    baseEnv: env,
    createClient: opts.createClient,
  });
}

module.exports = {
  STATEMENT_REPORT_CLI_ACTION,
  buildStatementReportArgsFromEnv,
  runStatementReportCli,
};