'use strict';

const {
  executeSweepFromEnv,
  resolveSweepToolId,
} = require('../packages/core/src/soa/executeSweepFromEnv');

/**
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} [env]
 * @param {{
 *   toolId?: string,
 *   router?: object,
 *   journalStore?: object,
 * }} [opts]
 */
async function runSweepCli(env = process.env, opts = {}) {
  const toolId = resolveSweepToolId(env, opts.toolId);
  return executeSweepFromEnv({
    toolId,
    baseEnv: env,
    router: opts.router,
    journalStore: opts.journalStore,
  });
}

module.exports = {
  runSweepCli,
  resolveSweepToolId,
};