'use strict';

/**
 * Shared Supabase service-key alias Soft≠Live (host Auth + CLI compose).
 * Effective key = SUPABASE_SECRET_KEY if set/non-empty trim, else SUPABASE_SERVICE_ROLE_KEY.
 * Soft≠Live · ≠ invent Live Pass / REQ-16 Done.
 *
 * @param {NodeJS.ProcessEnv | Record<string, string | undefined>} env
 * @returns {Record<string, string | undefined>}
 */
function withSupabaseKeyAlias(env) {
  const bag = { ...(env || {}) };
  const secret =
    typeof bag.SUPABASE_SECRET_KEY === 'string'
      ? bag.SUPABASE_SECRET_KEY.trim()
      : '';
  const alias =
    typeof bag.SUPABASE_SERVICE_ROLE_KEY === 'string'
      ? bag.SUPABASE_SERVICE_ROLE_KEY.trim()
      : '';
  if (!secret && alias) {
    bag.SUPABASE_SECRET_KEY = alias;
  }
  return bag;
}

module.exports = {
  withSupabaseKeyAlias,
};
