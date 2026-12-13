'use strict';

/**
 * SOA-06 thin CLI facade → same shared debt/advance mutate service as MCP.
 */

const {
  executeDebtAdvanceMutateFromEnv,
  resolveDebtAdvanceMutateToolId,
} = require('../packages/core/src/soa/executeDebtAdvanceMutateFromEnv');

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} [env]
 * @param {{
 *   toolId?: string,
 *   router?: object,
 *   journalStore?: object,
 *   confirmFn?: (question: string) => Promise<string>,
 *   isTty?: boolean,
 * }} [opts]
 */
async function runDebtAdvanceMutateCli(env = process.env, opts = {}) {
  const toolId = resolveDebtAdvanceMutateToolId(env, opts.toolId);
  return executeDebtAdvanceMutateFromEnv({
    toolId,
    baseEnv: env,
    router: opts.router,
    journalStore: opts.journalStore,
    confirmFn: opts.confirmFn,
    isTty: opts.isTty,
  });
}

module.exports = {
  runDebtAdvanceMutateCli,
  resolveDebtAdvanceMutateToolId,
};