'use strict';

/**
 * Mint local Bearer via /auth/challenge→verify (never returns token to caller logs).
 */

const fs = require('fs/promises');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');
const { Wallet } = require('ethers');

const execFileAsync = promisify(execFile);

/**
 * @param {string} envPath
 */
async function loadEnvFile(envPath) {
  const text = await fs.readFile(envPath, 'utf8');
  const env = {};
  for (const line of text.split('\n')) {
    const m = /^([A-Z0-9_]+)=(.*)$/.exec(line.trim());
    if (m) env[m[1]] = m[2];
  }
  return env;
}

/**
 * @param {string} host
 * @param {string} address
 */
async function postJson(host, pathname, body) {
  const { stdout } = await execFileAsync(
    'curl',
    [
      '-sS',
      '-H',
      'Content-Type: application/json',
      '-X',
      'POST',
      `${host}${pathname}`,
      '-d',
      JSON.stringify(body),
    ],
    { timeout: 12000 },
  );
  return JSON.parse(stdout);
}

/**
 * @param {{ host: string, envPath: string }} opts
 * @returns {Promise<{ ok: boolean, token?: string, error?: string }>}
 */
async function mintLocalBearer(opts) {
  const env = await loadEnvFile(opts.envPath);
  const pk = env.PARENT_PRIVATE_KEY || env.DEPLOYER_PRIVATE_KEY;
  if (!pk || pk.includes('your_')) {
    return { ok: false, error: 'parent key absent or placeholder' };
  }
  const wallet = new Wallet(pk.startsWith('0x') ? pk : `0x${pk}`);
  const address = wallet.address;
  const challenge = await postJson(opts.host, '/auth/challenge', { address });
  if (!challenge.ok || !challenge.message) {
    return { ok: false, error: 'challenge failed' };
  }
  const signature = await wallet.signMessage(challenge.message);
  const verified = await postJson(opts.host, '/auth/verify', {
    challengeId: challenge.challengeId,
    signature,
  });
  if (!verified.ok || !verified.token) {
    return { ok: false, error: 'verify failed' };
  }
  return { ok: true, token: verified.token };
}

module.exports = { mintLocalBearer, loadEnvFile };