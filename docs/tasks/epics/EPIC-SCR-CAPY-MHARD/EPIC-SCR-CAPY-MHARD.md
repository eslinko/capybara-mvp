# EPIC-SCR-CAPY-MHARD — MCP Live hardening (Phase 4 wire)

> **Профиль:** mcp-live-hardening · **Префикс story:** `STORY-SCR-CAPY-MHARD-01..09`
> **Backlog source:** [EPIC-SCR-CAPY-MHARD.md](../../backlog-stories/capybara-mcp-live-hardening/EPIC-SCR-CAPY-MHARD.md)
> **Parent REQ:** [`../../../requirements/15-mcp-live-hardening.md`](../../../requirements/15-mcp-live-hardening.md)
> **Architecture:** [`../../../architecture/15-mcp-live-hardening/00-overview.md`](../../../architecture/15-mcp-live-hardening/00-overview.md)
> **Interview:** [`../../../analysis/zeya888.target-tech-arch-interview-15-mcp-live-hardening-2026-11-28.md`](../../../analysis/zeya888.target-tech-arch-interview-15-mcp-live-hardening-2026-11-28.md)
> **Active pkg (MHARD-09 tip · gate PASS):** `pkg-000198-20261218-capy-mhard-09-daily-orphan-journal-residual` · Product Done P6 gap · **pkg-000199** gap `activation: none` Soft≠Live · ≠ lifecycle DONE
> **Closed MHARD-01:** `2026-11-28T10:24:33Z` · Soft≠Live · P4 PASS
> **Closed MHARD-02:** `2026-11-28T10:35:38Z` · Soft≠Live · P4 PASS
> **Closed MHARD-03:** `2026-11-29T10:22:38Z` · Soft≠Live · await OP P4

## Зачем

Close Live MCP wire gaps Soft≠Live: Phase A/B confirm visible + read-only carve-out; advance CatalogAlias; stub retire; `EMCP_CONFIG_MONEY`; Live Pass evidence Soft≠Live. Soft≠Live: Soft unit ≠ invent REQ-15 Accept / Phase 4 Done / Live Pass alone.

## Stories

| # | Story | Depends | Pipeline | Status |
|---|-------|---------|----------|--------|
| 01 | [MHARD-01 — Confirm Phase A/B wire + read-only carve-out](stories/STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout/STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md) | MCP-04/05 | pkg-000118 Done | 🟢 Done (P3 2026-11-28T10:24:33Z · Soft≠Live · P4 PASS) |
| 02 | [MHARD-02 — Advance CatalogAlias + stub retire](stories/STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire/STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md) | MCP-02/04 | pkg-000119 Done | 🟢 Done (P3 2026-11-28T10:35:38Z · Soft≠Live · P4 PASS) |
| 03 | [MHARD-03 — Money config preflight `EMCP_CONFIG_MONEY`](stories/STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money/STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md) | MCP-01 | pkg-000120 Done | 🟢 Done (P3 2026-11-29T10:22:38Z · Soft≠Live · await OP P4) |
| 04 | [MHARD-04 — Live MCP hardening Pass evidence Soft≠Live](stories/STORY-SCR-CAPY-MHARD-04-live-pass-evidence-soft-ne-live/STORY-SCR-CAPY-MHARD-04-live-pass-evidence-soft-ne-live.md) | soft MHARD-01…03 · soft JCUT-05 | pkg-000121 Residual | 🟡 Residual (P3 2026-11-29T13:34:42Z !=Live) |
| 05 | [MHARD-05 — Live debt/advance limits residual honesty](stories/STORY-SCR-CAPY-MHARD-05-live-debt-advance-limits-residual-honesty/STORY-SCR-CAPY-MHARD-05-live-debt-advance-limits-residual-honesty.md) | soft MHARD-04 · MCP-08 · MHARD-03 · MCP-10 · JNORM-11 | pkg-000140 | 🟢 Done · P3 `2026-12-08T17:34:42Z` · gate PASS · ≠ invent Live limits Pass |
| 06 | [MHARD-06 — Image bake: limits + family-catalog](stories/STORY-SCR-CAPY-MHARD-06-image-bake-limits-and-catalog/STORY-SCR-CAPY-MHARD-06-image-bake-limits-and-catalog.md) | soft MHARD-05 | pkg-000192 | 🟢 Product Done · P8 `f371275` `9365bb8` `0d8edad` · ≠ lifecycle DONE |
| 07 | [MHARD-07 — debt.summary limits read fail-soft](stories/STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft/STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft.md) | soft MHARD-06 | pkg-000194 none | 🟢 Product Done · P8 `36048d3`… · ≠ lifecycle DONE |
| 08 | [MHARD-08 — Mock e2e revalidate after bake](stories/STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake/STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake.md) | soft MHARD-06/07 | pkg-000196 none | 🟢 Product Done · P8 `b52c6a2` `4e2e3eb` · ≠ lifecycle DONE |
| 09 | [MHARD-09 — Daily orphan journal residual](stories/STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual/STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual.md) | soft e2e · LPOST | pkg-000198 none | 🟢 Product Done · P8 `106dc19` `27ac681` · ≠ lifecycle DONE |
| 14 | [MHARD-14 — payout.daily Phase B persist](stories/STORY-SCR-CAPY-MHARD-14-payout-daily-phase-b-persist/STORY-SCR-CAPY-MHARD-14-payout-daily-phase-b-persist.md) | hard LPOST-14 · soft MHARD-12 E24 | pkg-000210 none | 🟢 Product Done Soft≠Live · ≠ lifecycle DONE |
| 15 | [MHARD-15 — local mock debt repay journal revalidate](stories/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md) | hard LPOST-15 · soft MHARD-12 rerun | **pkg-000215** | 🟢 Product Done Soft≠Live · P3 gate PASS local · ≠ DONE |

## Epic Goal

- [x] Confirm Phase A/B wire + read-only carve-out (MHARD-01) Done Soft≠Live
- [x] Advance CatalogAlias + stub retire (MHARD-02) Done Soft≠Live
- [x] Money config preflight `EMCP_CONFIG_MONEY` (MHARD-03) Done Soft≠Live
- [x] Live MCP hardening Pass evidence Soft≠Live (MHARD-04) Residual !=Live (Live Pass Absent)

## Operator locks

Arch-15 Q1–Q10 · U1–U3 · Soft≠Live · ≠ invent REQ-15 Accept / Phase 4 Done from alone · Confirm store Present MCP-05 (no durable invent) · Live Pass → MHARD-04.

## Out of epic

Invent Live Pass from alone · invent REQ-15 Accept · park under EPIC-SCR-CAPY-MCP/JCUT · durable confirm store invent.

## Порядок

`(01 ∥ 02 ∥ 03) → 04`.
