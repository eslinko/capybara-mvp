'use strict';

/**
 * SOA-02 thin MCP invoke → statement service (read-only).
 * Soft≠Live · uses SOA-01 compose · DualAuth/RoleGate run in mcpHttp before invoke.
 */

const {
  composeSharedSoaServicesFromEnv,
} = require('../../packages/core/src/soa');
const {
  parseStatementReportFilters,
  fetchStatementReport,
  assertStatementReportMapping,
  registerStatementReportMapping,
  STATEMENT_REPORT_CONTRACT,
} = require('../../packages/core/src/soa/statementReportService');

/**
 * @param {{
 *   args?: Record<string, unknown>,
 *   baseEnv?: NodeJS.ProcessEnv | Record<string, string | undefined>,
 *   createClient?: (url: string, key: string) => object,
 * }} input
 */
async function executeStatementReportTool(input) {
  const filters = parseStatementReportFilters(input.args);
  const bag = input.baseEnv || process.env;
  const createClient =
    input.createClient ||
    ((url, key) => {
      const { createClient: supa } = require('@supabase/supabase-js');
      return supa(url, key);
    });

  const svc = composeSharedSoaServicesFromEnv(bag, {
    createClient: (url, key) => createClient(url, key),
  });
  if (!svc.mappingStore.resolve(STATEMENT_REPORT_CONTRACT)) {
    registerStatementReportMapping(svc.mappingStore);
  }
  assertStatementReportMapping(svc.mappingStore);
  svc.assertSoaCompose();

  const cfg = svc.readSupabaseConfigFromEnv();
  if (!cfg) {
    throw Object.assign(new Error('SOA compose required for statement.report'), {
      code: 'ESOA_COMPOSE_REQUIRED',
    });
  }
  const client = createClient(cfg.supabaseUrl, cfg.supabaseKey);
  const report = await fetchStatementReport(client, filters);
  return {
    ok: true,
    soft: true,
    toolId: STATEMENT_REPORT_CONTRACT,
    statement: report,
  };
}

module.exports = {
  executeStatementReportTool,
};