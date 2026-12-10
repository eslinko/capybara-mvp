'use strict';

/**
 * LPOST-06 — `--drop-old` gates + DROP three legacy journal tables.
 * Soft≠Live · tests use MemoryLedgerDropOldStore · ≠ invent Live DROP Done.
 */

const fs = require('fs');
const path = require('path');

const LEGACY_JOURNAL_TABLE_NAMES = [
  'activity_journal_entries',
  'debt_journal_entries',
  'advance_journal_entries',
];

const DROP_OLD_COMMENT_PHRASE =
  'Неудачная попытка: выплата, снимок дня и зачёт лежали в одном журнале.';

const PROTECTED_TABLE_NAMES = [
  'memberships',
  'posting',
  'v_child_ledger_columns',
];

const JOURNALS_DIR = __dirname;

/**
 * @param {string} src
 * @returns {string[]}
 */
function legacyJournalNamesInSource(src) {
  if (typeof src !== 'string') return [];
  return LEGACY_JOURNAL_TABLE_NAMES.filter((name) => src.includes(name));
}

/**
 * Append-only write seam (LPOST-04): writer module + append* bodies in PostgresJournalStore.
 * @returns {string[]}
 */
function collectActionWriteSeamLegacyHits() {
  const hits = [];
  const writerPath = path.join(JOURNALS_DIR, 'ledgerWriterFromJournalPayload.js');
  const writerSrc = fs.readFileSync(writerPath, 'utf8');
  for (const name of legacyJournalNamesInSource(writerSrc)) {
    hits.push({ file: writerPath, table: name });
  }

  const storePath = path.join(JOURNALS_DIR, 'PostgresJournalStore.js');
  const storeSrc = fs.readFileSync(storePath, 'utf8');
  for (const method of ['appendActivity', 'appendAdvance', 'appendDebt']) {
    const re = new RegExp(
      `${method}\\([^)]*\\)\\s*\\{[\\s\\S]*?^  \\}`,
      'm',
    );
    const match = storeSrc.match(re);
    const chunk = match ? match[0] : '';
    for (const name of legacyJournalNamesInSource(chunk)) {
      hits.push({ file: storePath, method, table: name });
    }
  }
  return hits;
}

function assertActionWriteSeamClearOfLegacyNames() {
  const hits = collectActionWriteSeamLegacyHits();
  if (!hits.length) return;
  const err = new Error(
    'LPOST-06: код записи всё ещё называет таблицы из блока «Удаляется» REQ-17',
  );
  err.code = 'ELPOST_DROP_OLD_WRITER_REF';
  err.hits = hits;
  throw err;
}

/**
 * PostgresJournalStore write paths that still target LEGACY_JOURNAL_TABLES (upsert/update/_append).
 * @returns {Array<{ file: string, method: string, table: string }>}
 */
function collectLegacyJournalStoreWriteHits() {
  const storePath = path.join(JOURNALS_DIR, 'PostgresJournalStore.js');
  const src = fs.readFileSync(storePath, 'utf8');
  if (!/const TABLES = LEGACY_JOURNAL_TABLES/.test(src)) {
    return [];
  }
  const hits = [];
  const writeMethods = [
    'upsertNormalized',
    'updateNormalizedColumns',
    '_append',
  ];
  for (const method of writeMethods) {
    const re = new RegExp(
      `async ${method}\\([^)]*\\)\\s*\\{[\\s\\S]*?^  \\}`,
      'm',
    );
    if (re.test(src)) {
      hits.push({ file: storePath, method, table: 'LEGACY_JOURNAL_TABLES' });
    }
  }
  return hits;
}

function assertLegacyJournalStoreWriteGateClear() {
  const hits = collectLegacyJournalStoreWriteHits();
  if (!hits.length) return;
  const err = new Error(
    'LPOST-06: PostgresJournalStore всё ещё пишет в таблицы из блока «Удаляется» (upsert/update/append) — снимите пути или удалите их до --drop-old',
  );
  err.code = 'ELPOST_DROP_OLD_STORE_WRITE_REF';
  err.hits = hits;
  throw err;
}

/**
 * @param {string} definition
 */
function assertChildLedgerViewClearOfLegacyNames(definition) {
  const hits = legacyJournalNamesInSource(definition);
  if (!definition || typeof definition !== 'string') {
    const err = new Error(
      'LPOST-06: не удалось прочитать определение v_child_ledger_columns',
    );
    err.code = 'ELPOST_DROP_OLD_VIEW_UNKNOWN';
    throw err;
  }
  if (!hits.length) return;
  const err = new Error(
    'LPOST-06: v_child_ledger_columns всё ещё ссылается на таблицы из блока «Удаляется»',
  );
  err.code = 'ELPOST_DROP_OLD_VIEW_REF';
  err.hits = hits;
  throw err;
}

