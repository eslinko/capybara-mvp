'use strict';

/**
 * SOA-13 — sweep facade → family orchestrator (≠ SweepToParentAction wrap).
 *
 * **Hot path (MCP / CLI / FromEnv):** `runSweepOp` → U1 `runSweepFromCommand`.
 * **Legacy bridge (SOA-08 F-COV-02):** thin `SweepToParentAction` + `dispatchSweep` → `runCore`
 * still exercises the same U1 body; do not remove without SOA-08 regression plan.
 */

const { sweepCommandFromEnv } = require('./sweepCommand');
const { runSweepFromCommand } = require('./sweepOrchestratorService');

/**
 * Legacy Action bridge for SOA-08 F-COV-02 (`dispatchSweep` → thin Action `runCore`).
 * Hot path: `runSweepOp` → U1 `runSweepFromCommand` (SOA-13).
 *
 * @param {import('../actions/SweepToParentAction')} action
 */
async function dispatchSweep(action) {
  return action.runCore();
}

/**
 * @param {{
 *   env: NodeJS.ProcessEnv | Record<string, string | undefined>,
 *   command?: ReturnType<typeof sweepCommandFromEnv>,
 *   router: object,
 *   journalStore?: object | null,
 * }} deps
 */
async function runSweepOp(deps) {
  const command = deps.command ?? sweepCommandFromEnv(deps.env || {});
  return runSweepFromCommand({
    command,
    router: deps.router,
    journalStore: deps.journalStore ?? null,
  });
}

module.exports = {
  dispatchSweep,
  runSweepOp,
};