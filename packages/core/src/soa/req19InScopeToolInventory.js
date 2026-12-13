'use strict';

/**
 * REQ-19 §2 in-scope family MCP tool names (SSOT for Soft recount · SOA-09).
 * Soft≠Live · synced with `host/mcp/toolRegistry.js` FAMILY_MCP_TOOLS · ≠ 51/52.
 */

const REQ19_IN_SCOPE_TOOL_NAMES = Object.freeze([
  'family.check',
  'capy.sweep',
  'payout.daily',
  'pool.charge',
  'activity.validate_payout',
  'debt.summary',
  'debt.show',
  'debt.create',
  'debt.repay',
  'debt.forgive',
  'debt.fine',
  'debt.cancel_fine',
  'debt.sanction_add',
  'debt.sanction_cancel',
  'debt.set_due',
  'debt.reconcile',
  'debt.resolve_closure',
  'advance.summary',
  'advance.show',
  'advance.issue',
  'advance.forgive',
  'advance.settle',
  'statement.report',
]);

/** @param {string} name */
function isReq19InScopeToolName(name) {
  return REQ19_IN_SCOPE_TOOL_NAMES.includes(String(name || '').trim());
}

module.exports = {
  REQ19_IN_SCOPE_TOOL_NAMES,
  isReq19InScopeToolName,
};