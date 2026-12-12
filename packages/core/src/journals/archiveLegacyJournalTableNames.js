'use strict';

/**
 * SOA-04 — dropped legacy journal table **names** (archive / backfill / migrate only).
 * Runtime host/MCP/CLI SoT = posting §4 tables (`allowance_line`, `debt_event`, `advance`).
 * Soft≠Live · ≠ invent re-DROP · REQ-18 §0 tables already dropped Live.
 */
const ARCHIVE_LEGACY_JOURNAL_TABLE_NAMES = Object.freeze({
  activity: 'activity_journal_entries',
  advance: 'advance_journal_entries',
  debt: 'debt_journal_entries',
});

module.exports = {
  ARCHIVE_LEGACY_JOURNAL_TABLE_NAMES,
};