/**
 * REQ-17 §7 «Удаляется» — exact comment + three drops (view kept).
 * @returns {string}
 */
function buildDropLegacyJournalsSql() {
  return [
    `-- ${DROP_OLD_COMMENT_PHRASE}`,
    '-- v_child_ledger_columns сохраняет имя и этой командой не удаляется.',
    'drop table if exists public.activity_journal_entries;',
    'drop table if exists public.debt_journal_entries;',
    'drop table if exists public.advance_journal_entries;',
  ].join('\n');
}

/**
 * Effective LPOST-05 view body from repo migrations (Soft≠Live ≠ Live pg_views query).
 * @returns {string}
 */
function readRepoEffectiveChildLedgerViewSql() {
  const migrationsDir = path.join(
    JOURNALS_DIR,
    '../../../../supabase/migrations',
  );
  const names = fs.readdirSync(migrationsDir);
  const match =
    names.find((n) => n.includes('lpost05') && n.includes('v_child_ledger_columns')) ||
    names
      .filter((n) => n.includes('v_child_ledger_columns'))
      .sort()
      .pop();
  if (!match) {
    const err = new Error('LPOST-06: lpost05 v_child_ledger_columns migration not found');
    err.code = 'ELPOST_DROP_OLD_VIEW_UNKNOWN';
    throw err;
  }
  return fs.readFileSync(path.join(migrationsDir, match), 'utf8');
}

class MemoryLedgerDropOldStore {
  constructor() {
    /** @type {Set<string>} */
    this.tables = new Set(LEGACY_JOURNAL_TABLE_NAMES);
    this.protectedPresent = new Set([
      ...PROTECTED_TABLE_NAMES,
      'allowance',
      'assessment',
    ]);
  }

  async getChildLedgerViewDefinition() {
    return readRepoEffectiveChildLedgerViewSql();
  }

  /**
   * @param {{ sql: string }} [_opts]
   */
  async dropLegacyJournalTables(_opts = {}) {
    for (const name of LEGACY_JOURNAL_TABLE_NAMES) {
      this.tables.delete(name);
    }
    return {
      dropped: [...LEGACY_JOURNAL_TABLE_NAMES],
      protectedUntouched: [...this.protectedPresent],
    };
  }

  hasLegacyTable(name) {
    return this.tables.has(name);
  }
}

/**
 * @param {import('@supabase/supabase-js').SupabaseClient} client
 */
function createSupabaseLedgerDropOldStore(client) {
  if (!client) {
    throw new Error('LPOST-06: drop-old requires Supabase client Soft≠Live');
  }
  return {
    getChildLedgerViewDefinition: () => Promise.resolve(readRepoEffectiveChildLedgerViewSql()),
    async dropLegacyJournalTables({ sql }) {
      const { error } = await client.rpc('lpost06_drop_legacy_journal_tables');
      if (error) {
        const err = new Error(
          `LPOST-06: drop legacy journals RPC failed (${error.message}); deploy migration lpost06_drop_legacy_journals_rpc Soft≠Live`,
        );
        err.code = 'ELPOST_DROP_OLD_DDL';
        err.cause = error;
        err.sql = sql;
        throw err;
      }
      return { dropped: [...LEGACY_JOURNAL_TABLE_NAMES], rpc: true };
    },
  };
}

/**
 * @param {{ store?: object, viewDefinition?: string|null }} opts
 */
async function runLedgerDropOld(opts = {}) {
  assertActionWriteSeamClearOfLegacyNames();
  assertLegacyJournalStoreWriteGateClear();

  const store = opts.store || new MemoryLedgerDropOldStore();
  const viewDefinition =
    opts.viewDefinition != null
      ? opts.viewDefinition
      : await store.getChildLedgerViewDefinition();
  assertChildLedgerViewClearOfLegacyNames(viewDefinition);

  const sql = buildDropLegacyJournalsSql();
  const dropResult = await store.dropLegacyJournalTables({ sql });

  return {
    ok: true,
    sql,
    ...dropResult,
  };
}

module.exports = {
  LEGACY_JOURNAL_TABLE_NAMES,
  DROP_OLD_COMMENT_PHRASE,
  legacyJournalNamesInSource,
  collectActionWriteSeamLegacyHits,
  collectLegacyJournalStoreWriteHits,
  assertActionWriteSeamClearOfLegacyNames,
  assertLegacyJournalStoreWriteGateClear,
  assertChildLedgerViewClearOfLegacyNames,
  buildDropLegacyJournalsSql,
  readRepoEffectiveChildLedgerViewSql,
  MemoryLedgerDropOldStore,
  createSupabaseLedgerDropOldStore,
  runLedgerDropOld,
};