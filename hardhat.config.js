'use strict';

/**
 * Compiles capybara/contracts → capybara/artifacts (SSOT for actions 51/52).
 * Core never require("hardhat"); only this CLI compile path does.
 * @type {import('hardhat/config').HardhatUserConfig}
 */
module.exports = {
  solidity: {
    version: '0.8.20',
    settings: {
      optimizer: { enabled: true, runs: 200 },
    },
  },
  paths: {
    sources: './contracts',
    artifacts: './artifacts',
    cache: './cache',
    tests: './contracts/tests',
  },
};
