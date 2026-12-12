'use strict';

/**
 * SOA-01 — shared services DI + mapping store Soft≠Live · no live PG.
 */

const { expect } = require('chai');
const {
  composeSharedSoaServicesFromEnv,
  readSupabaseConfigFromEnv,
  SoaMappingStore,
  FAIL_CLOSED_MSG,
} = require('../../packages/core/src/soa');
const { withSupabaseKeyAlias } = require('../../packages/core/src/journals/composeJournalStore');

describe('SOA-01 shared SOA DI + mapping Soft≠Live', () => {
  it('exports shared soa module from @capybara/core', () => {
    const core = require('../../packages/core/src/index.js');
    expect(core.soa).to.be.an('object');
    expect(core.soa.composeSharedSoaServicesFromEnv).to.be.a('function');
  });

  it('SoaMappingStore register and resolve contract → service entry', () => {
    const store = new SoaMappingStore();
    store.register('statement.report', { serviceId: 'statementService' });
    const hit = store.resolve('statement.report');
    expect(hit).to.deep.include({ serviceId: 'statementService' });
    expect(store.resolve('missing')).to.equal(null);
  });

  it('withSupabaseKeyAlias maps SERVICE_ROLE_KEY when SECRET empty', () => {
    const bag = withSupabaseKeyAlias({
      SUPABASE_URL: 'https://example.supabase.co',
      SUPABASE_SERVICE_ROLE_KEY: 'role-key',
    });
    expect(bag.SUPABASE_SECRET_KEY).to.equal('role-key');
    const cfg = readSupabaseConfigFromEnv(bag);
    expect(cfg).to.deep.equal({
      supabaseUrl: 'https://example.supabase.co',
      supabaseKey: 'role-key',
    });
  });

  it('assertSoaCompose fail-closed without Supabase env (no NDJSON SoT)', () => {
    const svc = composeSharedSoaServicesFromEnv(
      { CAPY_MODE: 'mock' },
      { createClient: () => ({}) },
    );
    expect(svc.supabaseConfig).to.equal(null);
    expect(() => svc.assertSoaCompose()).to.throw(FAIL_CLOSED_MSG);
    try {
      svc.assertSoaCompose();
    } catch (err) {
      expect(err.code).to.equal('ESOA_COMPOSE_REQUIRED');
    }
  });

  it('compose with valid env exposes supabase config and mapping store', () => {
    const env = {
      CAPY_MODE: 'mock',
      SUPABASE_URL: 'https://example.supabase.co',
      SUPABASE_SECRET_KEY: 'secret',
    };
    const createClient = () => ({ from: () => ({}) });
    const svc = composeSharedSoaServicesFromEnv(env, { createClient });
    expect(svc.mappingStore).to.be.instanceOf(SoaMappingStore);
    expect(svc.readSupabaseConfigFromEnv()).to.deep.equal({
      supabaseUrl: 'https://example.supabase.co',
      supabaseKey: 'secret',
    });
    expect(() => svc.assertSoaCompose()).to.not.throw();
    svc.mappingStore.register('statement.report', {
      serviceId: 'statementService',
    });
    expect(svc.mappingStore.resolve('statement.report').serviceId).to.equal(
      'statementService',
    );
  });

  it('requireDurableSoa without env yields fail-closed journal kind', () => {
    const svc = composeSharedSoaServicesFromEnv(
      { CAPY_MODE: 'mock' },
      { requireDurableSoa: true, createClient: () => ({}) },
    );
    expect(svc.journalStoreKind).to.equal('fail-closed-journal');
    expect(() => svc.assertSoaCompose()).to.throw(FAIL_CLOSED_MSG);
  });
});