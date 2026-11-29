'use strict';

const REQUIRED_KEYS = [
  'TRISTAN_PRIVATE_KEY',
  'TRISTAN_ADDRESS',
  'BASTIAN_PRIVATE_KEY',
  'BASTIAN_ADDRESS',
  'CAPY_TOKEN_ADDRESS',
  'PARENT_ADDRESS',
  'PARENT_PRIVATE_KEY',
  'CAPY_DAILY_TRISTAN',
  'CAPY_DAILY_BASTIAN',
  'CAPY_RPC_URL',
  'CAPY_CHAIN_ID',
];

/** Soft operator-facing class labels Soft — not secret values Soft≠Live (MHARD-03 · AC-H06). */
const MONEY_KEY_CLASS_BY_KEY = Object.freeze({
  TRISTAN_PRIVATE_KEY: 'wallet',
  TRISTAN_ADDRESS: 'wallet',
  BASTIAN_PRIVATE_KEY: 'wallet',
  BASTIAN_ADDRESS: 'wallet',
  PARENT_ADDRESS: 'wallet',
  PARENT_PRIVATE_KEY: 'wallet',
  DEPLOYER_ADDRESS: 'wallet',
  DEPLOYER_PRIVATE_KEY: 'wallet',
  CAPY_TOKEN_ADDRESS: 'token',
  CAPY_DAILY_TRISTAN: 'daily',
  CAPY_DAILY_BASTIAN: 'daily',
  CAPY_RPC_URL: 'rpc',
  CAPY_CHAIN_ID: 'rpc',
});

const EMCP_CONFIG_MONEY = 'EMCP_CONFIG_MONEY';

const DAILY_RATE_KEYS = ['CAPY_DAILY_TRISTAN', 'CAPY_DAILY_BASTIAN'];

const ALLOWED_CAPY_MODES = new Set(['mock', 'gfl_reality']);
const ALLOWED_RECONCILE_MODES = new Set(['auto', 'journal', 'blockscan', 'indexer']);

const DEFAULT_POLYGONSCAN_API_BASE = 'https://api.etherscan.io/v2/api';
const DEFAULT_POLYGONSCAN_CHAIN_ID = 137;

/**
 * Indexer API base (Q4=A). SCANNER_API_BASE first, else POLYGONSCAN_API_BASE, else the V2 default.
 * @param {NodeJS.ProcessEnv} env
 * @returns {string}
 */
function resolveScannerApiBase(env) {
  const primary = readTrimmedEnv(env, 'SCANNER_API_BASE');
  if (primary) {
    return primary;
  }
  const alias = readTrimmedEnv(env, 'POLYGONSCAN_API_BASE');
  return alias || DEFAULT_POLYGONSCAN_API_BASE;
}

/**
 * @param {NodeJS.ProcessEnv} env
 * @returns {string}
 */
function resolvePolygonscanApiBase(env) {
  return resolveScannerApiBase(env);
}

/**
 * Indexer chain id (Q3=A). Always CAPY_CHAIN_ID. POLYGONSCAN_CHAIN_ID is not an SSOT.
 * Missing or invalid CAPY → null, not a silent 137.
 * @param {NodeJS.ProcessEnv} env
 * @returns {number|null}
 */
function resolveIndexerChainId(env) {
  const raw = env?.CAPY_CHAIN_ID;
  if (raw === undefined || raw === null || String(raw).trim() === '') {
    return null;
  }
  const chainId = Number(String(raw).trim());
  return Number.isSafeInteger(chainId) && chainId > 0 ? chainId : null;
}

/**
 * @deprecated Use resolveIndexerChainId. Ignores POLYGONSCAN_CHAIN_ID (rename is EVM-03).
 * @param {NodeJS.ProcessEnv} env
 * @returns {number|null}
 */
function resolvePolygonscanChainId(env) {
  return resolveIndexerChainId(env);
}

/**
 * Indexer API key (Q4=A). SCANNER_API_KEY first, else POLYGONSCAN_API_KEY.
 * @param {NodeJS.ProcessEnv} env
 * @returns {string|null}
 */
function resolveScannerApiKey(env) {
  const primary = readTrimmedEnv(env, 'SCANNER_API_KEY');
  if (primary) {
    return primary;
  }
  const alias = readTrimmedEnv(env, 'POLYGONSCAN_API_KEY');
  return alias || null;
}

/**
 * @param {NodeJS.ProcessEnv} env
 * @returns {string|null}
 */
function resolvePolygonscanApiKey(env) {
  return resolveScannerApiKey(env);
}

/**
 * @param {string} key
 * @returns {boolean}
 */
function isValidPolygonscanApiKeyShape(key) {
  return key.length >= 10 && /^[A-Za-z0-9]+$/.test(key);
}

