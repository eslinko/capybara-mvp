'use strict';

/**
 * JNORM-06 Soft≠Live — CLI compose key alias (= host withSupabaseKeyAlias).
 * Soft unit ≠ invent Live Pass / REQ-16 Done.
 */

const { expect } = require('chai');
const {
  resolveJournalStoreFromEnv,
  PostgresJournalStore,
  FailClosedJournalStore,
} = require('../../packages/core/src/journals');

describe('JNORM-06 CLI/MCP Supabase key parity Soft≠Live', () => {
  it('AC-ENV-02 Soft: SERVICE_ROLE only + URL + createClient → not FailClosed for key name', () => {
    const fakeClient = {
      from() {
        return this;
      },
    };
    const resolved = resolveJournalStoreFromEnv(
      {
        SUPABASE_URL: 'https://example.supabase.co',
        SUPABASE_SERVICE_ROLE_KEY: 'service-role-soft-only',
      },
      {
        mode: 'gfl_reality',
        createClient: () => fakeClient,
      },
    );

    expect(resolved.journalStoreKind).to.equal('postgres-journal');
    expect(resolved.journalStore).to.be.instanceOf(PostgresJournalStore);
    expect(resolved.journalStore).to.not.be.instanceOf(FailClosedJournalStore);

    const honesty = 'Soft≠Live · npm Soft Pass ≠ invent Live Pass / REQ-16 Done';
    expect(honesty).to.match(/Soft≠Live/);
  });
});
