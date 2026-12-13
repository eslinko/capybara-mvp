'use strict';

const {
  executeMoneyToolsFromEnv,
  resolveMoneyToolId,
} = require('../packages/core/src/soa/executeMoneyToolsFromEnv');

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
async function runMoneyToolsCli(env = process.env, opts = {}) {
  const toolId = resolveMoneyToolId(env, opts.toolId);
  return executeMoneyToolsFromEnv({
    toolId,
    baseEnv: env,
    router: opts.router,
    journalStore: opts.journalStore,
    confirmFn: opts.confirmFn,
    isTty: opts.isTty,
  });
}

module.exports = {
  runMoneyToolsCli,
  resolveMoneyToolId,
};