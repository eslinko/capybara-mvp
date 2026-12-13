'use strict';

/**
 * Capybara CLI entry — lives in capybara/; scripts/capybara.js is a thin shim.
 *
 * Usage (from repo root):
 *   CAPYBARA_ACTION=0 node scripts/capybara.js
 *   CAPYBARA_ACTION=0 npm run cli   (from capybara/)
 */
const logger = require('../packages/core/src/lib/infrastructure/Logger');
const CapybaraRouter = require('../packages/core/src/CapybaraRouter');
const { exitCodeForDebtError } = require('../packages/core/src/actions/DebtLedgerAction');
const { exitCodeForAdvanceError } = require('../packages/core/src/actions/AdvanceLedgerAction');
const { formatHumanBlock } = require('../packages/core/src/debt/debtStatusHuman');
const { formatAdvanceHumanBlock } = require('../packages/core/src/advance/advanceStatusHuman');

async function main() {
  const logLevel = process.env.LOG_LEVEL || (process.env.DEBUG ? 'debug' : 'info');
  logger.setLevel(logLevel);

  const rawAction = process.env.CAPYBARA_ACTION;
  if (rawAction === undefined || rawAction === null || String(rawAction).trim() === '') {
    logger.error('CAPYBARA_ACTION is required (e.g. CAPYBARA_ACTION=0 node scripts/capybara.js)');
    process.exit(1);
  }

  const action = parseInt(String(rawAction).trim(), 10);
  if (Number.isNaN(action)) {
    logger.error(`Invalid CAPYBARA_ACTION: ${rawAction}`);
    process.exit(1);
  }

  if (action === 5) {
    logger.error('Unknown Capybara action: 5. use 51 or 52');
    process.exit(1);
  }

  const {
    STATEMENT_REPORT_CLI_ACTION,
    runStatementReportCli,
  } = require('./statementReportCli');
  if (action === STATEMENT_REPORT_CLI_ACTION) {
    try {
      const result = await runStatementReportCli(process.env);
      process.stdout.write(`${JSON.stringify(result)}\n`);
    } catch (error) {
      const code =
        error && error.code
          ? String(error.code)
          : 'ESTATEMENT_CLI';
      logger.error(`statement.report CLI failed (${code}):`, error.message);
      process.exit(1);
    }
    return;
  }

  if (action === 6 || action === 7) {
    const wallet = process.env.CAPYBARA_WALLET;
    const walletKey = wallet === undefined || wallet === null ? '' : String(wallet).trim().toLowerCase();
    const label = action === 7 ? 'action 7' : 'action 6';
    if (walletKey !== 'tristan' && walletKey !== 'bastian') {
      logger.error(`CAPYBARA_WALLET must be tristan or bastian for ${label}`);
      process.exit(1);
    }
  }

  // Actions 51 and 52 do not use CAPYBARA_WALLET (unlike 1, 2, and 4).
  if (action === 1 || action === 2 || action === 4) {
    const wallet = process.env.CAPYBARA_WALLET;
    if (wallet === undefined || wallet === null || String(wallet).trim() === '') {
      logger.error(
        `CAPYBARA_WALLET is required for action ${action} (e.g. CAPYBARA_ACTION=${action} CAPYBARA_WALLET=tristan node scripts/capybara.js)`
      );
      process.exit(1);
    }
    if (action === 2 || action === 4) {
      const walletKey = String(wallet).toLowerCase().trim();
      if (walletKey !== 'tristan' && walletKey !== 'bastian') {
        logger.error(`CAPYBARA_WALLET must be tristan or bastian for action ${action}`);
        process.exit(1);
      }
    }
  }

  const debtOp =
    action === 6 ? String(process.env.CAPYBARA_DEBT_OP ?? '').trim() : '';
  const advanceOp =
    action === 7 ? String(process.env.CAPYBARA_ADVANCE_OP ?? '').trim() : '';
  const isDebtAdvanceRead =
    (action === 6 && (debtOp === 'summary' || debtOp === 'show')) ||
    (action === 7 && (advanceOp === 'summary' || advanceOp === 'show'));
  const isDebtAdvanceMutate =
    (action === 6 && debtOp && !isDebtAdvanceRead) ||
    (action === 7 && advanceOp && !isDebtAdvanceRead);
  const isMoneyToolsSoa =
    action === 2 || action === 3 || action === 4;
  const isSweepSoa = action === 1;

  const router = new CapybaraRouter();
  // Soft≠Live JCUT-02: Actions 2/6/7 receive journalStore via router compose Soft.
  try {
    let result;
    if (isDebtAdvanceRead) {
      const { runDebtAdvanceReadCli } = require('./debtAdvanceReadCli');
      await router.initialize();
      const payload = await runDebtAdvanceReadCli(process.env, {
        router,
        journalStore: router.journalStore,
      });
      result = payload.ledger;
    } else if (isDebtAdvanceMutate) {
      const { runDebtAdvanceMutateCli } = require('./debtAdvanceMutateCli');
      await router.initialize();
      const payload = await runDebtAdvanceMutateCli(process.env, {
        router,
        journalStore: router.journalStore,
      });
      result = payload.ledger;
    } else if (isSweepSoa) {
      const { runSweepCli } = require('./sweepCli');
      await router.initialize();
      const payload = await runSweepCli(process.env, {
        router,
        journalStore: router.journalStore,
      });
      result = payload.ledger;
    } else if (isMoneyToolsSoa) {
      const { runMoneyToolsCli } = require('./moneyToolsCli');
      await router.initialize();
      const payload = await runMoneyToolsCli(process.env, {
        router,
        journalStore: router.journalStore,
      });
      result = payload.ledger;
    } else {
      result = await router.route(action);
    }
    if (action === 6 && result && (result.op === 'summary' || result.op === 'show')) {
      process.stdout.write(`${JSON.stringify(result)}\n`);
      const human = formatHumanBlock(result);
      if (human) process.stderr.write(human);
    }
    if (action === 7 && result && (result.op === 'summary' || result.op === 'show')) {
      process.stdout.write(`${JSON.stringify(result)}\n`);
      const human = formatAdvanceHumanBlock(result);
      if (human) process.stderr.write(human);
    }
  } catch (error) {
    if (error.message && error.message.includes('Unknown Capybara action')) {
      logger.error(error.message);
    } else {
      logger.error('Capybara CLI failed:', error.message);
    }
    if (action === 6) {
      process.exit(exitCodeForDebtError(error));
    }
    if (action === 7) {
      process.exit(exitCodeForAdvanceError(error));
    }
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { main };
