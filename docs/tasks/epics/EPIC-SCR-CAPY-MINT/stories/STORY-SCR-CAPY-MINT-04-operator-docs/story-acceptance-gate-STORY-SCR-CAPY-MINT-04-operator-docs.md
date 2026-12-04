# Story acceptance gate — STORY-SCR-CAPY-MINT-04-operator-docs

- **Story:** Operator docs (mint UI map)
- **Package:** `pkg-000015-20261012-capy-mint-04-docs.yaml`
- **Result:** PASS
- **Date:** 2026-10-12T10:34:28Z
- **Canonical path:** `capybara/scripts/README-mint.md` + one link from `capybara/docs/manuals/USER-MANUAL.md`

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| Операторская инструкция mint UI доступна по одному каноническому пути (USER-MANUAL § или README-mint + ссылка) | PASS | full text in `capybara/scripts/README-mint.md`; USER-MANUAL has one link |
| Упомянуты config-константы (адрес + Polygon RPC) | PASS | `CAPY_TOKEN_ADDRESS`, `POLYGON_RPC_URL` in README-mint.md |
| Явно разведены deploy / family-token / mint UI | PASS | table in README-mint.md |
| Ссылка на gap-capy-mint-frontend-vs-target-2026-10-12.md | PASS | relative link from README-mint.md |

## Commands (live verification 2026-10-12T10:34:28Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
cd capybara && npm test
# → 147 passing
```

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
