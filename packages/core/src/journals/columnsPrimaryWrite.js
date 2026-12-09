'use strict';

const { hasUsefulNormalizedColumns } = require('./dualReadPreferColumns');

/**
 * Soft≠Live JNORM-15 — bound append: columns via buildNormalizedColumns · payload null.
 * @param {{
 *   kind: 'activity'|'debt'|'advance',
 *   mode: unknown,
 *   id?: string,
 *   payload?: object|null,
 *   user_id?: unknown,
 *   family_id?: unknown,
 *   bind?: { user_id?: unknown, family_id?: unknown },
 *   columns?: object,
 *   legacyUnbound?: boolean,
 * }} input
 * @returns {object} journalStore append input
 */
function prepareColumnsPrimaryJournalAppend(input) {
  const kind = input.kind;
  const userIdRaw =
    input.user_id ?? input.bind?.user_id ?? input.columns?.user_id ?? null;
  const userId =
    userIdRaw != null && String(userIdRaw).trim() ? String(userIdRaw).trim() : null;
  const familyIdRaw =
    input.family_id ?? input.bind?.family_id ?? input.columns?.family_id ?? null;
  const familyId =
    familyIdRaw != null && String(familyIdRaw).trim()
      ? String(familyIdRaw).trim()
      : null;
  const hasPayload =
    input.payload != null && typeof input.payload === 'object';
  const extra =
    input.columns && typeof input.columns === 'object' ? { ...input.columns } : {};

  const base = {
    ...(input.id != null ? { id: input.id } : {}),
    mode: input.mode,
    ...(input.legacyUnbound === true ? { legacyUnbound: true } : {}),
    ...(input.bind ? { bind: input.bind } : {}),
  };

  if (!userId || !hasPayload) {
    return {
      ...base,
      ...(hasPayload ? { payload: input.payload } : {}),
      ...(userId ? { user_id: userId, family_id: familyId } : {}),
      ...(Object.keys(extra).length ? { columns: extra } : {}),
    };
  }

  const { buildNormalizedColumns } = require('./remigrateNormalizedRunner');
  const normalized = buildNormalizedColumns({
    kind,
    payload: input.payload,
    mode: input.mode,
    bind: { user_id: userId, family_id: familyId || undefined },
  });
  const merged = {
    ...normalized,
    ...extra,
    user_id: userId,
    family_id: familyId,
  };

  if (hasUsefulNormalizedColumns(merged)) {
    return {
      ...base,
      user_id: userId,
      family_id: familyId,
      payload: null,
      columns: merged,
    };
  }

  return {
    ...base,
    payload: input.payload,
    user_id: userId,
    family_id: familyId,
    ...(Object.keys(extra).length ? { columns: extra } : {}),
  };
}

module.exports = {
  prepareColumnsPrimaryJournalAppend,
};