'use strict';

/**
 * SOA-05 thin CLI facade → same shared debt/advance read service as MCP.
 * Local process + journal compose · ≠ REST-to-host product channel.
 */

const {
  executeDebtAdvanceReadFromEnv,
  resolveDebtAdvanceReadToolId,
} = require('../packages/core/src/soa/executeDebtAdvanceReadFromEnv');

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} [env]
 * @param {{ toolId?: string, router?: object, journalStore?: object }} [opts]
 */
async function runDebtAdvanceReadCli(env = process.env, opts = {}) {
  const toolId = resolveDebtAdvanceReadToolId(env, opts.toolId);
  return executeDebtAdvanceReadFromEnv({
    toolId,
    baseEnv: env,
    router: opts.router,
    journalStore: opts.journalStore,
  });
}

module.exports = {
  runDebtAdvanceReadCli,
  resolveDebtAdvanceReadToolId,
};