'use strict';

/**
 * mint UI only; не Hardhat deploy.
 * Browser: <script src="capybara-mint-config.js"></script> then window.CapyMintConfig.
 * Optional views on MINT_ABI: decimals(), symbol(), owner() — diagnostics only.
 *
 * POLYGON_RPC_URL: public https://polygon-rpc.com/ returns 401 ("API key disabled").
 * Paste an Ankr or Alchemy URL locally; do not commit a real API key.
 * Ankr:    https://rpc.ankr.com/polygon/<API_KEY>
 * Alchemy: https://polygon-mainnet.g.alchemy.com/v2/<API_KEY>
 */
const CapyMintConfig = Object.freeze({
  CAPY_TOKEN_ADDRESS: '0xFF5053F2bE129c7A1BbcA839a93ebB027e80eF5a',
  POLYGON_RPC_URL: 'https://rpc.ankr.com/polygon/YOUR_ANKR_API_KEY',
  POLYGON_TX_EXPLORER_BASE: 'https://polygonscan.com/tx/',
  TOKEN_DECIMALS: 8,
  POLYGON_CHAIN_ID: 137,
  MINT_ABI: Object.freeze([
    'function mint(address to, uint256 amount)',
    'function decimals() view returns (uint8)',
    'function symbol() view returns (string)',
    'function owner() view returns (address)',
  ]),
});

globalThis.CapyMintConfig = CapyMintConfig;
