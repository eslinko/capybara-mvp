'use strict';

/**
 * SOA-05 thin MCP invoke → debt/advance read services (read-only).
 */

const {
  executeDebtAdvanceReadFromEnv,
} = require('../../packages/core/src/soa/executeDebtAdvanceReadFromEnv');

/**
 * @param {Parameters<typeof executeDebtAdvanceReadFromEnv>[0]} input
 */
async function executeDebtAdvanceReadTool(input) {
  return executeDebtAdvanceReadFromEnv(input);
}

module.exports = {
  executeDebtAdvanceReadTool,
};