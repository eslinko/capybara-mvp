# Story acceptance gate — STORY-SCR-CAPY-SBPORT-03-supabase-js-packaging

- **Story:** Package @supabase/supabase-js for host image
- **Package:** `pkg-000081-20261124-capy-sbport-03-supabase-js-packaging.yaml`
- **Result:** PASS
- **Date:** 2026-11-24T14:42:02Z

`@supabase/supabase-js` Present in `@capybara/core` + lockfile; Dockerfile workspace install pulls dep; secrets env-only (no bake). `npm test` **504 passing**. Soft prior SBPORT-01/02 Present. **REQ-09 / Phase 2 Done not claimed**. P4/P8 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Production image can `require` live port dependency (supports AC-S01) | PASS |
| Secrets not committed / not baked (AC-S04 class) | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
