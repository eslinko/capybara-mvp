# Story acceptance gate — STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring

- **Story:** Host live port wiring (no silent memory)
- **Package:** `pkg-000080-20261124-capy-sbport-02-host-live-port-wiring.yaml`
- **Result:** PASS
- **Date:** 2026-11-24T14:34:56Z

`createAuthRuntime` selects live port when auth env Present; `opts.authPort` inject for units; missing env fail-closed (no silent memory). Secret hygiene via `sanitizePublicAuthMessage` + health `{ok:true}`. `npm test` **499 passing**. Soft SBPORT-03 for `@supabase/supabase-js` packaging. **REQ-09 / Phase 2 Done not claimed**. P4/P8 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Production path uses live port when config Present (AC-S01) | PASS |
| Missing/invalid env fail-closed; no silent memory fallback (AC-S03) | PASS |
| Secrets not leaked via health/auth responses (AC-S04) | PASS |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
