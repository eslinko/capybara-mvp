'use strict';

const { dispatchAdvanceOrchestratorMutateMethod } = require('./advanceLedgerOrchestratorMutateDispatch');
const { LEDGER_OPS, validationError } = require('./advanceLedgerOrchestratorSupport');
const {
  runAdvanceSummaryRead,
  runAdvanceShowRead,
} = require('./advanceLedgerReadService');

/** SOA-21 (H5) — advance `run*FromCommand` + embedded factory (U-mod internal). */

async function runAdvanceLedgerMutateFromCommand(deps) {
  const { AdvanceLedgerOrchestrator } = require('./advanceLedgerOrchestratorService');
  const op = String(deps.advanceOp ?? '').trim();
  const orchestrator = new AdvanceLedgerOrchestrator(deps.router, {
    command: deps.command,
    advanceRoot: deps.advanceRoot,
    limitsPath: deps.limitsPath,
    confirmFn: deps.confirmFn,
    isTty: deps.isTty,
    journalStore: deps.journalStore ?? null,
    decimals: deps.decimals ?? null,
    transferFn: deps.transferFn,
    balanceFn: deps.balanceFn,
    readReceiptFn: deps.readReceiptFn,
  });
  return dispatchAdvanceOrchestratorMutateMethod(orchestrator, op);
}

async function runAdvanceLedgerOpFromCommand(deps) {
  const op = String(deps.command?.op ?? '').trim();
  if (!LEDGER_OPS.includes(op)) {
    throw validationError(
      `unknown CAPYBARA_ADVANCE_OP: ${op || '(empty)'}. Available: ${LEDGER_OPS.join(', ')}`,
    );
  }
  if (op === 'summary') {
    return runAdvanceSummaryRead(deps);
  }
  if (op === 'show') {
    return runAdvanceShowRead(deps);
  }
  return runAdvanceLedgerMutateFromCommand({
    ...deps,
    advanceOp: op,
  });
}

module.exports = {
  runAdvanceLedgerMutateFromCommand,
  runAdvanceLedgerOpFromCommand,
};