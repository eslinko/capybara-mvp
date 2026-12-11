'use strict';

/**
 * LPOST-12 — payload pagination Soft≠Live · no live PG.
 */

const { expect } = require('chai');
const {
  loadLedgerPayloadEvents,
  PAYLOAD_PAGE_SIZE,
  PAYLOAD_TABLES,
} = require('../../packages/core/src/journals/ledgerMigrateSources');

/**
 * @param {Record<string, Array<{ id: number, payload: object }>>} rowsByTable
 * @param {{ rangeCalls?: Record<string, number>; orderCalls?: Record<string, Array<{ column: string; ascending: boolean }>> }} [stats]
 */
function createPagedPayloadClient(rowsByTable, stats = {}) {
  /** @type {Record<string, number>} */
  const rangeCalls = stats.rangeCalls || {};
  /** @type {Record<string, Array<{ column: string; ascending: boolean }>>} */
  const orderCalls = stats.orderCalls || {};
  function from(table) {
    const all = rowsByTable[table] || [];
    let rangeFrom = null;
    let rangeTo = null;
    const api = {
      select() {
        return api;
      },
      not() {
        return api;
      },
      order(column, opts) {
        if (!orderCalls[table]) orderCalls[table] = [];
        orderCalls[table].push({
          column,
          ascending: opts?.ascending === true,
        });
        return api;
      },
      range(fromIdx, toIdx) {
        rangeCalls[table] = (rangeCalls[table] || 0) + 1;
        rangeFrom = fromIdx;
        rangeTo = toIdx;
        return api;
      },
      then(resolve, reject) {
        const slice = all.slice(rangeFrom, rangeTo + 1);
        return Promise.resolve({ data: slice, error: null }).then(resolve, reject);
      },
    };
    return api;
  }
  return { from, rangeCalls, orderCalls };
}

function expectOrderById(stats, table, expectedCount) {
  const calls = (stats.orderCalls || {})[table] || [];
  expect(calls).to.have.length(expectedCount);
  for (const call of calls) {
    expect(call.column).to.equal('id');
    expect(call.ascending).to.equal(true);
  }
}

function payloadRow(id) {
  return { id, payload: { type: 'day', date: '2026-10-01', wallet: 'tristan' } };
}

describe('LPOST-12 payload read all pages Soft≠Live', () => {
  it('AC-LPOST-12c two full pages then remainder on activity table', async () => {
    const rows = [];
    for (let i = 0; i < PAYLOAD_PAGE_SIZE + 5; i += 1) {
      rows.push(payloadRow(i + 1));
    }
    const stats = { rangeCalls: {}, orderCalls: {} };
    const client = createPagedPayloadClient(
      { activity_journal_entries: rows },
      stats,
    );
    const events = await loadLedgerPayloadEvents(client);
    expect(events).to.have.length(PAYLOAD_PAGE_SIZE + 5);
    expect(stats.rangeCalls.activity_journal_entries).to.equal(2);
    expectOrderById(stats, 'activity_journal_entries', 2);
  });

  it('AC-LPOST-12c short page does not request a second range', async () => {
    const stats = { rangeCalls: {}, orderCalls: {} };
    const rowsByTable = {};
    for (const table of PAYLOAD_TABLES) {
      rowsByTable[table] = [payloadRow(1)];
    }
    const client = createPagedPayloadClient(rowsByTable, stats);
    const events = await loadLedgerPayloadEvents(client);
    expect(events).to.have.length(PAYLOAD_TABLES.length);
    for (const table of PAYLOAD_TABLES) {
      expect(stats.rangeCalls[table]).to.equal(1);
      expectOrderById(stats, table, 1);
    }
  });
});