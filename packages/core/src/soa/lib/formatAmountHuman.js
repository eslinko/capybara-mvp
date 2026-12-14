'use strict';

const { ethers } = require('ethers');

/**
 * Canonical human amount formatter for soa domain (SOA-15 / REQ-21 H7).
 *
 * @param {bigint|string} units
 * @param {number} decimals
 * @param {string} symbol
 * @returns {string}
 */
function formatAmountHuman(units, decimals, symbol) {
  const raw = ethers.formatUnits(units, decimals);
  const [intPart, fracPart] = raw.split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  let human = formattedInt;
  if (fracPart !== undefined) {
    const trimmedFrac = fracPart.replace(/0+$/, '');
    if (trimmedFrac.length > 0) {
      human = `${formattedInt}.${trimmedFrac}`;
    }
  }
  return `${human} ${symbol}`;
}

module.exports = { formatAmountHuman };