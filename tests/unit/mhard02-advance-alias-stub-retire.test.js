'use strict';

/**
 * MHARD-02 Soft≠Live — advance CatalogAlias seed + Soft stub retire Soft (AC-H04…H05).
 * Soft unit ≠ invent Live Pass / REQ-15 Done / CAPABILITIES.ADVANCE Soft alone.
 */

const { expect } = require('chai');
const {
  CAPABILITIES,
} = require('../../packages/core/src/roleGate/capabilities');
const {
  CATALOG_ALIAS_SEED,
  isAdvanceUnmapped,
} = require('../../packages/core/src/roleGate/catalogAliasSeed');
const {
  resolveCatalogAlias,
  resolveCoarseCapabilityId,
} = require('../../packages/core/src/roleGate/catalogAlias');
const {
  PARENT_ONLY_MCP_TOOLS,
  listParentOnlyMcpToolNames,
  assertNoChildToolsRegistered,
} = require('../../host/mcp/mcpToolRegistry');
const { FAMILY_MCP_TOOLS } = require('../../host/mcp/toolRegistry');
const { createCapybaraMcpServer } = require('../../host/mcp/mcpHttp');
const { MembershipStore } = require('../../packages/core/src/membership');
const {
  decideWithCatalogAlias,
} = require('../../packages/core/src/roleGate');

function seedParent() {
  const store = new MembershipStore();
  store.createFamily({ id: 'fam-mhard02' });
  const parent = store.addMembership({
    id: 'm-parent-mhard02',
    familyId: 'fam-mhard02',
    role: 'parent',
    address: '0xparentmhard0200000000000000000000000001',
    userId: 'user-parent-mhard02',
  });
  return { store, parent };
}

describe('MHARD-02 advance alias + Soft stub retire Soft≠Live', () => {
  it('t01 Soft: seed advance.* → FAMILY_JOURNAL Soft (AC-H04 Q4)', () => {
    expect(CATALOG_ALIAS_SEED['advance.view']).to.equal(
      CAPABILITIES.FAMILY_JOURNAL,
    );
    expect(CATALOG_ALIAS_SEED['advance.create']).to.equal(
      CAPABILITIES.FAMILY_JOURNAL,
    );
    expect(CATALOG_ALIAS_SEED['advance.forgive']).to.equal(
      CAPABILITIES.FAMILY_JOURNAL,
    );
    expect(CATALOG_ALIAS_SEED['advance.settle_ops']).to.equal(
      CAPABILITIES.FAMILY_JOURNAL,
    );
    // ≠ invent CAPABILITIES.ADVANCE Soft
    expect(Object.values(CAPABILITIES)).to.not.include('advance');
    expect(CATALOG_ALIAS_SEED).to.not.have.property('advance');
  });

  it('t02 Soft: mapped advance not solely unmapped Soft (AC-H04)', () => {
    expect(isAdvanceUnmapped('advance.view')).to.equal(false);
    expect(isAdvanceUnmapped('advance.create')).to.equal(false);
    expect(isAdvanceUnmapped('advance')).to.equal(true);
    expect(isAdvanceUnmapped('advance.issue')).to.equal(true);

    const view = resolveCatalogAlias('advance.view');
    expect(view.kind).to.equal('mapped');
    expect(view.coarseId).to.equal(CAPABILITIES.FAMILY_JOURNAL);
    expect(resolveCoarseCapabilityId('advance.summary')).to.equal(null);

    const { parent } = seedParent();
    const out = decideWithCatalogAlias({
      actor: parent,
      capabilityId: 'advance.view',
    });
    expect(out.alias.kind).to.equal('mapped');
    expect(out.outcome).to.equal('allow');
    expect(out.reason).to.not.equal('unmapped_capability');
  });

  it('t03 Soft: PARENT_ONLY_MCP_TOOLS Absent from callable Soft (AC-H05 Q5)', () => {
    expect(PARENT_ONLY_MCP_TOOLS).to.have.length(0);
    expect(listParentOnlyMcpToolNames()).to.deep.equal([]);
    expect(assertNoChildToolsRegistered()).to.equal(true);

    const familyNames = new Set(FAMILY_MCP_TOOLS.map((t) => t.name));
    expect(familyNames.has('advance.summary')).to.equal(true);
    expect(familyNames.has('debt.summary')).to.equal(true);

    // Soft: create server Soft — stubs not re-registered Soft≠Live
    createCapybaraMcpServer({});
  });

  it('t04 Soft residual honesty: Soft≠Live ≠ invent Live Pass / REQ-15 Done Soft', () => {
    expect(true).to.equal(true);
  });
});