/**
 * @param {NodeJS.ProcessEnv} env
 * @returns {'mock'|'gfl_reality'}
 */
function resolveCapyMode(env) {
  const raw = env.CAPY_MODE;
  if (raw === undefined || raw === null || String(raw).trim() === '') {
    return 'mock';
  }
  return /** @type {'mock'|'gfl_reality'} */ (String(raw).trim());
}

/**
 * CAPY_RECONCILE (Q1=A). Empty means auto.
 * @param {NodeJS.ProcessEnv} env
 * @returns {string}
 */
function resolveReconcileMode(env) {
  return readTrimmedEnv(env, 'CAPY_RECONCILE') || 'auto';
}

/**
 * Effective actual source (Q1/Q3=A).
 * blockscan wins. Otherwise a scanner key (SCANNER_API_KEY, else POLYGONSCAN_API_KEY) → indexer. Else journal.
 * @param {NodeJS.ProcessEnv} env
 * @returns {'blockscan'|'indexer'|'journal'}
 */
function resolveActualSource(env) {
  if (resolveReconcileMode(env) === 'blockscan') {
    return 'blockscan';
  }
  if (resolveScannerApiKey(env)) {
    return 'indexer';
  }
  return 'journal';
}

/**
 * @param {NodeJS.ProcessEnv} env
 * @returns {number|null}
 */
function resolveConfiguredAction(env) {
  const raw = env?.CAPYBARA_ACTION;
  if (raw === undefined || raw === null || String(raw).trim() === '') {
    return null;
  }
  const action = Number.parseInt(String(raw).trim(), 10);
  return Number.isNaN(action) ? null : action;
}

/**
 * Action 51 (deploy) has no token yet. Actions 0–4 and 52 still require CAPY_TOKEN_ADDRESS.
 * Deployer keys are required only for 51 and 52.
 * @param {NodeJS.ProcessEnv} env
 * @returns {string[]}
 */
function keysRequiredForEnv(env) {
  const action = resolveConfiguredAction(env);
  const keys = REQUIRED_KEYS.filter((key) => !(key === 'CAPY_TOKEN_ADDRESS' && action === 51));
  if (action === 51 || action === 52) {
    keys.push('DEPLOYER_ADDRESS', 'DEPLOYER_PRIVATE_KEY');
  }
  return keys;
}

/**
 * @param {NodeJS.ProcessEnv} env
 * @param {string} key
 * @returns {string}
 */
function readEnvString(env, key) {
  const raw = env?.[key];
  if (raw === undefined || raw === null) {
    return '';
  }
  return String(raw).trim();
}

/**
 * @param {NodeJS.ProcessEnv} env
 * @returns {string[]}
 */
function validateCapybaraEnv(env) {
  const errors = [];
  for (const key of keysRequiredForEnv(env)) {
    const value = env[key];
    if (value === undefined || value === null || String(value).trim() === '') {
      errors.push(`${key} is required`);
    }
  }

  const chainRaw = env.CAPY_CHAIN_ID;
  if (chainRaw !== undefined && chainRaw !== null && String(chainRaw).trim() !== '') {
    const trimmed = String(chainRaw).trim();
    if (!/^\d+$/.test(trimmed)) {
      errors.push('CAPY_CHAIN_ID must be a positive integer');
    } else {
      const chainId = Number(trimmed);
      if (!Number.isSafeInteger(chainId) || chainId <= 0) {
        errors.push('CAPY_CHAIN_ID must be a positive integer');
      }
    }
  }

  const modeRaw = env.CAPY_MODE;
  if (modeRaw !== undefined && modeRaw !== null && String(modeRaw).trim() !== '') {
    const mode = String(modeRaw).trim();
    if (!ALLOWED_CAPY_MODES.has(mode)) {
      errors.push('CAPY_MODE must be one of: mock, gfl_reality');
    }
  }

  const reconcileRaw = readTrimmedEnv(env, 'CAPY_RECONCILE');
  if (reconcileRaw && !ALLOWED_RECONCILE_MODES.has(reconcileRaw)) {
    errors.push('CAPY_RECONCILE must be one of: auto, journal, blockscan, indexer');
  }

  for (const key of DAILY_RATE_KEYS) {
    const raw = env[key];
    if (raw === undefined || raw === null || String(raw).trim() === '') {
      continue;
    }
    const trimmed = String(raw).trim();
    if (!/^\d+(\.\d+)?$/.test(trimmed)) {
      errors.push(`${key} must be a positive number`);
    } else if (Number(trimmed) <= 0) {
      errors.push(`${key} must be greater than 0`);
    }
  }

  const rpcRaw = env.CAPY_RPC_URL;
  if (rpcRaw !== undefined && rpcRaw !== null && String(rpcRaw).trim() !== '') {
    const rpcError = validateRpcUrlShape(normalizeRpcUrl(rpcRaw));
    if (rpcError) {
      errors.push(rpcError);
    }
  }

  const scannerKey = resolveScannerApiKey(env);
  if (scannerKey && !isValidPolygonscanApiKeyShape(scannerKey)) {
    const source = readTrimmedEnv(env, 'SCANNER_API_KEY') ? 'SCANNER_API_KEY' : 'POLYGONSCAN_API_KEY';
    errors.push(`${source} has invalid format (expected alphanumeric API key, min 10 chars)`);
  }

  const networkScanner = resolveNetworkScanner(env);
  if (networkScanner) {
    const scannerError = validateNetworkScannerShape(networkScanner);
    if (scannerError) {
      errors.push(`${networkScannerSourceKey(env)} ${scannerError}`);
    }
  }

  return errors;
}

