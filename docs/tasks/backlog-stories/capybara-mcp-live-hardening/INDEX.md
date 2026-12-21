# Package INDEX — capybara-mcp-live-hardening

**Epic:** [EPIC-SCR-CAPY-MHARD.md](EPIC-SCR-CAPY-MHARD.md)
**Parent REQ:** [`../../../requirements/15-mcp-live-hardening.md`](../../../requirements/15-mcp-live-hardening.md)
**Architecture:** [`../../../architecture/15-mcp-live-hardening/00-overview.md`](../../../architecture/15-mcp-live-hardening/00-overview.md)
**Interview:** [`../../../analysis/zeya888.target-tech-arch-interview-15-mcp-live-hardening-2026-11-28.md`](../../../analysis/zeya888.target-tech-arch-interview-15-mcp-live-hardening-2026-11-28.md)
**Materialized:** `2026-11-28T09:23:25Z`
**Deepened:** `2026-11-28T09:30:26Z` — Technical solution + subtasks on MHARD-01…04 · Soft≠Live · ≠ invent Live Pass / REQ-15 Accept · wire/code/evidence Absent  
**Bake wave Soft≠Live:** `2026-12-18T13:42:55Z` — MHARD-06…09 Technical subtasks Present Soft≠Live · wire Absent Soft
**Runtime close wave Soft≠Live:** `2026-12-19T12:17:06Z` — MHARD-10…13 Nested T Present in STORY · pkg Absent · name≠create epic trees · tip no flip

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| MHARD-01 | Confirm Phase A/B wire + read-only carve-out | 🟢 Done (P3 2026-11-28T10:24:33Z) · pkg-000118 Soft≠Live · await OP P4 | MCP-04/05 Present |
| MHARD-02 | Advance CatalogAlias + stub retire | 🟢 Done (P3 2026-11-28T10:35:38Z) · pkg-000119 Soft≠Live · await OP P4 | MCP-02/04 Present |
| MHARD-03 | Money config preflight `EMCP_CONFIG_MONEY` | 🟢 Done (P3 2026-11-29T10:22:38Z) · pkg-000120 Soft≠Live · await OP P4 | MCP-01 Present |
| MHARD-04 | Live MCP hardening Pass evidence Soft≠Live | 🟡 Residual Soft≠Live · process-ready Soft≠Live · await OP Live Pass Soft≠Live · queue #7 Soft≠Live · current MCP Live residual owner Soft≠Live | soft MHARD-01…03 · soft JCUT-05 Soft≠Live · soft MCP-07 Soft≠Live |
| MHARD-05 | Live debt/advance limits residual honesty | 🟢 Done Soft≠Live · P3 `2026-12-08T17:34:42Z` → [pipeline](../../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-05-live-debt-advance-limits-residual-honesty/) · pkg-000140 · gate PASS · residual → MHARD-06 bake wave Soft≠Live | soft MHARD-04 Residual · soft MCP-08 · soft MCP-10 · soft JNORM-11 · G-OPS-01 Close (docs) |
| MHARD-06 | Image bake: limits + family-catalog | 🟢 Product Done Soft≠Live · [STORY](STORY-SCR-CAPY-MHARD-06-image-bake-limits-and-catalog.md) · P7 PASS · P8 `f371275` `9365bb8` `0d8edad` · ≠ lifecycle DONE | soft MHARD-05 Done Soft≠Live |
| MHARD-07 | debt.summary limits read fail-soft | 🟢 Product Done Soft≠Live · [STORY](STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft.md) · P4 PASS · P6 closed · ≠ lifecycle DONE | soft MHARD-05 · soft parallel MHARD-06 Soft≠Live |
| MHARD-08 | Mock e2e revalidate after bake | 🟢 Product Done Soft≠Live · [STORY](STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake.md) · checklist Present · P6 F-DOC CLOSED | soft MHARD-06 · soft MHARD-07 Soft≠Live |
| MHARD-09 | Daily orphan journal residual Soft≠Live | 🟢 Product Done · [STORY](STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual.md) · P7 PASS · P8 `106dc19` `27ac681` · ≠ lifecycle DONE | soft e2e · ≠ lifecycle DONE |
| MHARD-10 | Image bake runtime proof | 🟢 Product Done Soft≠Live · P6 gap CLOSED · **pkg-000200** · [pipeline](../../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof/) · [STORY](STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof.md) | soft MHARD-06 Product Done Soft≠Live |
| MHARD-11 | Host FS limits/catalog regression | 🟢 Product Done Soft≠Live · gate PASS · [STORY](STORY-SCR-CAPY-MHARD-11-host-fs-limits-catalog-regression.md) | soft MHARD-07 · soft MHARD-10 Soft≠Live |
| MHARD-12 | Local mock MCP e2e execute | 🔵 Execute BLOCKED Soft≠Live · historical E24 residual @ `2026-12-19T13:39:15Z` · later MHARD-15 matrix E24 pass @ `2026-12-21T11:14:31Z` · Status not flipped · P6 t07 closed · [pipeline](../../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-12-local-mock-mcp-e2e-execute/) · gate BLOCKED · [STORY](STORY-SCR-CAPY-MHARD-12-local-mock-mcp-e2e-execute.md) | soft MHARD-10 · soft MHARD-11 · E24 → MHARD-13 |
| MHARD-13 | Daily orphan root-cause disposition | 🔵 BLOCKED overall · P6 gap closed `2026-12-19T13:57:35Z` · pkg-000205 · pkg-000207 none · [reentry audit](../../analysis/audit-STORY-SCR-CAPY-MHARD-13-daily-orphan-root-cause-disposition-reentry-2026-12-19.md) · [STORY](STORY-SCR-CAPY-MHARD-13-daily-orphan-root-cause-disposition.md) | soft MHARD-09 · F-HYG-01 operator hygiene |
| MHARD-14 | payout.daily Phase B persist | 🟢 Product Done Soft≠Live · P7 r2 PASS · P8 `becc304` `ac01f69` `f5539c9` · **pkg-000210** superseded (`activation: none`) · gate PASS execute · **≠** lifecycle DONE | hard LPOST-14 · [STORY](STORY-SCR-CAPY-MHARD-14-payout-daily-phase-b-persist.md) · [pipeline](../../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-14-payout-daily-phase-b-persist/) |
| MHARD-15 | Local mock debt repay journal revalidate | 🟢 Product Done Soft≠Live · P7 r2 PASS · P6 matrix `2026-12-21T11:14:31Z` · P8 `e5831da` `a2c3e59` `e9d622b` · **pkg-000215** tip | LPOST-15 Done · [STORY](STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md) · [pipeline](../../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate/) · **≠** DONE |
| MHARD-16 | Local mock matrix args + E41 coverage | 🟢 Product Done Soft≠Live · P3 gate PASS `2026-12-21T13:49:30Z` · **pkg-000223** · [STORY](STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md) · evidence Present · ≠ lifecycle DONE | hard SOA-22 · hard DEBT-10 · soft MHARD-15 |

