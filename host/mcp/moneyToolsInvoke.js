'use strict';

const {
  executeMoneyToolsFromEnv,
} = require('../../packages/core/src/soa/executeMoneyToolsFromEnv');

/**
 * @param {Parameters<typeof executeMoneyToolsFromEnv>[0]} input
 */
async function executeMoneyToolsTool(input) {
  return executeMoneyToolsFromEnv(input);
}

module.exports = {
  executeMoneyToolsTool,
};