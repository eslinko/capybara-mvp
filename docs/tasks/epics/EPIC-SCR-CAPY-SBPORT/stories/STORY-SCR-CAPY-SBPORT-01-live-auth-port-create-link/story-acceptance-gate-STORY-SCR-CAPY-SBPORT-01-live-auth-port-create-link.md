# Story acceptance gate — STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link

- **Story:** Live SupabaseAuthPort create/link
- **Package:** `pkg-000079-20261124-capy-sbport-01-live-auth-port-create-link.yaml`
- **Result:** PASS
- **Date:** 2026-11-24T14:26:41Z

Live factory Present: `createLiveSupabaseAuthPort` (`residual: false`) with Admin/createClient inject; synthetic email + metadata.address; duplicate→link; memory double stays; legacy residual labeled. `npm test` **491 passing**. Live Supabase project not required this story. **REQ-09 / Phase 2 Done not claimed**. P4/P8 not started.

## AC checklist (verbatim)

| AC | Status |
|----|--------|
| Live port create/link per arch-01 (AC-S02 contract) | PASS (factory + unit Admin mock) |
| Residual throw not the production live factory design | PASS (`createLiveSupabaseAuthPort` · residual factory kept labeled) |
| Unit coverage with injected/mocked Admin client or documented double — live project not required in this story alone | PASS (auth-live-supabase-auth-port.test.js · npm 491) |

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