**Порядок:** `(01 ∥ 02 ∥ 03) → 04` · residual docs: `05` Soft≠Live · bake wave: `06 → 07 → 08` Soft≠Live · parallel residual: `09` Soft≠Live · runtime close: `10 → 11 → 12` Soft≠Live · parallel diagnose: `13` Soft≠Live · persist follow-on: `LPOST-14 → MHARD-14` Soft≠Live · repay-settled follow-on: `LPOST-15 → MHARD-15` Soft≠Live · matrix follow-on: `SOA-22 ∥ DEBT-10 → MHARD-16` Soft≠Live · tip no flip Soft≠Live.

**Gap current-code materialize Soft≠Live `2026-12-21T12:53:00Z`:** MHARD-16 closed P3 Soft≠Live · source [`../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md`](../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md) · MHARD-12/13 Status stay BLOCKED · historical evidence not rewritten · tip no flip · §Now stays REQ-08.

**Deepened Soft≠Live `2026-12-21T12:55:25Z`:** MHARD-16 Technical solution + expanded T Present · P3 execute `2026-12-21T13:49:30Z` · evidence Present · pipeline **pkg-000223**.

**Journal**
- F-METER current-code matrix honest Soft≠Live
- F-PROBE standalone `debt.summary` FAIL `unknown` · корень Unknown
- E39/E54/E41 owner MHARD-16 · product wire E35/E36/E37/E40 → DEBT-10 / SOA-22
- E70/E71 → MCP-12/13 proposal await approve · STORY not materialized

**Residual:** MHARD-12/13 BLOCKED · Live Pass Absent · MHARD-16 P6 gap OPEN **0** · matrix contour E35/E37/E40/E70 outside MHARD-16 AC (evidence)

**Bake wave Soft≠Live `2026-12-18T13:42:55Z`:** Deepened Technical subtasks Present Soft on MHARD-06…09 Soft≠Live · wire/code Absent Soft · name≠create epic trees Soft · ≠ invent Live Pass / REQ-15 Accept Soft≠Live.

**QA wave audit `2026-12-19T10:58:30Z`:** [`../../../analysis/qa-audit-wave-MHARD-06-09-local-mcp-e2e-2026-12-19.md`](../../../analysis/qa-audit-wave-MHARD-06-09-local-mcp-e2e-2026-12-19.md) · INCOMPLETE Soft≠Live · unit replay PASS · local e2e Absent · Railway SHA `3b31d63` без bake · ≠ Live Pass

**Runtime close wave Soft≠Live `2026-12-19T12:17:06Z`:** MHARD-10…13 backlog STORY Present · Nested tech [`04-runtime-image-host-e2e-orphan-disposition.md`](../../../architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md) · pkg Absent · tip no flip · §Now stays REQ-08 ACL · ≠ invent Live Pass / REQ-15 Accept Soft≠Live.

**Persist follow-on Soft≠Live `2026-12-19T14:59:03Z`:** LPOST-14 then MHARD-14 Product Done Soft≠Live · Nested tech [`05-daily-payout-persist-lpost-plan.md`](../../../architecture/15-mcp-live-hardening/05-daily-payout-persist-lpost-plan.md) · MHARD-12/13 Status stay BLOCKED · **pkg-000210** superseded · honesty `2026-12-21T11:43:17Z` · tip no flip · §Now stays REQ-08 ACL · ≠ invent Live Pass / REQ-15 Accept Soft≠Live.

**Repay-settled follow-on Soft≠Live `2026-12-21T10:38:51Z`:** LPOST-15 then MHARD-15 Product Done Soft≠Live · Nested tech [`../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md`](../../../architecture/17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md) · MHARD-12/13 Status stay BLOCKED · **pkg-000215** tip · P8 `e5831da` `a2c3e59` `e9d622b` · honesty `2026-12-21T11:43:17Z` · tip no flip · §Now stays REQ-08 ACL · ≠ invent Live Pass / REQ-15 Accept Soft≠Live.

**Operator lock:** §Now stays REQ-08 ACL until OP shifts · Soft≠Live · ≠ invent Live Pass / REQ-15 Accept from alone · AC-H07 consume JCUT · invent-risk fast-path (confirm Present MCP-05 + arch locks).  
**Residual SSOT Soft≠Live:** [`../../residual-live-pass-queue.md`](../../residual-live-pass-queue.md) Soft≠Live
