'use strict';

/**
 * SOA-12 — pool charge facade → family orchestrator (≠ ChargeToPoolAction wrap).
 */

const { poolChargeCommandFromEnv } = require('./moneyFamilyCommand');
const { runPoolChargeFromCommand } = require('./poolChargeOrchestratorService');

/**
 * Legacy Action bridge for SOA-07 F-COV-02. Hot path: `runPoolChargeOp` → U1 orchestrator (SOA-12).
 *
 * @param {import('../actions/ChargeToPoolAction')} action
 */
async function dispatchPoolCharge(action) {
  return action.runCore();
}

/**
 * @param {{
 *   env: NodeJS.ProcessEnv | Record<string, string | undefined>,
 *   command?: ReturnType<typeof poolChargeCommandFromEnv>,
 *   router: object,
 *   confirmFn?: (question: string) => Promise<string>,
 *   isTty?: boolean,
 * }} deps
 */
async function runPoolChargeOp(deps) {
  const command =
    deps.command ?? poolChargeCommandFromEnv(deps.env || {});
  return runPoolChargeFromCommand({
    command,
    router: deps.router,
    confirmFn: deps.confirmFn,
    isTty: deps.isTty,
  });
}

module.exports = {
  dispatchPoolCharge,
  runPoolChargeOp,
};