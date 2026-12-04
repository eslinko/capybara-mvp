# Story acceptance gate — STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario

- **Story:** Co-parent Miguel env + scenario (G6)
- **Package:** `pkg-000089-20261125-capy-inv-06-coparent-miguel-env-scenario.yaml`
- **Result:** PASS
- **Date:** 2026-11-25T15:39:12Z

`MIGUEL_ADDRESS` Present in `.env.example` (address only — no `MIGUEL_PRIVATE_KEY`). Scenario Step 4 order lock after kids · invite `role=parent` on INV-04/05 path · soft checklist [`CO-PARENT-MIGUEL-ENV-SCENARIO.md`](../../../../../manuals/CO-PARENT-MIGUEL-ENV-SCENARIO.md). Equal parent via Invite.role=parent (unit INV-04/05); **no** second bootstrap. `npm test` **527** · INV-06 harness **3/3**. Live MetaMask / Railway Pass / family onboarding Done **not** claimed (Live Residual labeled). OPEN=0.

## AC checklist (verbatim)

| AC | Status | Evidence |
|----|--------|----------|
| AC-G6-01: Operator can invite Miguel as `role=parent` after kids (scenario Step 4) | PASS | FAMILY-ONBOARDING Step 4 Present G6 · inv06 test order lock |
| AC-G6-02: Env/example documents Miguel address key for ops (no private keys) | PASS | `.env.example` `MIGUEL_ADDRESS=` · no `MIGUEL_PRIVATE_KEY` |
| AC-G6-03: After accept, Miguel has parent family capabilities per catalog (equal parent — REQ-03) | PASS | unit path Invite.role=parent · soft checklist §3 · live Residual |
| AC-G6-04: Does not invent a second bootstrap for co-parent | PASS | checklist + scenario: invite+verify only · no co-parent bootstrap |

## OPEN

0

## Commands (post-P3)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
