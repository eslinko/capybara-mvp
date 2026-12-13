'use strict';

/**
 * SOA-12 — activity payout facade → family orchestrator (≠ ActivityPayoutAction wrap).
 */

const { activityPayoutCommandFromEnv } = require('./moneyFamilyCommand');
const { runActivityPayoutFromCommand } = require('./activityPayoutOrchestratorService');

/**
 * Legacy Action bridge for SOA-07 F-COV-02. Hot path: `runActivityValidatePayoutOp` → U1 (SOA-12).
 *
 * @param {import('../actions/ActivityPayoutAction')} action
 */
async function dispatchActivityValidatePayout(action) {
  return action.runCore();
}

/**
 * @param {{
 *   env: NodeJS.ProcessEnv | Record<string, string | undefined>,
 *   command?: ReturnType<typeof activityPayoutCommandFromEnv>,
 *   router: object,
 *   journalStore?: object | null,
 *   confirmFn?: (question: string) => Promise<string>,
 *   isTty?: boolean,
 *   actor?: object | null,
 *   actionOptions?: object,
 * }} deps
 */
async function runActivityValidatePayoutOp(deps) {
  const command =
    deps.command ?? activityPayoutCommandFromEnv(deps.env || {});
  return runActivityPayoutFromCommand({
    command,
    router: deps.router,
    journalStore: deps.journalStore ?? null,
    confirmFn: deps.confirmFn,
    isTty: deps.isTty,
    actor: deps.actor,
    actionOptions: deps.actionOptions,
  });
}

module.exports = {
  dispatchActivityValidatePayout,
  runActivityValidatePayoutOp,
};