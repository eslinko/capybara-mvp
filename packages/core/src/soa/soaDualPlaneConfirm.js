'use strict';

/**
 * SOA-19 (H2) — dual-plane confirm honesty (DP-4).
 *
 * - **Facade plane (MCP):** `confirm_token` / DualAuth / RoleGate on `host/mcp/*` only.
 * - **Collaborator plane (CLI):** `confirmFn` + `isTty` → `confirmPayment` — operator UX, not MCP AuthZ.
 *
 * Soft≠Live · consume arch-21 `03-confirm-gated-entry-h2-h6.md` · ≠ REQ-21 Accept / Live Pass.
 */

const { confirmPayment } = require('../daily-payments/confirmPayment');

/** @type {true} Contract marker for Soft verify (AC-H02 baseline). */
const SOA_H2_DUAL_PLANE_CONFIRM_CONTRACT = true;

/** @type {true} Domain soa orchestrators must not validate MCP confirm_token (AC-H08). */
const SOA_H2_MCP_CONFIRM_FACADE_ONLY = true;

/**
 * Whether interactive CLI confirm is explicitly skipped (mock UX only — not silent gfl_reality).
 * @param {boolean} isMockMode
 * @param {boolean} allowMockSkipInteractiveConfirm
 * @returns {boolean}
 */
function shouldSkipInteractiveCliConfirm(isMockMode, allowMockSkipInteractiveConfirm) {
  return isMockMode === true && allowMockSkipInteractiveConfirm === true;
}

/**
 * CLI collaborator confirm before mutating money path (AC-H02).
 *
 * @param {{
 *   isMockMode: boolean,
 *   allowMockSkipInteractiveConfirm?: boolean,
 *   owedTotalDisplay: string,
 *   walletName: string,
 *   confirmFn?: (question: string) => Promise<string>,
 *   isTty?: boolean,
 *   question?: string | null,
 * }} params
 * @returns {Promise<boolean>}
 */
async function confirmCliCollaboratorBeforeMoneyTransfer(params) {
  const {
    isMockMode,
    allowMockSkipInteractiveConfirm = false,
    owedTotalDisplay,
    walletName,
    confirmFn,
    isTty,
    question,
  } = params;

  if (shouldSkipInteractiveCliConfirm(isMockMode, allowMockSkipInteractiveConfirm)) {
    return true;
  }

  return confirmPayment({
    owedTotalDisplay,
    walletName,
    confirmFn,
    isTty,
    question,
  });
}

module.exports = {
  SOA_H2_DUAL_PLANE_CONFIRM_CONTRACT,
  SOA_H2_MCP_CONFIRM_FACADE_ONLY,
  shouldSkipInteractiveCliConfirm,
  confirmCliCollaboratorBeforeMoneyTransfer,
};