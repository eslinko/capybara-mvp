'use strict';

/**
 * SOA-02 statement.report — read three v_statement_* views (DP3).
 * Soft≠Live · structured payload only · ≠ markdown.
 */

const VIEW_MOVEMENT = 'v_statement_movement';
const VIEW_DEBT = 'v_statement_debt';
const VIEW_ADVANCE = 'v_statement_advance';

const DATE_COLUMN = Object.freeze({
  [VIEW_MOVEMENT]: 'posted_on',
  [VIEW_DEBT]: 'event_on',
  [VIEW_ADVANCE]: 'issued_on',
});

/** Payload section keys — align `statement-views-mapping-2026-12-11.md`. */
const STATEMENT_REPORT_SECTION_KEYS = Object.freeze([
  'movement',
  'debt',
  'advance',
]);

const STATEMENT_VIEW_BY_SECTION = Object.freeze({
  movement: VIEW_MOVEMENT,
  debt: VIEW_DEBT,
  advance: VIEW_ADVANCE,
});

const STATEMENT_REPORT_SERVICE_ID = 'statementReport';
const STATEMENT_REPORT_CONTRACT = 'statement.report';

/**
 * @param {Record<string, unknown> | null | undefined} input
 */
function parseStatementReportFilters(input) {
  const a = input && typeof input === 'object' ? input : {};
  const childMembershipId = String(
    a.child_membership_id ?? a.childMembershipId ?? '',
  ).trim();
  const mode = String(a.mode ?? '').trim();
  const dateFrom = String(a.date_from ?? a.dateFrom ?? '').trim();
  const dateTo = String(a.date_to ?? a.dateTo ?? '').trim();
  if (!childMembershipId || !mode) {
    throw Object.assign(
      new Error(
        'statement.report: child_membership_id and mode are required',
      ),
      { code: 'ESTATEMENT_ARGS' },
    );
  }
  return { childMembershipId, mode, dateFrom, dateTo };
}

/**
 * @param {object} client supabase-like client
 * @param {string} view
 * @param {string} dateColumn
 * @param {{ childMembershipId: string, mode: string, dateFrom: string, dateTo: string }} filters
 */
async function queryStatementView(client, view, dateColumn, filters) {
  let q = client
    .from(view)
    .select('*')
    .eq('child_membership_id', filters.childMembershipId)
    .eq('mode', filters.mode);
  if (filters.dateFrom) {
    q = q.gte(dateColumn, filters.dateFrom);
  }
  if (filters.dateTo) {
    q = q.lte(dateColumn, filters.dateTo);
  }
  const { data, error } = await q;
  if (error) {
    throw Object.assign(new Error(String(error.message || error)), {
      code: 'ESTATEMENT_DB',
    });
  }
  return Array.isArray(data) ? data : [];
}

/**
 * @param {object} client
 * @param {{ childMembershipId: string, mode: string, dateFrom: string, dateTo: string }} filters
 */
async function fetchStatementReport(client, filters) {
  const movement = await queryStatementView(
    client,
    VIEW_MOVEMENT,
    DATE_COLUMN[VIEW_MOVEMENT],
    filters,
  );
  const debt = await queryStatementView(
    client,
    VIEW_DEBT,
    DATE_COLUMN[VIEW_DEBT],
    filters,
  );
  const advance = await queryStatementView(
    client,
    VIEW_ADVANCE,
    DATE_COLUMN[VIEW_ADVANCE],
    filters,
  );
  return { movement, debt, advance };
}

/**
 * @param {import('./SoaMappingStore').SoaMappingStore} mappingStore
 */
function assertStatementReportMapping(mappingStore) {
  const hit = mappingStore.resolve(STATEMENT_REPORT_CONTRACT);
  if (!hit || hit.serviceId !== STATEMENT_REPORT_SERVICE_ID) {
    throw Object.assign(
      new Error(
        'statement.report mapping missing — register SOA-02 mapping entry',
      ),
      { code: 'ESTATEMENT_MAPPING' },
    );
  }
}

/**
 * @param {import('./SoaMappingStore').SoaMappingStore} mappingStore
 */
function registerStatementReportMapping(mappingStore) {
  mappingStore.register(STATEMENT_REPORT_CONTRACT, {
    serviceId: STATEMENT_REPORT_SERVICE_ID,
  });
}

module.exports = {
  VIEW_MOVEMENT,
  VIEW_DEBT,
  VIEW_ADVANCE,
  STATEMENT_REPORT_SECTION_KEYS,
  STATEMENT_VIEW_BY_SECTION,
  STATEMENT_VIEW_DATE_COLUMNS: DATE_COLUMN,
  STATEMENT_REPORT_SERVICE_ID,
  STATEMENT_REPORT_CONTRACT,
  parseStatementReportFilters,
  fetchStatementReport,
  registerStatementReportMapping,
  assertStatementReportMapping,
};