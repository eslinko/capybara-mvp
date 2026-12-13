'use strict';

const {
  executeSweepFromEnv,
} = require('../../packages/core/src/soa/executeSweepFromEnv');

/**
 * @param {Parameters<typeof executeSweepFromEnv>[0]} input
 */
async function executeSweepTool(input) {
  return executeSweepFromEnv(input);
}

module.exports = {
  executeSweepTool,
};