'use strict';

/**
 * SOA-01 — contract args → service entry (DP1 skeleton; SOA-02 extends).
 * Soft≠Live · ≠ invent REQ-18 Accept.
 */

/**
 * @typedef {{ serviceId: string, handler?: Function }} SoaMappingEntry
 */

class SoaMappingStore {
  constructor() {
    /** @type {Map<string, SoaMappingEntry>} */
    this._entries = new Map();
  }

  /**
   * @param {string} contractKey MCP/CLI contract id (e.g. future `statement.report`)
   * @param {SoaMappingEntry} entry
   */
  register(contractKey, entry) {
    const key = String(contractKey || '').trim();
    if (!key) {
      throw new Error('SoaMappingStore.register: contractKey required');
    }
    if (!entry || typeof entry.serviceId !== 'string' || !entry.serviceId.trim()) {
      throw new Error('SoaMappingStore.register: entry.serviceId required');
    }
    this._entries.set(key, {
      serviceId: entry.serviceId.trim(),
      handler: typeof entry.handler === 'function' ? entry.handler : undefined,
    });
  }

  /**
   * @param {string} contractKey
   * @returns {SoaMappingEntry | null}
   */
  resolve(contractKey) {
    const key = String(contractKey || '').trim();
    if (!key) return null;
    const hit = this._entries.get(key);
    return hit ? { ...hit } : null;
  }

  /** @returns {string[]} */
  listContractKeys() {
    return [...this._entries.keys()];
  }
}

module.exports = {
  SoaMappingStore,
};