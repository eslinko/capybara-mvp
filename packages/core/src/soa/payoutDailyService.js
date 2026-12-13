'use strict';

/**
 * SOA-12 — daily payout facade → family orchestrator (≠ DailyPaymentsAction wrap).
 */

const { payoutDailyCommandFromEnv } = require('./moneyFamilyCommand');
const { runPayoutDailyFromCommand } = require('./payoutDailyOrchestratorService');

/**
 * Legacy Action bridge for SOA-07 F-COV-02 (`dispatchPayoutDaily` → thin Action `runCore`).
 * Hot path for MCP/CLI/FromEnv: `runPayoutDailyOp` → U1 `runPayoutDailyFromCommand` (SOA-12).
 *
 * @param {import('../actions/DailyPaymentsAction')} action
 */
async function dispatchPayoutDaily(action) {
  return action.runCore();
}

/**
 * @param {{
 *   env: NodeJS.ProcessEnv | Record<string, string | undefined>,
 *   command?: ReturnType<typeof payoutDailyCommandFromEnv>,
 *   router: object,
 *   journalStore?: object | null,
 *   confirmFn?: (question: string) => Promise<string>,
 *   isTty?: boolean,
 * }} deps
 */
async function runPayoutDailyOp(deps) {
  const command =
    deps.command ?? payoutDailyCommandFromEnv(deps.env || {});
  return runPayoutDailyFromCommand({
    command,
    router: deps.router,
    journalStore: deps.journalStore ?? null,
    confirmFn: deps.confirmFn,
    isTty: deps.isTty,
  });
}

module.exports = {
  dispatchPayoutDaily,
  runPayoutDailyOp,
};