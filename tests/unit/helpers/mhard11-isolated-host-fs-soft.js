'use strict';

/**
 * MHARD-11 Soft≠Live — isolated host FS root mirroring default loader relative paths.
 */

const fs = require('fs/promises');
const os = require('os');
const path = require('path');

const DEFAULT_LIMITS_REL = path.join('config', 'debt-limits.json');
const DEFAULT_CATALOG_REL = path.join('config', 'family-catalog', 'systems.json');

/**
 * @returns {Promise<{
 *   root: string,
 *   workingLimitsPath: string,
 *   defaultCatalogPath: string,
 *   cleanup: () => Promise<void>,
 * }>}
 */
async function createIsolatedHostFsRoot() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'capy-mhard11-host-'));
  await fs.mkdir(path.join(root, 'config', 'family-catalog'), { recursive: true });
  const workingLimitsPath = path.join(root, DEFAULT_LIMITS_REL);
  const defaultCatalogPath = path.join(root, DEFAULT_CATALOG_REL);
  return {
    root,
    workingLimitsPath,
    defaultCatalogPath,
    cleanup: async () => {
      await fs.rm(root, { recursive: true, force: true });
    },
  };
}

module.exports = {
  DEFAULT_LIMITS_REL,
  DEFAULT_CATALOG_REL,
  createIsolatedHostFsRoot,
};