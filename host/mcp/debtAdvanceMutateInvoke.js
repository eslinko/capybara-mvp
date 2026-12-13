'use strict';

/**
 * SOA-06 thin MCP invoke → debt/advance mutate services.
 */

const {
  executeDebtAdvanceMutateFromEnv,
} = require('../../packages/core/src/soa/executeDebtAdvanceMutateFromEnv');

/**
 * @param {Parameters<typeof executeDebtAdvanceMutateFromEnv>[0]} input
 */
async function executeDebtAdvanceMutateTool(input) {
  return executeDebtAdvanceMutateFromEnv(input);
}

module.exports = {
  executeDebtAdvanceMutateTool,
};