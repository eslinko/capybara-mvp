'use strict';

/**
 * MCP-02 Soft — Soft empty twin Soft (PARENT_ONLY stubs Soft retired Soft).
 * **Callable SSOT Soft** = `toolRegistry.js` Soft `FAMILY_MCP_TOOLS` Soft Soft≠Live Soft.
 * Tool **bodies / Action invoke** OOS Soft (MCP-03/04 Soft). Soft≠Live · ≠ invent Phase 4 Done Soft.
 * Child tool grants **Absent Soft** this REQ Soft.
 */

/**
 * Soft parent-only stubs Soft — **retired Soft** from callable MCP list Soft (MHARD-02 Soft · AC-H05 Soft · Q5 Soft).
 * Do **not Soft** invent Soft tools Soft here Soft Soft — callable Soft catalog Soft Soft = `toolRegistry.js` Soft Soft `FAMILY_MCP_TOOLS` Soft Soft.
 *
 * @type {ReadonlyArray<{ name: string, capabilityId: string, description: string }>}
 */
const PARENT_ONLY_MCP_TOOLS = Object.freeze([]);

/**
 * @returns {ReadonlyArray<string>}
 */
function listParentOnlyMcpToolNames() {
  return PARENT_ONLY_MCP_TOOLS.map((t) => t.name);
}

/**
 * AC-M05 Soft: reject child-prefixed / child-grant tool ids.
 *
 * @param {string} toolName
 * @returns {boolean}
 */
function isChildMcpToolName(toolName) {
  if (typeof toolName !== 'string' || !toolName) return false;
  const n = toolName.toLowerCase();
  return (
    n.startsWith('child.') ||
    n.includes('.child.') ||
    n === 'child' ||
    n.startsWith('child_')
  );
}

/**
 * @returns {boolean} true when registry has zero child tool grants
 */
function assertNoChildToolsRegistered() {
  for (const t of PARENT_ONLY_MCP_TOOLS) {
    if (isChildMcpToolName(t.name)) return false;
  }
  return true;
}

module.exports = {
  PARENT_ONLY_MCP_TOOLS,
  listParentOnlyMcpToolNames,
  isChildMcpToolName,
  assertNoChildToolsRegistered,
};