/**
 * @param {string} key
 * @returns {string}
 */
function normalizePrivateKey(key) {
  const trimmed = String(key).trim();
  return trimmed.startsWith('0x') ? trimmed : `0x${trimmed}`;
}

/**
 * Ensure CAPY_RPC_URL is a valid http(s) URL for ethers.JsonRpcProvider.
 * Host-only values (e.g. polygon-rpc.com) get https:// prepended.
 * @param {string} raw
 * @returns {string}
 */
function normalizeRpcUrl(raw) {
  const trimmed = String(raw).trim();
  if (!trimmed) {
    return trimmed;
  }
  const hasScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed);
  return hasScheme ? trimmed : `https://${trimmed}`;
}

/**
 * @param {string} url
 * @returns {string|null} error message or null if ok
 */
function validateRpcUrlShape(url) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return `CAPY_RPC_URL must use http:// or https:// (got ${parsed.protocol})`;
    }
    return null;
  } catch {
    return 'CAPY_RPC_URL must be a valid URL (e.g. https://polygon-rpc.com)';
  }
}

/**
 * @param {NodeJS.ProcessEnv} env
 * @param {string} key
 * @returns {string}
 */
function parseDailyRateHuman(env, key) {
  return String(env[key]).trim();
}

/**
 * @param {NodeJS.ProcessEnv} env
 * @returns {{ address: string, privateKey: string }|null}
 */
function buildDeployer(env) {
  const address = readEnvString(env, 'DEPLOYER_ADDRESS');
  const privateKeyRaw = readEnvString(env, 'DEPLOYER_PRIVATE_KEY');
  if (!address && !privateKeyRaw) {
    return null;
  }
  return {
    address,
    privateKey: privateKeyRaw ? normalizePrivateKey(privateKeyRaw) : '',
  };
}

/**
 * @param {NodeJS.ProcessEnv} env
 * @param {string} key
 * @returns {string}
 */
function readTrimmedEnv(env, key) {
  const raw = env?.[key];
  if (raw === undefined || raw === null) {
    return '';
  }
  return String(raw).trim();
}

/**
 * Human explorer base URL (Q1=A). NETWORK_SCANNER wins; empty SCANNER is not a second SSOT.
 * Does not prepend a scheme. Both empty → null.
 * @param {NodeJS.ProcessEnv} env
 * @returns {string|null}
 */
function resolveNetworkScanner(env) {
  const primary = readTrimmedEnv(env, 'NETWORK_SCANNER');
  const alias = readTrimmedEnv(env, 'SCANNER');
  const chosen = primary || alias;
  return chosen ? chosen : null;
}

/**
 * @param {NodeJS.ProcessEnv} env
 * @returns {'NETWORK_SCANNER'|'SCANNER'|null}
 */
function networkScannerSourceKey(env) {
  if (readTrimmedEnv(env, 'NETWORK_SCANNER')) {
    return 'NETWORK_SCANNER';
  }
  if (readTrimmedEnv(env, 'SCANNER')) {
    return 'SCANNER';
  }
  return null;
}

/**
 * @param {string} url
 * @returns {string|null} error fragment or null if ok
 */
function validateNetworkScannerShape(url) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return `must use http:// or https:// (got ${parsed.protocol})`;
    }
    return null;
  } catch {
    return 'must be a valid http(s) URL';
  }
}

/**
 * @param {NodeJS.ProcessEnv} env
 * @returns {object}
 */
