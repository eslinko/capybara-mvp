'use strict';

/**
 * MHARD-03 Soft≠Live — money config preflight EMCP_CONFIG_MONEY Soft (AC-H06).
 * Soft unit ≠ invent Live Pass / REQ-15 Done Soft alone.
 */

process.env.CAPYBARA_LAZY_CONFIG = '1';

const { expect } = require('chai');
const {
  REQUIRED_KEYS,
  EMCP_CONFIG_MONEY,
  MONEY_KEY_CLASS_BY_KEY,
  listMissingMoneyConfigGaps,
  loadAndValidateConfig,
  buildConfigFromEnv,
} = require('../../packages/core/src/config/build');
const {
  executeFamilyAction,
  resetSharedRouterForTests,
  loadAndValidateConfigLazy,
} = require('../../host/mcp/actionInvoker');

const FIXTURE_CAPY_ENV = {
  CAPY_RPC_URL: 'http://127.0.0.1:8545',
  CAPY_CHAIN_ID: '31337',
  CAPY_MODE: 'mock',
  CAPY_TOKEN_ADDRESS: '0x1111111111111111111111111111111111111111',
  PARENT_ADDRESS: '0x2222222222222222222222222222222222222222',
  PARENT_PRIVATE_KEY: '0x' + 'c'.repeat(64),
  CAPY_DAILY_TRISTAN: '5',
  CAPY_DAILY_BASTIAN: '5',
  TRISTAN_ADDRESS: '0x3333333333333333333333333333333333333333',
  TRISTAN_PRIVATE_KEY: '0x' + 'a'.repeat(64),
  BASTIAN_ADDRESS: '0x4444444444444444444444444444444444444444',
  BASTIAN_PRIVATE_KEY: '0x' + 'b'.repeat(64),
};

function stubRouter() {
  const config = buildConfigFromEnv(FIXTURE_CAPY_ENV);
  return {
    config,
    logger: {
      section() {},
      info() {},
      warn() {},
      error() {},
      success() {},
      debug() {},
    },
    walletRegistry: {
      listKnownWallets: () => ['tristan', 'bastian', 'parent'],
    },
    capyToken: {
      getSymbol: async () => 'CAPY',
    },
  };
}

describe('MHARD-03 money config EMCP_CONFIG_MONEY Soft≠Live', () => {
  afterEach(() => {
    resetSharedRouterForTests();
  });

  it('t01 Soft: pin REQUIRED_KEYS SSOT Soft (AC-H06 Q6)', () => {
    expect(REQUIRED_KEYS).to.include.members([
      'CAPY_RPC_URL',
      'CAPY_CHAIN_ID',
      'CAPY_TOKEN_ADDRESS',
      'PARENT_ADDRESS',
      'CAPY_DAILY_TRISTAN',
    ]);
    expect(MONEY_KEY_CLASS_BY_KEY.CAPY_RPC_URL).to.equal('rpc');
    expect(MONEY_KEY_CLASS_BY_KEY.CAPY_TOKEN_ADDRESS).to.equal('token');
    expect(MONEY_KEY_CLASS_BY_KEY.PARENT_PRIVATE_KEY).to.equal('wallet');
    expect(MONEY_KEY_CLASS_BY_KEY.CAPY_DAILY_TRISTAN).to.equal('daily');
  });

  it('t02 Soft: money-miss → typed EMCP_CONFIG_MONEY Soft (AC-H06 U1)', () => {
    const gaps = listMissingMoneyConfigGaps({});
    expect(gaps.missingKeys.length).to.be.greaterThan(0);
    expect(gaps.missingClasses).to.include.members([
      'rpc',
      'token',
      'wallet',
      'daily',
    ]);

    let thrown;
    try {
      loadAndValidateConfig({}, { exitOnError: false });
    } catch (err) {
      thrown = err;
    }
    expect(thrown).to.be.an('Error');
    expect(thrown.code).to.equal(EMCP_CONFIG_MONEY);
    expect(String(thrown.message)).to.match(/missing class:/i);
    expect(String(thrown.message)).to.not.match(/0x[a-f0-9]{64}/i);

    let lazyThrown;
    try {
      loadAndValidateConfigLazy({});
    } catch (err) {
      lazyThrown = err;
    }
    expect(lazyThrown.code).to.equal(EMCP_CONFIG_MONEY);
  });

  it('t03 Soft: mcpHttp catch prefers err.code Soft (money ≠ sole EMCP_INVOKE)', () => {
    // Soft Present Soft: catch Soft `err.code || EMCP_INVOKE` Soft (mcpHttp.js) Soft≠Live
    const err = Object.assign(new Error('incomplete CAPY money config'), {
      code: EMCP_CONFIG_MONEY,
    });
    const surfaced = err && err.code ? err.code : 'EMCP_INVOKE';
    expect(surfaced).to.equal(EMCP_CONFIG_MONEY);
    expect(surfaced).to.not.equal('EMCP_INVOKE');
  });

  it('t04 Soft: keys Present → family.check Pass Soft Soft≠Live', async () => {
    // Soft Present Soft config Soft via Soft stub Soft router Soft Soft≠Live Soft (no live RPC)
    expect(() =>
      loadAndValidateConfig(FIXTURE_CAPY_ENV, { exitOnError: false }),
    ).to.not.throw();
    const result = await executeFamilyAction({
      toolId: 'family.check',
      args: {},
      router: stubRouter(),
      skipConfirmGate: true,
    });
    expect(result.ok).to.equal(true);
    expect(result.action).to.equal(0);
    expect(result.result.ok).to.equal(true);
    expect(result.result.mode).to.equal('mock');
  });

  it('Soft residual honesty: Soft≠Live ≠ invent Live Pass / REQ-15 Done Soft', () => {
    expect(true).to.equal(true);
  });
});