function buildConfigFromEnv(env) {
  return {
    mode: resolveCapyMode(env),
    reconcileMode: resolveReconcileMode(env),
    actualSource: resolveActualSource(env),
    scannerApiKey: resolveScannerApiKey(env),
    scannerApiBase: resolveScannerApiBase(env),
    polygonscanApiKey: resolveScannerApiKey(env),
    polygonscanApiBase: resolveScannerApiBase(env),
    polygonscanChainId: resolvePolygonscanChainId(env),
    networkScanner: resolveNetworkScanner(env),
    rpc: {
      url: normalizeRpcUrl(env.CAPY_RPC_URL),
    },
    chainId: Number(env.CAPY_CHAIN_ID),
    token: {
      address: readEnvString(env, 'CAPY_TOKEN_ADDRESS'),
    },
    deployer: buildDeployer(env),
    parent: {
      address: String(env.PARENT_ADDRESS).trim(),
      privateKey: normalizePrivateKey(env.PARENT_PRIVATE_KEY),
    },
    dailyRates: {
      tristan: parseDailyRateHuman(env, 'CAPY_DAILY_TRISTAN'),
      bastian: parseDailyRateHuman(env, 'CAPY_DAILY_BASTIAN'),
    },
    tristan: {
      address: String(env.TRISTAN_ADDRESS).trim(),
      privateKey: normalizePrivateKey(env.TRISTAN_PRIVATE_KEY),
    },
    bastian: {
      address: String(env.BASTIAN_ADDRESS).trim(),
      privateKey: normalizePrivateKey(env.BASTIAN_PRIVATE_KEY),
    },
  };
}

/**
 * Missing money/RPC/wallet/daily keys from Soft Present REQUIRED_KEYS SSOT Soft≠Live.
 *
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} env
 * @returns {{ missingKeys: string[], missingClasses: string[] }}
 */
function listMissingMoneyConfigGaps(env) {
  const missingKeys = [];
  const classSet = new Set();
  for (const key of keysRequiredForEnv(env)) {
    const value = env?.[key];
    if (value === undefined || value === null || String(value).trim() === '') {
      missingKeys.push(key);
      const cls = MONEY_KEY_CLASS_BY_KEY[key];
      if (cls) classSet.add(cls);
    }
  }
  return {
    missingKeys,
    missingClasses: [...classSet].sort(),
  };
}

/**
 * Typed Soft money-config error Soft — operator hint = class Soft, not secrets Soft≠Live.
 *
 * @param {{ missingKeys: string[], missingClasses: string[] }} gaps
 * @returns {Error & { code: string, missingKeys: string[], missingClasses: string[] }}
 */
function createMoneyConfigError(gaps) {
  const classHint =
    gaps.missingClasses.length > 0 ? gaps.missingClasses.join(', ') : 'money';
  return Object.assign(
    new Error(
      `incomplete CAPY money config (missing class: ${classHint}); required keys absent`,
    ),
    {
      code: EMCP_CONFIG_MONEY,
      missingKeys: gaps.missingKeys,
      missingClasses: gaps.missingClasses,
    },
  );
}

/**
 * @param {NodeJS.ProcessEnv} env
 * @param {{ exitOnError?: boolean }} [options]
 * @returns {object}
 */
function loadAndValidateConfig(env, options = {}) {
  const { exitOnError = true } = options;
  const moneyGaps = listMissingMoneyConfigGaps(env);
  if (moneyGaps.missingKeys.length > 0) {
    const err = createMoneyConfigError(moneyGaps);
    console.error('❌ Capybara configuration validation failed:');
    moneyGaps.missingKeys.forEach((key) =>
      console.error(`  - ${key} is required`),
    );
    if (exitOnError) {
      process.exit(1);
    }
    throw err;
  }
  const errors = validateCapybaraEnv(env);
  if (errors.length > 0) {
    console.error('❌ Capybara configuration validation failed:');
    errors.forEach((error) => console.error(`  - ${error}`));
    if (exitOnError) {
      process.exit(1);
    }
    throw new Error(errors.join('; '));
  }
  return buildConfigFromEnv(env);
}

module.exports = {
  REQUIRED_KEYS,
  MONEY_KEY_CLASS_BY_KEY,
  EMCP_CONFIG_MONEY,
  DAILY_RATE_KEYS,
  ALLOWED_CAPY_MODES,
  ALLOWED_RECONCILE_MODES,
  resolveCapyMode,
  resolveReconcileMode,
  resolveActualSource,
  resolvePolygonscanApiKey,
  resolveScannerApiKey,
  resolvePolygonscanApiBase,
  resolveScannerApiBase,
  resolveIndexerChainId,
  resolvePolygonscanChainId,
  DEFAULT_POLYGONSCAN_API_BASE,
  DEFAULT_POLYGONSCAN_CHAIN_ID,
  isValidPolygonscanApiKeyShape,
  validateCapybaraEnv,
  listMissingMoneyConfigGaps,
  createMoneyConfigError,
  resolveNetworkScanner,
  buildConfigFromEnv,
  loadAndValidateConfig,
  resolveConfiguredAction,
  keysRequiredForEnv,
  normalizePrivateKey,
  normalizeRpcUrl,
  validateRpcUrlShape,
  parseDailyRateHuman,
};
