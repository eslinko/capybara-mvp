# Backlog stories index (capybara)

**Progress SSOT:** [ROADMAP.md](ROADMAP.md) — **Target State** phases 0–5 (roles → Railway → identity → Supabase journals → MCP/Skill → pilot).
**Dashboard:** [`../capybara-backlog-dashboard.md`](../capybara-backlog-dashboard.md)
**Legacy 68-story runner:** [ROADMAP-archive-2026-10-legacy-68-stories.md](ROADMAP-archive-2026-10-legacy-68-stories.md) (archived; do not use for new waves).
**Note:** backlog packages **CORE / SRV / UI / DATA** (historical phases B–D: Express product API, Mongo, CAPYUI) are **superseded** by Target State — not the execution queue.

Реестр canonical backlog stories для **P1.3** (`input_mode=backlog_story`) и historical Done.

**Naming:** `STORY-SCR-CAPY*` / `STORY-SCR-CAPYUI*` / `STORY-SCR-CAPY-MIG-*` / `STORY-SCR-CAPY-SRV-*` / `STORY-SCR-CAPY-MDB-*` / `STORY-SCR-CAPY-DOC-*` / `STORY-SCR-CAPY-ACT-*` / `STORY-SCR-CAPY-MINT-*` / `STORY-SCR-CAPY-TKN-*` / `STORY-SCR-CAPY-EVM-*` / `STORY-SCR-CAPY-REC-*` / `STORY-SCR-CAPY-DEBT-*` / `STORY-SCR-CAPY-ADV-*` / `STORY-SCR-CAPY-ROLE-*` / `STORY-SCR-CAPY-AUTH-*` / `STORY-SCR-CAPY-INV-*` / `STORY-SCR-CAPY-CAT-*` / `STORY-SCR-CAPY-HOST-*` / `STORY-SCR-CAPY-EDGE-*` / `STORY-SCR-CAPY-WPROOF-*` / `STORY-SCR-CAPY-SBPORT-*` / `STORY-SCR-CAPY-PGDUR-*` / `STORY-SCR-CAPY-JCUT-*` / `STORY-SCR-CAPY-JNORM-*` / `STORY-SCR-CAPY-LPOST-*` / `STORY-SCR-CAPY-MCP-*` / `STORY-SCR-CAPY-MHARD-*` / `STORY-SCR-CAPY-SOA-*`

---

## EPIC-SCR-CAPYBARA — CLI/Web3 (closed)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| CAPY-00 | Infra: router, capybara.env, $CAPY loader | 🟢 Done | [capybara/](capybara/) |
| CAPY-01 | Action 1: sweep child→parent | 🟢 Done | [capybara/](capybara/) |
| CAPY-02 | Action 2: daily payments | 🟢 Done | [capybara/](capybara/) |
| CAPY-03 | Mock / dry-run CAPY_MODE | 🟢 Done | [capybara/](capybara/) |
| CAPY-04 | Journal + Polygonscan indexer | 🟢 Done | [capybara/STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md](capybara/STORY-SCR-CAPY-04-payment-ledger-and-indexer-reconcile.md) |
| CAPY-05 | Action 3: charge to pool + split | 🟢 Done | [capybara/STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md](capybara/STORY-SCR-CAPY-05-charge-child-to-pool-with-split.md) |

Epic: [EPIC-SCR-CAPYBARA.md](capybara/EPIC-SCR-CAPYBARA.md) — 🟢 Closed (CLI complete)

---

## EPIC-SCR-CAPY-MIG — Migration (Phase A)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| MIG-01 | Monorepo scaffold | 🟢 Done | [capybara-mig/](capybara-mig/) |
| MIG-02 | Move core sources | 🟢 Done | [capybara-mig/](capybara-mig/) |
| MIG-03 | Paths SSOT (env + logs) | 🟢 Done | [capybara-mig/](capybara-mig/) |
| MIG-04 | Move unit tests (113) | 🟢 Done | [capybara-mig/](capybara-mig/) |
| MIG-05 | CLI + scripts shim | 🟢 Done | [capybara-mig/](capybara-mig/) |
| MIG-06 | Cleanup scripts/lib/capybara | 🟢 Done | [capybara-mig/](capybara-mig/) |

Epic: [EPIC-SCR-CAPY-MIG.md](capybara-mig/EPIC-SCR-CAPY-MIG.md)

---

## EPIC-SCR-CAPY-DOC — Documentation hygiene (Phase A)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| DOC-01 | Sync CAPY-04/05 + close CAPYBARA epic | ⛔ Cancelled Soft≠Live | [capybara-doc/STORY-SCR-CAPY-DOC-01-sync-capybara-epic-status.md](capybara-doc/STORY-SCR-CAPY-DOC-01-sync-capybara-epic-status.md) |
| DOC-02 | Move runtime docs | 🟢 Done | [capybara-doc/](capybara-doc/) |
| DOC-03 | Relocate analysis/interview | ⛔ Cancelled Soft≠Live | [capybara-doc/STORY-SCR-CAPY-DOC-03-relocate-analysis.md](capybara-doc/STORY-SCR-CAPY-DOC-03-relocate-analysis.md) |
| DOC-04 | UX README canonical mockup-04 | ⛔ Cancelled Soft≠Live | [capybara-doc/STORY-SCR-CAPY-DOC-04-ux-readme-canonical.md](capybara-doc/STORY-SCR-CAPY-DOC-04-ux-readme-canonical.md) |
| DOC-05 | Target Path INDEX + ROADMAP + dashboard sync | 🔵 Todo Soft≠Live (retarget `2026-12-08`) | [capybara-doc/STORY-SCR-CAPY-DOC-05-index-roadmap.md](capybara-doc/STORY-SCR-CAPY-DOC-05-index-roadmap.md) |

Epic: [EPIC-SCR-CAPY-DOC.md](capybara-doc/EPIC-SCR-CAPY-DOC.md)

---

## EPIC-SCR-CAPY-CORE — Product backend (Phase B) — **SUPERSEDED** / Cancelled Soft≠Live (except CAPY-13 retarget)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| CAPY-06 | Journal v2 schema | ⛔ Cancelled Soft≠Live → REQ-16/JNORM | [capybara-core/STORY-SCR-CAPY-06-journal-v2-schema.md](capybara-core/STORY-SCR-CAPY-06-journal-v2-schema.md) |
| CAPY-12 | ActionContext + ProductAction router | ⛔ Cancelled Soft≠Live | [capybara-core/STORY-SCR-CAPY-12-action-context-refactor.md](capybara-core/STORY-SCR-CAPY-12-action-context-refactor.md) |
| CAPY-07 | Exchange to Fiat | ⛔ Cancelled Soft≠Live | [capybara-core/STORY-SCR-CAPY-07-exchange-to-fiat.md](capybara-core/STORY-SCR-CAPY-07-exchange-to-fiat.md) |
| CAPY-08 | Payment (split %) | ⛔ Cancelled Soft≠Live | [capybara-core/STORY-SCR-CAPY-08-payment-split.md](capybara-core/STORY-SCR-CAPY-08-payment-split.md) |
| CAPY-09 | Daily Payment + preview | ⛔ Cancelled Soft≠Live → core daily + MCP-11 | [capybara-core/STORY-SCR-CAPY-09-daily-payment-preview.md](capybara-core/STORY-SCR-CAPY-09-daily-payment-preview.md) |
| CAPY-10 | Pay Entrega | ⛔ Cancelled Soft≠Live | [capybara-core/STORY-SCR-CAPY-10-pay-entrega.md](capybara-core/STORY-SCR-CAPY-10-pay-entrega.md) |
| CAPY-11 | Abstract Payment | ⛔ Cancelled Soft≠Live | [capybara-core/STORY-SCR-CAPY-11-abstract-payment.md](capybara-core/STORY-SCR-CAPY-11-abstract-payment.md) |
| CAPY-13 | Dashboard / family snapshot read (Postgres+RPC) | 🔵 Todo Soft≠Live (retarget `2026-12-08` · soft JNORM-11 · soft MCP-09) | [capybara-core/STORY-SCR-CAPY-13-dashboard-read-service.md](capybara-core/STORY-SCR-CAPY-13-dashboard-read-service.md) |

Epic: [EPIC-SCR-CAPY-CORE.md](capybara-core/EPIC-SCR-CAPY-CORE.md)

---

## EPIC-SCR-CAPY-SRV — HTTP API (Phase B) — **⛔ Cancelled Soft≠Live** (host + MCP Soft≠Live)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| SRV-01 | Server package scaffold | ⛔ Cancelled Soft≠Live → HOST | [capybara-server/STORY-SCR-CAPY-SRV-01-server-scaffold.md](capybara-server/STORY-SCR-CAPY-SRV-01-server-scaffold.md) |
| SRV-02 | GET /api/health | ⛔ Cancelled Soft≠Live → host `/health` | [capybara-server/STORY-SCR-CAPY-SRV-02-api-health.md](capybara-server/STORY-SCR-CAPY-SRV-02-api-health.md) |
| SRV-03 | GET /api/logs | ⛔ Cancelled Soft≠Live | [capybara-server/STORY-SCR-CAPY-SRV-03-api-logs.md](capybara-server/STORY-SCR-CAPY-SRV-03-api-logs.md) |
| SRV-04 | Product actions API | ⛔ Cancelled Soft≠Live → host/MCP | [capybara-server/STORY-SCR-CAPY-SRV-04-product-actions-api.md](capybara-server/STORY-SCR-CAPY-SRV-04-product-actions-api.md) |
| SRV-05 | GET /api/dashboard | ⛔ Cancelled Soft≠Live → CAPY-13 | [capybara-server/STORY-SCR-CAPY-SRV-05-api-dashboard.md](capybara-server/STORY-SCR-CAPY-SRV-05-api-dashboard.md) |

Epic: [EPIC-SCR-CAPY-SRV.md](capybara-server/EPIC-SCR-CAPY-SRV.md)

---

## EPIC-SCR-CAPYUI — Family Wallet SPA (Phase C) — **⛔ Cancelled Soft≠Live** (MCP/Skill UI channel Soft≠Live)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| CAPYUI-00 | App shell + design system (EN) | ⛔ Cancelled Soft≠Live | [capybara-ui/STORY-SCR-CAPYUI-00-app-skeleton-and-design-system.md](capybara-ui/STORY-SCR-CAPYUI-00-app-skeleton-and-design-system.md) |
| CAPYUI-05 | i18n scaffold | ⛔ Cancelled Soft≠Live | [capybara-ui/STORY-SCR-CAPYUI-05-i18n-scaffold.md](capybara-ui/STORY-SCR-CAPYUI-05-i18n-scaffold.md) |
| CAPYUI-03 | Dashboard | ⛔ Cancelled Soft≠Live | [capybara-ui/STORY-SCR-CAPYUI-03-dashboard.md](capybara-ui/STORY-SCR-CAPYUI-03-dashboard.md) |
| CAPYUI-01 | Journal (mockup-03) | ⛔ Cancelled Soft≠Live | [capybara-ui/STORY-SCR-CAPYUI-01-log-viewer.md](capybara-ui/STORY-SCR-CAPYUI-01-log-viewer.md) |
| CAPYUI-02a | Action forms (5 ops) | ⛔ Cancelled Soft≠Live | [capybara-ui/STORY-SCR-CAPYUI-02a-actions-forms.md](capybara-ui/STORY-SCR-CAPYUI-02a-actions-forms.md) |
| CAPYUI-02b | Actions submit flow | ⛔ Cancelled Soft≠Live | [capybara-ui/STORY-SCR-CAPYUI-02b-actions-submit-flow.md](capybara-ui/STORY-SCR-CAPYUI-02b-actions-submit-flow.md) |
| CAPYUI-04 | CapyConfirmationDialog | ⛔ Cancelled Soft≠Live | [capybara-ui/STORY-SCR-CAPYUI-04-confirm-dialog.md](capybara-ui/STORY-SCR-CAPYUI-04-confirm-dialog.md) |
| CAPYUI-02 | _(superseded)_ | ⛔ Superseded | [capybara-ui/STORY-SCR-CAPYUI-02-actions-runner.md](capybara-ui/STORY-SCR-CAPYUI-02-actions-runner.md) |

Epic: [EPIC-SCR-CAPYUI.md](capybara-ui/EPIC-SCR-CAPYUI.md) · do not execute Soft≠Live

---

## EPIC-SCR-CAPY-DATA — MongoDB journal (Phase D) — **⛔ Cancelled Soft≠Live** (Postgres Phase 3 Soft≠Live)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| MDB-01 | Mongo schema + connection | ⛔ Cancelled Soft≠Live | [capybara-data/STORY-SCR-CAPY-MDB-01-mongo-schema.md](capybara-data/STORY-SCR-CAPY-MDB-01-mongo-schema.md) |
| MDB-02 | Dual-write hook | ⛔ Cancelled Soft≠Live | [capybara-data/STORY-SCR-CAPY-MDB-02-dual-write.md](capybara-data/STORY-SCR-CAPY-MDB-02-dual-write.md) |
| MDB-03 | Backfill NDJSON → Mongo | ⛔ Cancelled Soft≠Live | [capybara-data/STORY-SCR-CAPY-MDB-03-backfill-script.md](capybara-data/STORY-SCR-CAPY-MDB-03-backfill-script.md) |
| MDB-04 | Mongo primary read | ⛔ Cancelled Soft≠Live | [capybara-data/STORY-SCR-CAPY-MDB-04-mongo-primary-read.md](capybara-data/STORY-SCR-CAPY-MDB-04-mongo-primary-read.md) |
| MDB-05 | Sync job local→cloud | ⛔ Cancelled Soft≠Live | [capybara-data/STORY-SCR-CAPY-MDB-05-sync-job.md](capybara-data/STORY-SCR-CAPY-MDB-05-sync-job.md) |
| MDB-06 | Readonly deploy validation | ⛔ Cancelled Soft≠Live | [capybara-data/STORY-SCR-CAPY-MDB-06-readonly-validation.md](capybara-data/STORY-SCR-CAPY-MDB-06-readonly-validation.md) |

Epic: [EPIC-SCR-CAPY-DATA.md](capybara-data/EPIC-SCR-CAPY-DATA.md)

---

## EPIC-SCR-CAPY-ACT — Activity validation + Payouts (Phase E)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| ACT-01 | Family catalog systems.json + metric/payout rules | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-ACT/stories/STORY-SCR-CAPY-ACT-01-family-catalog/) · pkg-000008 · gate PASS | [capybara-act/](capybara-act/) (source retained) |
| ACT-02 | Journal activity_validated + payout (staging) | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-ACT/stories/STORY-SCR-CAPY-ACT-02-journal-activity-events/) · pkg-000009 · gate PASS · audit L1 closed (t07) | [capybara-act/](capybara-act/) (source retained) |
| ACT-03 | CAPYBARA_ACTION=4 Payouts CLI | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-ACT/stories/STORY-SCR-CAPY-ACT-03-action4-payouts-cli/) · pkg-000010 · gate PASS | [capybara-act/](capybara-act/) (source retained) |
| ACT-04 | Catalog template seed (family inventory) | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-ACT/stories/STORY-SCR-CAPY-ACT-04-catalog-template-seed/) · pkg-000011 · gate PASS | [capybara-act/](capybara-act/) (source retained) |

Epic: [EPIC-SCR-CAPY-ACT.md](capybara-act/EPIC-SCR-CAPY-ACT.md) · Concept: [concept-activity-payouts…](../../analysis/concept-activity-payouts-family-catalog-2026-09-28.md) · Порядок: 01 → 02 → 03; 04 параллельно

> **Не путать** с CAPY-10 Pay Entrega (EPIC-SCR-CAPY-CORE / mockup-04) — ACT = метрики + action 4.

---

## EPIC-SCR-CAPY-MINT — Operator $CAPY mint UI (Phase F)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| MINT-01 | Mint constants SSOT (address + Polygon RPC + peers) | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-MINT/stories/STORY-SCR-CAPY-MINT-01-mint-constants-ssot/) · pkg-000012 · gate PASS | [capybara-mint/](capybara-mint/) (source retained) |
| MINT-02 | Extract mint module (логика вне HTML) | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-MINT/stories/STORY-SCR-CAPY-MINT-02-extract-mint-module/) · pkg-000013 · gate PASS | [capybara-mint/](capybara-mint/) (source retained) |
| MINT-03 | Wire HTML to mint module | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-MINT/stories/STORY-SCR-CAPY-MINT-03-wire-html-to-module/) · pkg-000014 · gate PASS | [capybara-mint/](capybara-mint/) (source retained) |
| MINT-04 | Operator docs (mint UI map) | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-MINT/stories/STORY-SCR-CAPY-MINT-04-operator-docs/) · pkg-000015 · gate PASS · `scripts/README-mint.md` | [capybara-mint/](capybara-mint/) (source retained) |
| MINT-05 | Matrix debug terminal — постановка (brief) | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-MINT/stories/STORY-SCR-CAPY-MINT-05-matrix-terminal-brief/) · pkg-000016 · gate PASS | [capybara-mint/STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md](capybara-mint/STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md) (source retained) |
| MINT-06 | Matrix debug terminal — реализация | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-MINT/stories/STORY-SCR-CAPY-MINT-06-matrix-terminal-impl/) · pkg-000017 · gate PASS | [capybara-mint/STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md](capybara-mint/STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md) (source retained) |

Epic: [EPIC-SCR-CAPY-MINT.md](capybara-mint/EPIC-SCR-CAPY-MINT.md) · Gap: [gap-capy-mint…](../../analysis/gap-capy-mint-frontend-vs-target-2026-10-12.md) · Validation: [VALIDATION-MINT-01-04](capybara-mint/VALIDATION-MINT-01-04-2026-10-12.md) · TECH: [TECH-mint-matrix…](capybara-mint/TECH-mint-matrix-debug-terminal.md) · Порядок: 01→04 → 05 → TECH → 06

> **Не путать** с `deploy.js` (деплой CAPY) и `delpoy-family-token.js` (FamilyToken) — MINT = доэммиссия на задеплоенном `CapybaraToken` через static HTML+JS.

---

## EPIC-SCR-CAPY-TKN — Contract deploy (51) + mint (52) (Phase G)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| TKN-01 | Config + registry 5x (51/52 scaffold) | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-TKN/stories/STORY-SCR-CAPY-TKN-01-config-registry-5x/) · pkg-000018 · gate PASS | [capybara-tkn/STORY-SCR-CAPY-TKN-01-config-registry-5x.md](capybara-tkn/STORY-SCR-CAPY-TKN-01-config-registry-5x.md) (source retained) |
| TKN-02 | Shared ContractOps module (5* reuse) | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-TKN/stories/STORY-SCR-CAPY-TKN-02-contract-ops-shared/) · pkg-000019 · gate PASS | [capybara-tkn/STORY-SCR-CAPY-TKN-02-contract-ops-shared.md](capybara-tkn/STORY-SCR-CAPY-TKN-02-contract-ops-shared.md) (source retained) |
| TKN-03 | Action 51 deploy CapybaraToken | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-TKN/stories/STORY-SCR-CAPY-TKN-03-action51-deploy/) · pkg-000020 · gate PASS | [capybara-tkn/STORY-SCR-CAPY-TKN-03-action51-deploy.md](capybara-tkn/STORY-SCR-CAPY-TKN-03-action51-deploy.md) (source retained) |
| TKN-04 | Action 52 additional mint | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-TKN/stories/STORY-SCR-CAPY-TKN-04-action52-mint/) · pkg-000021 · gate PASS | [capybara-tkn/STORY-SCR-CAPY-TKN-04-action52-mint.md](capybara-tkn/STORY-SCR-CAPY-TKN-04-action52-mint.md) (source retained) |
| TKN-05 | Journal + USER-MANUAL + tests | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-TKN/stories/STORY-SCR-CAPY-TKN-05-journal-manual-tests/) · pkg-000022 · gate PASS | [capybara-tkn/STORY-SCR-CAPY-TKN-05-journal-manual-tests.md](capybara-tkn/STORY-SCR-CAPY-TKN-05-journal-manual-tests.md) (source retained) |

Epic: [EPIC-SCR-CAPY-TKN.md](capybara-tkn/EPIC-SCR-CAPY-TKN.md) · Interview: [INTERVIEW-CAPY-TKN-51-52-2026-10-12.md](capybara-tkn/INTERVIEW-CAPY-TKN-51-52-2026-10-12.md) · Порядок: 01 → 02 → (03 ∥ 04) → 05

> CLI `CAPYBARA_ACTION=51|52`; HTML mint (Phase F) остаётся parallel.

---

## EPIC-SCR-CAPY-EVM — Multi-EVM network portability (Phase H)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| EVM-01 | Network profile SSOT + explorer URL | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-EVM/stories/STORY-SCR-CAPY-EVM-01-network-profile-ssot/) · pkg-000023 · gate PASS | [capybara-evm/STORY-SCR-CAPY-EVM-01-network-profile-ssot.md](capybara-evm/STORY-SCR-CAPY-EVM-01-network-profile-ssot.md) (source retained) |
| EVM-02 | Indexer chainId aligns with CAPY_CHAIN_ID | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-EVM/stories/STORY-SCR-CAPY-EVM-02-indexer-chainid-align/) · pkg-000024 · gate PASS | [capybara-evm/STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md](capybara-evm/STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md) (source retained) |
| EVM-03 | Reconcile source abstraction + neutral WARN | 🟢 Pipeline Done → [pipeline](../epics/EPIC-SCR-CAPY-EVM/stories/STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction/) · pkg-000025 · gate PASS · follow-up t07+t08 closed 2026-10-14T13:39:52Z | [capybara-evm/STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md](capybara-evm/STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md) (source retained) |
| EVM-04 | Provider path any chainId | 🟢 Pipeline Done → [pipeline](../epics/EPIC-SCR-CAPY-EVM/stories/STORY-SCR-CAPY-EVM-04-provider-any-chain/) · pkg-000026 · gate PASS | [capybara-evm/STORY-SCR-CAPY-EVM-04-provider-any-chain.md](capybara-evm/STORY-SCR-CAPY-EVM-04-provider-any-chain.md) (source retained) |
| EVM-05 | USER-MANUAL + ARCHITECTURE switch runbook | 🟢 Pipeline Done → [pipeline](../epics/EPIC-SCR-CAPY-EVM/stories/STORY-SCR-CAPY-EVM-05-docs-switch-runbook/) · pkg-000027 · gate PASS | [capybara-evm/STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md](capybara-evm/STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md) (source retained) |
| EVM-06 | Unit tests + DogeOS smoke checklist | 🟢 Pipeline Done → [pipeline](../epics/EPIC-SCR-CAPY-EVM/stories/STORY-SCR-CAPY-EVM-06-tests-and-smoke/) · pkg-000028 · gate PASS | [capybara-evm/STORY-SCR-CAPY-EVM-06-tests-and-smoke.md](capybara-evm/STORY-SCR-CAPY-EVM-06-tests-and-smoke.md) (source retained) |

Epic: [EPIC-SCR-CAPY-EVM.md](capybara-evm/EPIC-SCR-CAPY-EVM.md) · Interview: [INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md](capybara-evm/INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md) · Порядок: Interview → 01 → 02 → 03 → (04 ∥) → 05 → 06

> Interview CAPY-EVM locked 2026-10-14; stories Done в Meta. HTML mint (Phase F) — out (Q6=A).

---

## EPIC-SCR-CAPY-REC — Reconcile journal-trust (Phase I)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| REC-01 | Config reconcile mode SSOT | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-REC/stories/STORY-SCR-CAPY-REC-01-reconcile-mode-config/) · P3 2026-10-20T11:39:35Z · pkg-000029 · gate PASS | [capybara-rec/STORY-SCR-CAPY-REC-01-reconcile-mode-config.md](capybara-rec/STORY-SCR-CAPY-REC-01-reconcile-mode-config.md) (source retained) |
| REC-02 | Journal actual in reconcileEngine | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-REC/stories/STORY-SCR-CAPY-REC-02-journal-actual-engine/) · P3 2026-10-20T11:47:54Z · pkg-000030 · gate PASS | [capybara-rec/STORY-SCR-CAPY-REC-02-journal-actual-engine.md](capybara-rec/STORY-SCR-CAPY-REC-02-journal-actual-engine.md) (source retained) |
| REC-03 | Action 2 wire + WARN/TTY | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-REC/stories/STORY-SCR-CAPY-REC-03-action2-wire-warn/) · P3 2026-10-20T11:55:46Z · pkg-000033 · gate PASS | [capybara-rec/STORY-SCR-CAPY-REC-03-action2-wire-warn.md](capybara-rec/STORY-SCR-CAPY-REC-03-action2-wire-warn.md) (source retained) |
| REC-04 | Tests + USER-MANUAL | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-REC/stories/STORY-SCR-CAPY-REC-04-tests-and-manual/) · P3 2026-10-20T12:03:34Z · pkg-000034 · gate PASS | [capybara-rec/STORY-SCR-CAPY-REC-04-tests-and-manual.md](capybara-rec/STORY-SCR-CAPY-REC-04-tests-and-manual.md) (source retained) |

Epic: [EPIC-SCR-CAPY-REC.md](capybara-rec/EPIC-SCR-CAPY-REC.md) · Interview: [INTERVIEW-CAPY-REC-JOURNAL-TRUST-2026-10-20.md](capybara-rec/INTERVIEW-CAPY-REC-JOURNAL-TRUST-2026-10-20.md) · Порядок: Interview Q1–Q5 → 01 → 02 → 03 → 04

> Interview locked 2026-10-20 (Q0 + Q1–Q5 = A). Код — по команде implement REC-01..04.

---

## EPIC-SCR-CAPY-DEBT — Child debt accounting (Phase J)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| DEBT-01 | Debt journal + remainder projection | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-01-journal-and-projection/) · P3 2026-10-26T20:08:14Z · pkg-000035 · gate PASS | [capybara-debt/STORY-SCR-CAPY-DEBT-01-journal-and-projection.md](capybara-debt/STORY-SCR-CAPY-DEBT-01-journal-and-projection.md) (source retained) |
| DEBT-02 | Limits config + overdue (Tallinn) | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-02-limits-and-overdue/) · P3 2026-10-26T20:32:25Z · pkg-000036 · gate PASS | [capybara-debt/STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md](capybara-debt/STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md) (source retained) |
| DEBT-03 | CLI action 6 + ledger ops | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-03-cli-ledger-ops/) · P3 2026-10-26T20:49:26Z · pkg-000037 · gate PASS | [capybara-debt/STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md](capybara-debt/STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md) (source retained) |
| DEBT-04 | Repay + intent + reconcile | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile/) · P3 2026-10-26T21:04:23Z · pkg-000038 · gate PASS | [capybara-debt/STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md](capybara-debt/STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md) (source retained) |
| DEBT-05 | Sanctions + closure resolve | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-05-sanctions-closure/) · P3 2026-10-26T21:33:55Z · pkg-000039 · gate PASS | [capybara-debt/STORY-SCR-CAPY-DEBT-05-sanctions-closure.md](capybara-debt/STORY-SCR-CAPY-DEBT-05-sanctions-closure.md) (source retained) |
| DEBT-06 | Tests + USER-MANUAL / docs | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-06-tests-and-manual/) · P3 2026-10-27T07:21:32Z · pkg-000040 · gate PASS | [capybara-debt/STORY-SCR-CAPY-DEBT-06-tests-and-manual.md](capybara-debt/STORY-SCR-CAPY-DEBT-06-tests-and-manual.md) (source retained) |
| DEBT-07 | Human decimal amounts (token raw) | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-07-human-decimal-amounts/) · P3 2026-10-28T11:19:34Z · pkg-000041 · gate PASS | [capybara-debt/STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md](capybara-debt/STORY-SCR-CAPY-DEBT-07-human-decimal-amounts.md) (source retained) |
| DEBT-08 | Programmatic debt status (summary/show JSON) | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-08-programmatic-debt-status/) · P3 2026-11-09T12:14:37Z · pkg-000042 · gate PASS | [capybara-debt/STORY-SCR-CAPY-DEBT-08-programmatic-debt-status.md](capybara-debt/STORY-SCR-CAPY-DEBT-08-programmatic-debt-status.md) (source retained) |
| DEBT-09 | Human-readable debt summary (stderr table) | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary/) · P3 2026-11-09T13:52:34Z · pkg-000043 · gate PASS | [capybara-debt/STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md](capybara-debt/STORY-SCR-CAPY-DEBT-09-human-readable-debt-summary.md) (source retained) |
| DEBT-10 | fine event_id on fine() / debt.show card | 🟢 Product Done Soft≠Live (unit) · P6 r2 gap OPEN **0** `2026-12-21T13:31:56Z` → [pipeline](../epics/EPIC-SCR-CAPY-DEBT/stories/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show/) · **pkg-000220** · gate PASS (unit) · **4** mocha · ≠ lifecycle DONE | [capybara-debt/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md](capybara-debt/STORY-SCR-CAPY-DEBT-10-fine-event-id-on-fine-and-show.md) (source retained) |

Epic: [EPIC-SCR-CAPY-DEBT.md](capybara-debt/EPIC-SCR-CAPY-DEBT.md) · REQ: [`../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md) · Arch: [`../architecture/01-child-debt-accounting/00-overview.md`](../../architecture/01-child-debt-accounting/00-overview.md) · Порядок: 01 → 02 → 03 → (04 ∥ 05) → 06 → 07 → 08 → 09 · follow-on 10 Soft≠Live

---

## EPIC-SCR-CAPY-ADV — Activity payout advance

| Key | Title | Status | Path |
|-----|-------|--------|------|
| ADV-01 | Advance journal + remainder projection | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-ADV/stories/STORY-SCR-CAPY-ADV-01-journal-and-projection/) · P3 2026-11-10T12:34:55Z · pkg-000044 · gate PASS | [capybara-advance/STORY-SCR-CAPY-ADV-01-journal-and-projection.md](capybara-advance/STORY-SCR-CAPY-ADV-01-journal-and-projection.md) (source retained) |
| ADV-02 | Limits config (fail-closed) | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-ADV/stories/STORY-SCR-CAPY-ADV-02-limits-config/) · P3 2026-11-10T13:58:13Z · pkg-000045 · gate PASS | [capybara-advance/STORY-SCR-CAPY-ADV-02-limits-config.md](capybara-advance/STORY-SCR-CAPY-ADV-02-limits-config.md) (source retained) |
| ADV-03 | CLI action 7 + issue/forgive/summary/show | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-ADV/stories/STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status/) · P3 2026-11-10T15:42:28Z · pkg-000046 · gate PASS | [capybara-advance/STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md](capybara-advance/STORY-SCR-CAPY-ADV-03-cli-issue-forgive-status.md) (source retained) |
| ADV-04 | Settle-helper + manual settle + intent | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-ADV/stories/STORY-SCR-CAPY-ADV-04-settle-helper-manual/) · P3 2026-11-10T17:01:29Z · pkg-000047 · gate PASS | [capybara-advance/STORY-SCR-CAPY-ADV-04-settle-helper-manual.md](capybara-advance/STORY-SCR-CAPY-ADV-04-settle-helper-manual.md) (source retained) |
| ADV-05 | Action 4 ADVANCE_ID hook + preflight | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-ADV/stories/STORY-SCR-CAPY-ADV-05-action4-advance-hook/) · P3 2026-11-10T17:27:09Z · pkg-000048 · gate PASS | [capybara-advance/STORY-SCR-CAPY-ADV-05-action4-advance-hook.md](capybara-advance/STORY-SCR-CAPY-ADV-05-action4-advance-hook.md) (source retained) |
| ADV-06 | Tests + USER-MANUAL / docs | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-ADV/stories/STORY-SCR-CAPY-ADV-06-tests-and-manual/) · P3 2026-11-10T17:58:00Z · pkg-000049 · gate PASS | [capybara-advance/STORY-SCR-CAPY-ADV-06-tests-and-manual.md](capybara-advance/STORY-SCR-CAPY-ADV-06-tests-and-manual.md) (source retained) |

Epic: [EPIC-SCR-CAPY-ADV.md](capybara-advance/EPIC-SCR-CAPY-ADV.md) · REQ: [`../requirements/02-activity-payout-advance.md`](../../requirements/02-activity-payout-advance.md) · Arch: [`../architecture/02-activity-payout-advance/00-overview.md`](../../architecture/02-activity-payout-advance/00-overview.md) · Порядок: 01 → 02 → 03 → 04 → 05 → 06

---

## EPIC-SCR-CAPY-ROLE — Family roles & access (Target Phase 0 / core)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| ROLE-01 | Membership + ActorContext domain | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-ROLE/stories/STORY-SCR-CAPY-ROLE-01-membership-actor-context/) · P3 2026-11-19T21:50:19Z · pkg-000050 · gate PASS · npm test 316 | [capybara-family-roles/STORY-SCR-CAPY-ROLE-01-membership-actor-context.md](capybara-family-roles/STORY-SCR-CAPY-ROLE-01-membership-actor-context.md) (source retained) |
| ROLE-02 | Shared RoleGate + resource scope | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-ROLE/stories/STORY-SCR-CAPY-ROLE-02-rolegate-enforcement/) · P3 2026-11-19T22:01:01Z · pkg-000051 · gate PASS · npm test 328 | [capybara-family-roles/STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md](capybara-family-roles/STORY-SCR-CAPY-ROLE-02-rolegate-enforcement.md) (source retained) |
| ROLE-03 | Actor attribution (ActivityPayout representative) | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-ROLE/stories/STORY-SCR-CAPY-ROLE-03-actor-attribution/) · P3 2026-11-19T22:06:25Z · pkg-000052 · gate PASS · npm test 333 | [capybara-family-roles/STORY-SCR-CAPY-ROLE-03-actor-attribution.md](capybara-family-roles/STORY-SCR-CAPY-ROLE-03-actor-attribution.md) (source retained) |
| ROLE-04 | WalletRegistry / env compatibility adapter | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-ROLE/stories/STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter/) · P3 2026-11-19T22:12:08Z · pkg-000053 · gate PASS · npm test 340 | [capybara-family-roles/STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md](capybara-family-roles/STORY-SCR-CAPY-ROLE-04-wallet-registry-adapter.md) (source retained) |

Epic: [EPIC-SCR-CAPY-ROLE.md](capybara-family-roles/EPIC-SCR-CAPY-ROLE.md) · REQ: [`../requirements/03-family-roles-and-capability-matrix.md`](../../requirements/03-family-roles-and-capability-matrix.md) · Arch: [`../architecture/03-family-roles-and-capability-matrix/00-overview.md`](../../architecture/03-family-roles-and-capability-matrix/00-overview.md) · Порядок: 01 → 02 → (03 ∥ 04)

---

## EPIC-SCR-CAPY-AUTH — Dual auth wallet → Supabase Auth (Target Phase 0 / Phase 2 identity)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| AUTH-01 | Challenge + address proof (SIWE-class) | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-AUTH/stories/STORY-SCR-CAPY-AUTH-01-challenge-address-proof/) · pkg-000054 · P3 2026-11-20T08:45:34Z · 349 tests | [capybara-dual-auth/STORY-SCR-CAPY-AUTH-01-challenge-address-proof.md](capybara-dual-auth/STORY-SCR-CAPY-AUTH-01-challenge-address-proof.md) (source retained) |
| AUTH-02 | Supabase Auth user + bearer session | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-AUTH/stories/STORY-SCR-CAPY-AUTH-02-supabase-user-session/) · pkg-000055 · P3 2026-11-20T08:51:06Z · 357 tests | [capybara-dual-auth/STORY-SCR-CAPY-AUTH-02-supabase-user-session.md](capybara-dual-auth/STORY-SCR-CAPY-AUTH-02-supabase-user-session.md) (source retained) |
| AUTH-03 | DualAuthGate before RoleGate | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-AUTH/stories/STORY-SCR-CAPY-AUTH-03-dual-auth-gate/) · pkg-000056 · P3 2026-11-20T08:58:39Z · 364 tests | [capybara-dual-auth/STORY-SCR-CAPY-AUTH-03-dual-auth-gate.md](capybara-dual-auth/STORY-SCR-CAPY-AUTH-03-dual-auth-gate.md) (source retained) |
| AUTH-04 | Bootstrap pool + founder | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-AUTH/stories/STORY-SCR-CAPY-AUTH-04-bootstrap-pool-founder/) · pkg-000057 · P3 2026-11-20T09:05:37Z · P8 2026-11-20T09:44:21Z · 370 tests | [capybara-dual-auth/STORY-SCR-CAPY-AUTH-04-bootstrap-pool-founder.md](capybara-dual-auth/STORY-SCR-CAPY-AUTH-04-bootstrap-pool-founder.md) (source retained) |
| AUTH-05 | Founder-first UX via dual Sign → one bootstrap | 🟢 Done (P3 2026-11-25T14:56:09Z) → [pipeline](../epics/EPIC-SCR-CAPY-AUTH/stories/STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap/) · pkg-000084 · gate PASS · OPEN=0 · await OP P4/P8 | [capybara-dual-auth/STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap.md](capybara-dual-auth/STORY-SCR-CAPY-AUTH-05-founder-first-dual-sign-bootstrap.md) (source retained) |
| AUTH-06 | Pool at bootstrap; no late pool API | 🟢 Done (P3 2026-11-25T15:01:37Z) → [pipeline](../epics/EPIC-SCR-CAPY-AUTH/stories/STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api/) · pkg-000085 · gate PASS · OPEN=0 · await OP P4/P8 | [capybara-dual-auth/STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api.md](capybara-dual-auth/STORY-SCR-CAPY-AUTH-06-pool-at-bootstrap-no-late-api.md) (source retained) |
| AUTH-07 | Bootstrap require verified proof (anti-forge) | 🟢 Done (P3 2026-11-27T20:10:56Z) → [pipeline](../epics/EPIC-SCR-CAPY-AUTH/stories/STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof/) · pkg-000103 · gate PASS · OPEN=0 · npm 602 · Soft≠Live · await OP P4 | [capybara-dual-auth/STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof.md](capybara-dual-auth/STORY-SCR-CAPY-AUTH-07-bootstrap-require-verified-proof.md) (source retained) |

Epic: [EPIC-SCR-CAPY-AUTH.md](capybara-dual-auth/EPIC-SCR-CAPY-AUTH.md) · REQ: [`../requirements/04-dual-auth-wallet-supabase-user.md`](../../requirements/04-dual-auth-wallet-supabase-user.md) · Arch: [`../architecture/04-dual-auth-wallet-supabase-user/00-overview.md`](../../architecture/04-dual-auth-wallet-supabase-user/00-overview.md) · Порядок: 01…07 Done Soft≠Live · Lock: modules+tests first · bearer · Supabase Auth · **A1/B1** · AUTH-07 verified-store gate · ≠ invent Live Pass / REQ-04 Accepted

---

## EPIC-SCR-CAPY-INV — Family invite parent adds child/co-parent (Target Phase 0)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| INV-01 | Invite entity + createInvite | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-01-create-invite/) · pkg-000058 · P3 2026-11-20T11:36:57Z · P8 2026-11-20T11:38:37Z · 381 tests | [capybara-family-invite/STORY-SCR-CAPY-INV-01-create-invite.md](capybara-family-invite/STORY-SCR-CAPY-INV-01-create-invite.md) (source retained) |
| INV-02 | Bind invitee via dual-auth → membership | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-02-bind-invitee/) · pkg-000059 · P3 2026-11-20T11:43:26Z · P8 2026-11-20T11:45:03Z · 388 tests | [capybara-family-invite/STORY-SCR-CAPY-INV-02-bind-invitee.md](capybara-family-invite/STORY-SCR-CAPY-INV-02-bind-invitee.md) (source retained) |
| INV-03 | Gates and refusals | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-03-gates-refusals/) · pkg-000060 · P3 2026-11-20T11:49:40Z · P8 2026-11-20T11:52:21Z · 396 tests | [capybara-family-invite/STORY-SCR-CAPY-INV-03-gates-refusals.md](capybara-family-invite/STORY-SCR-CAPY-INV-03-gates-refusals.md) (source retained) |
| INV-04 | Host HTTP createInvite | 🟢 Done (P3+P6 2026-11-25T15:14:24Z) → [pipeline](../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-04-host-http-create-invite/) · pkg-000086 · gate PASS · OPEN=0 · npm test 513 · await OP P7/P8 | [capybara-family-invite/STORY-SCR-CAPY-INV-04-host-http-create-invite.md](capybara-family-invite/STORY-SCR-CAPY-INV-04-host-http-create-invite.md) (source retained) |
| INV-05 | Host Sign/verify accepts invite → membership+role | 🟢 Done (P3 2026-11-25T15:32:18Z) → [pipeline](../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-05-host-verify-bind-invite/) · pkg-000088 · gate PASS · OPEN=0 · npm test 524 · await OP P4/P8 | [capybara-family-invite/STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md](capybara-family-invite/STORY-SCR-CAPY-INV-05-host-verify-bind-invite.md) (source retained) |
| INV-06 | Co-parent Miguel env + scenario | 🟢 Done (P3 2026-11-25T15:39:12Z) → [pipeline](../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario/) · pkg-000089 · gate PASS · OPEN=0 · npm test 527 · await OP P4/P8 | [capybara-family-invite/STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario.md](capybara-family-invite/STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario.md) (source retained) |
| INV-07 | API/test family cast completion | 🟢 Done (P3 2026-11-26T10:55:24Z) → [pipeline](../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-07-api-test-family-cast-completion/) · pkg-000094 · gate PASS · OPEN=0 · npm test 551 · await OP P4 | [capybara-family-invite/STORY-SCR-CAPY-INV-07-api-test-family-cast-completion.md](capybara-family-invite/STORY-SCR-CAPY-INV-07-api-test-family-cast-completion.md) (source retained) |

Epic: [EPIC-SCR-CAPY-INV.md](capybara-family-invite/EPIC-SCR-CAPY-INV.md) · REQ: [`../requirements/05-family-membership-parent-adds-child.md`](../../requirements/05-family-membership-parent-adds-child.md) · Arch: [`../architecture/05-family-membership-parent-adds-child/00-overview.md`](../../architecture/05-family-membership-parent-adds-child/00-overview.md) · Порядок: 01 → (02 ∥ 03) → 04–07 Done · Lock: Invite `{from,to,role,familyId}` · host HTTP invite G3/G4/G6 · cast API/test G-POC-05

---

## EPIC-SCR-CAPY-CAT — Role-scoped capability catalog alias bind (Target Phase 0)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| CAT-01 | CatalogAlias + seed map | 🟢 Done (P3 2026-11-20T14:20:09Z · P8 2026-11-20T14:22:48Z) → [pipeline](../epics/EPIC-SCR-CAPY-CAT/stories/STORY-SCR-CAPY-CAT-01-catalog-alias/) · pkg-000061 · gate PASS · npm test 405 | [capybara-capability-catalog/STORY-SCR-CAPY-CAT-01-catalog-alias.md](capybara-capability-catalog/STORY-SCR-CAPY-CAT-01-catalog-alias.md) (source retained) |
| CAT-02 | Deny-always mint/deploy + alias bind order | 🟢 Done (P3 2026-11-20T14:32:57Z · P8 2026-11-20T14:34:27Z) → [pipeline](../epics/EPIC-SCR-CAPY-CAT/stories/STORY-SCR-CAPY-CAT-02-deny-always-bind/) · pkg-000062 · gate PASS · npm test 412 | [capybara-capability-catalog/STORY-SCR-CAPY-CAT-02-deny-always-bind.md](capybara-capability-catalog/STORY-SCR-CAPY-CAT-02-deny-always-bind.md) (source retained) |
| CAT-03 | Alias role cases + coexistence | 🟢 Done (P3 2026-11-20T14:48:07Z · P8 2026-11-20T14:50:06Z) → [pipeline](../epics/EPIC-SCR-CAPY-CAT/stories/STORY-SCR-CAPY-CAT-03-alias-role-cases/) · pkg-000063 · gate PASS · npm test 422 · residual honesty | [capybara-capability-catalog/STORY-SCR-CAPY-CAT-03-alias-role-cases.md](capybara-capability-catalog/STORY-SCR-CAPY-CAT-03-alias-role-cases.md) (source retained) |

Epic: [EPIC-SCR-CAPY-CAT.md](capybara-capability-catalog/EPIC-SCR-CAPY-CAT.md) · REQ: [`../requirements/06-role-scoped-capability-catalog.md`](../../requirements/06-role-scoped-capability-catalog.md) · Arch: [`../architecture/06-role-scoped-capability-catalog/00-overview.md`](../../architecture/06-role-scoped-capability-catalog/00-overview.md) · Порядок: 01 → 02 → 03 · Lock: alias layer (not full §3 expand) · AC-C02 residual honesty

---

## EPIC-SCR-CAPY-HOST — Railway family host (Target Phase 1)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| HOST-01 | Thin host entry + health | 🟢 Done (P3 2026-11-21T12:57:31Z · P8 2026-11-21T12:59:12Z) → [pipeline](../epics/EPIC-SCR-CAPY-HOST/stories/STORY-SCR-CAPY-HOST-01-host-entry-health/) · pkg-000064 · gate PASS · npm test 431 | [capybara-railway-host/STORY-SCR-CAPY-HOST-01-host-entry-health.md](capybara-railway-host/STORY-SCR-CAPY-HOST-01-host-entry-health.md) (source retained) |
| HOST-02 | Packaging Dockerfile + railway.toml | 🟢 Done (P3 2026-11-21T13:02:56Z) → [pipeline](../epics/EPIC-SCR-CAPY-HOST/stories/STORY-SCR-CAPY-HOST-02-packaging/) · pkg-000065 · gate PASS · npm test 431 · docker smoke · await OP P4/P8 | [capybara-railway-host/STORY-SCR-CAPY-HOST-02-packaging.md](capybara-railway-host/STORY-SCR-CAPY-HOST-02-packaging.md) (source retained) |
| HOST-03 | Railway topology + live health | 🟢 Done (P3 2026-11-21T13:13:38Z) → [pipeline](../epics/EPIC-SCR-CAPY-HOST/stories/STORY-SCR-CAPY-HOST-03-railway-live-health/) · pkg-000066 · gate PASS · remote health Present · npm test 431 · await OP P4/P8 | [capybara-railway-host/STORY-SCR-CAPY-HOST-03-railway-live-health.md](capybara-railway-host/STORY-SCR-CAPY-HOST-03-railway-live-health.md) (source retained) |

Epic: [EPIC-SCR-CAPY-HOST.md](capybara-railway-host/EPIC-SCR-CAPY-HOST.md) · REQ: [`../requirements/07-railway-family-host.md`](../../requirements/07-railway-family-host.md) · Arch: [`../architecture/07-railway-family-host/00-overview.md`](../../architecture/07-railway-family-host/00-overview.md) · Порядок: 01 → 02 → 03 · Lock: `capybara/host/` · Dockerfile + `railway.toml` · one Capybara project/service

---

## EPIC-SCR-CAPY-EDGE — Identity HTTP edge on host (Target Phase 2)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| EDGE-01 | Compose identity HTTP + `/auth` session surface | 🟢 Done (P3 2026-11-22T11:26:49Z) → [pipeline](../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-01-auth-http-session-surface/) · pkg-000067 · gate PASS · npm test 439 · await OP P4/P8 | [capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-01-auth-http-session-surface.md](capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-01-auth-http-session-surface.md) (source retained) |
| EDGE-02 | Bootstrap HTTP + pool/parent env fields | 🟢 Done (P3 2026-11-22T11:33:03Z) → [pipeline](../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent/) · pkg-000068 · gate PASS · npm test 448 · await OP P4/P8 | [capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent.md](capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-02-bootstrap-http-pool-parent.md) (source retained) |
| EDGE-03 | Gated `profile.self` DualAuthGate→RoleGate | 🟢 Done (P3 2026-11-22T11:38:50Z) → [pipeline](../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self/) · pkg-000069 · gate PASS · npm test 453 · await OP P4/P8 | [capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self.md](capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-03-capability-probe-profile-self.md) (source retained) |
| EDGE-04 | Operator manual + live-proof honesty | 🟢 Done (P3 2026-11-22T11:44:40Z) → [pipeline](../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty/) · pkg-000070 · gate PASS · manual Present · await OP P4/P8 | [capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty.md](capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-04-operator-manual-live-honesty.md) (source retained) |
| EDGE-05 | Host entry loads package `.env` on `npm start` | 🟢 Done (P3 2026-11-22T13:02:43Z) → [pipeline](../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load/) · pkg-000071 · gate PASS · npm test 460 · await OP P4/P8 | [capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load.md](capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-05-host-entry-dotenv-load.md) (source retained) |
| EDGE-06 | Operator surface for `npm start` + `.env` | 🟢 Done (P3 2026-11-22T13:09:28Z) → [pipeline](../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-06-npm-start-env-operator-surface/) · pkg-000072 · gate PASS · manual+.env.example · await OP P4/P8 | [capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-06-npm-start-env-operator-surface.md](capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-06-npm-start-env-operator-surface.md) (source retained) |
| EDGE-07 | Auth user retest clean | 🟢 Done (P3 2026-11-25T14:25:24Z) → [pipeline](../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean/) · pkg-000083 · gate PASS · OPEN residual → EDGE-10 · await OP P8 | [capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean.md](capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-07-auth-user-retest-clean.md) (source retained) |
| EDGE-08 | Membership + invite survive redeploy | 🟢 Done (P3 2026-11-25T15:45:13Z · Residual continued) → [pipeline](../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy/) · pkg-000090 · gate PASS · OPEN=0 · npm 531 · await OP P4/P8 | [capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy.md](capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-08-membership-invite-survive-redeploy.md) (source retained) |
| EDGE-09 | Live ACL `profile.self` proof | 🟢 Done · Residual continued (P3 2026-11-25T15:52:36Z) → [pipeline](../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof/) · gate PASS · unauth Pass · founder Residual | [capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof.md](capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-09-live-acl-profile-self-proof.md) (source retained) |
| EDGE-10 | Auth clean live proof (G1 residual) | 🔵 Todo Soft≠Live (Live Admin proof Soft≠Live · ready when OP runs Soft≠Live) | [capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-10-auth-clean-live-proof.md](capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-10-auth-clean-live-proof.md) |
| EDGE-11 | Connector CORS on `/auth/challenge|verify` | 🟢 Done (P3 2026-11-27T13:23:08Z) → [pipeline](../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-11-connector-cors-auth/) · pkg-000095 · gate PASS · OPEN=0 · npm test 560 · Soft≠Live · await OP P4 | [capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-11-connector-cors-auth.md](capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-11-connector-cors-auth.md) (source retained) |
| EDGE-12 | Connector Origin → SIWE domain/URI | 🟢 Done (P3 2026-11-27T13:29:40Z) → [pipeline](../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain/) · pkg-000096 · gate PASS · OPEN=0 · npm test 567 · Soft≠Live · await OP P4 | [capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain.md](capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-12-connector-origin-siwe-domain.md) (source retained) |
| EDGE-13 | Host RAM store honesty cleanup | 🟢 Done (P3 2026-11-27T20:26:10Z) → [pipeline](../epics/EPIC-SCR-CAPY-EDGE/stories/STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup/) · pkg-000105 · gate PASS · OPEN=0 · npm 611 · Soft≠Live · await OP P4 | [capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md](capybara-identity-http-edge/STORY-SCR-CAPY-EDGE-13-host-ram-store-honesty-cleanup.md) (source retained) |

Epic: [EPIC-SCR-CAPY-EDGE.md](capybara-identity-http-edge/EPIC-SCR-CAPY-EDGE.md) · REQ: [`../requirements/08-identity-http-edge-on-host.md`](../../requirements/08-identity-http-edge-on-host.md) · Arch: [`../architecture/08-identity-http-edge-on-host/00-overview.md`](../../architecture/08-identity-http-edge-on-host/00-overview.md) · [`04` Connector](../../architecture/08-identity-http-edge-on-host/04-connector-cors-and-challenge-origin.md) · Порядок: 01…09 Done · 10 draft held · **11–13 Done Soft≠Live** · Lock: `/auth/*` · Bearer · `profile.self` · tip no invent Pass · Materialized `2026-11-22T11:17:55Z`

---

## EPIC-SCR-CAPY-WPROOF — Wallet address-proof client (Target Phase 2)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| WPROOF-01 | Minimal sign page + EIP-1193 `personal_sign` | 🟢 Done (P3 2026-11-24T08:13:13Z) → [pipeline](../epics/EPIC-SCR-CAPY-WPROOF/stories/STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign/) · pkg-000073 · gate PASS · npm test 466 · await OP P4/P8 | [capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md](capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-01-sign-page-personal-sign.md) (source retained) |
| WPROOF-02 | Unique signToken mint / HTML / `/result` / consume | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-WPROOF/stories/STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result/) · pkg-000074 · gate PASS · P3 2026-11-24T08:21:45Z · npm 474 | [capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md](capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-02-sign-token-mint-result.md) (source retained) |
| WPROOF-03 | Desktop MetaMask extension channel prove | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-WPROOF/stories/STORY-SCR-CAPY-WPROOF-03-desktop-metamask-extension/) · pkg-000075 · gate PASS · P3 2026-11-24T08:28:53Z · live Residual | [capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-03-desktop-metamask-extension.md](capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-03-desktop-metamask-extension.md) (source retained) |
| WPROOF-04 | Mobile MetaMask-browser unique-token URL prove | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-WPROOF/stories/STORY-SCR-CAPY-WPROOF-04-mobile-metamask-browser-url/) · pkg-000076 · gate PASS · P3 2026-11-24T08:34:33Z · live Residual | [capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-04-mobile-metamask-browser-url.md](capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-04-mobile-metamask-browser-url.md) (source retained) |
| WPROOF-05 | Terminal POC (`CAPY_POOL_ADDRESS` → Sign → `/result`) | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-WPROOF/stories/STORY-SCR-CAPY-WPROOF-05-terminal-poc-pool-address/) · pkg-000077 · gate PASS · P3 2026-11-24T08:40:44Z · npm 482 · live Residual | [capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-05-terminal-poc-pool-address.md](capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-05-terminal-poc-pool-address.md) (source retained) |
| WPROOF-06 | Operator manual + dual-channel test matrix | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-WPROOF/stories/STORY-SCR-CAPY-WPROOF-06-operator-manual-dual-channel-matrix/) · pkg-000078 · gate PASS · P3 2026-11-24T08:47:38Z · live Residual | [capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-06-operator-manual-dual-channel-matrix.md](capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-06-operator-manual-dual-channel-matrix.md) (source retained) |
| WPROOF-07 | Sign page manual address entry | 🟢 Done (P3 2026-11-25T15:23:34Z) → [pipeline](../epics/EPIC-SCR-CAPY-WPROOF/stories/STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry/) · pkg-000087 · gate PASS · OPEN=0 · npm test 519 · await OP P4/P8 | [capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry.md](capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-07-sign-manual-address-entry.md) (source retained) |
| WPROOF-08 | Sign POC debug statuses + Auth + copy | 🟢 Done (P3 2026-11-26T10:40:39Z) → [pipeline](../epics/EPIC-SCR-CAPY-WPROOF/stories/STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy/) · gate PASS · npm 542 · live Pass not invented | [capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md](capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-08-sign-poc-debug-statuses-and-copy.md) (source retained) |
| WPROOF-09 | Sign POC founder bootstrap assist | 🟢 Done (P3 2026-11-26T10:47:41Z) → [pipeline](../epics/EPIC-SCR-CAPY-WPROOF/stories/STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist/) · gate PASS · npm 548 · A1 dual-proof · live Pass not invented | [capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md](capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-09-sign-poc-bootstrap-assist.md) (source retained) |
| WPROOF-10 | `DOGESTONIA_CONNECTOR_URL` + retire Sign POC | 🟢 Done (P3 2026-11-27T13:37:42Z) → [pipeline](../epics/EPIC-SCR-CAPY-WPROOF/stories/STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc/) · pkg-000097 · gate PASS · OPEN=0 · npm test 572 · Soft≠Live · await OP P4 | [capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc.md](capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-10-connector-url-retire-sign-poc.md) (source retained) |
| WPROOF-11 | Local Connector URL contour (`:18080`) | 🔵 Open Soft≠Live · materialize `2026-12-19T13:50:48Z` · pipeline Absent · tip WPROOF-10 no flip | [capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-11-local-connector-url-contour.md](capybara-wallet-address-proof/STORY-SCR-CAPY-WPROOF-11-local-connector-url-contour.md) |

Epic: [EPIC-SCR-CAPY-WPROOF.md](capybara-wallet-address-proof/EPIC-SCR-CAPY-WPROOF.md) · REQ: [`../requirements/10-wallet-address-proof-client.md`](../../requirements/10-wallet-address-proof-client.md) · child REQ-11 · Arch: [`../architecture/10-wallet-address-proof-client/00-overview.md`](../../architecture/10-wallet-address-proof-client/00-overview.md) · [`05` Connector launch](../../architecture/10-wallet-address-proof-client/05-connector-launch-and-sign-retire.md) · Порядок: **01…10 Done Soft≠Live** · **11 Open** · Lock: dual MetaMask · REQ-10 Accepted · Sign residual → Connector · tip no flip 01…10

---

## EPIC-SCR-CAPY-SBPORT — Live Supabase Auth port (Target Phase 2)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| SBPORT-01 | Live `SupabaseAuthPort` Admin create/link | 🟢 Done → [pipeline](../epics/EPIC-SCR-CAPY-SBPORT/stories/STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link/) · pkg-000079 · gate PASS · P3 2026-11-24T14:26:41Z · npm 491 | [capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link.md](capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-01-live-auth-port-create-link.md) (source retained) |
| SBPORT-02 | Host config→live; no silent memory | 🟢 Done (P3 2026-11-24T14:34:56Z) → [pipeline](../epics/EPIC-SCR-CAPY-SBPORT/stories/STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring/) · pkg-000080 · gate PASS · npm 499 · await OP P4 | [capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring.md](capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-02-host-live-port-wiring.md) (source retained) |
| SBPORT-03 | `@supabase/supabase-js` in core + host image | 🟢 Done (P3 2026-11-24T14:42:02Z) → [pipeline](../epics/EPIC-SCR-CAPY-SBPORT/stories/STORY-SCR-CAPY-SBPORT-03-supabase-js-packaging/) · pkg-000081 · gate PASS · npm 504 · await OP P4 | [capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-03-supabase-js-packaging.md](capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-03-supabase-js-packaging.md) (source retained) |
| SBPORT-04 | Live proof honesty / AC-S05 gate | 🟢 Done (P3 2026-11-24T14:50:14Z) → [pipeline](../epics/EPIC-SCR-CAPY-SBPORT/stories/STORY-SCR-CAPY-SBPORT-04-live-proof-honesty/) · pkg-000082 · gate PASS · residual OPEN=1 · await OP P4 | [capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-04-live-proof-honesty.md](capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-04-live-proof-honesty.md) (source retained) |
| SBPORT-05 | Live Supabase Auth bind proof (REQ-09 Accepted) | 🟢 Done (operator live Pass · `2026-11-25T12:46:15Z`) · evidence [`../manuals/evidence/live-supabase-auth-bind-result.md`](../manuals/evidence/live-supabase-auth-bind-result.md) | [capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-05-live-supabase-bind-proof.md](capybara-live-supabase-auth-port/STORY-SCR-CAPY-SBPORT-05-live-supabase-bind-proof.md) |

Epic: [EPIC-SCR-CAPY-SBPORT.md](capybara-live-supabase-auth-port/EPIC-SCR-CAPY-SBPORT.md) · REQ: [`../requirements/09-live-supabase-auth-port.md`](../../requirements/09-live-supabase-auth-port.md) (**Accepted** `2026-11-25`) · Arch: [`../architecture/09-live-supabase-auth-port/00-overview.md`](../../architecture/09-live-supabase-auth-port/00-overview.md) · Proposal: [`../analysis/proposal-sbport-stories-2026-11-24.md`](../../analysis/proposal-sbport-stories-2026-11-24.md) · Порядок: (01 ∥ 03) → 02 → 04 → 05 · Materialized `2026-11-24T13:41:00Z`

---

## EPIC-SCR-CAPY-PGDUR — Postgres family identity + journals (Target Phase 3)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| PGDUR-01 | Git-owned migrations + locked table names | 🟢 Done (P3 2026-11-27T17:55:15Z) → [pipeline](../epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-01-git-migrations-schema/) · pkg-000098 · gate PASS · OPEN=0 · npm test 576 · Soft≠Live · await OP P4 | [capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md](capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-01-git-migrations-schema.md) (source retained) |
| PGDUR-02 | Membership+Invite Postgres adapters; host fail-closed | 🟢 Done (P3 2026-11-27T18:22:09Z) → [pipeline](../epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters/) · pkg-000099 · gate PASS · OPEN=0 · npm test 582 · Soft≠Live · await OP P4 | [capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters.md](capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-02-membership-invite-postgres-adapters.md) (source retained) |
| PGDUR-03 | Persist verified AddressProof | 🟢 Done (P3 2026-11-27T18:33:58Z) → [pipeline](../epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-03-verified-proof-persist/) · pkg-000100 · gate PASS · OPEN=0 · npm test 588 · Soft≠Live · await OP P4 | [capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-03-verified-proof-persist.md](capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-03-verified-proof-persist.md) (source retained) |
| PGDUR-04 | Journals Postgres primary (activity/advance/debt) | 🟢 Done (P3 2026-11-27T18:44:04Z) → [pipeline](../epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary/) · pkg-000101 · gate PASS · OPEN=0 · npm test 594 · Soft≠Live · await OP P4 | [capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md](capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-04-journals-postgres-primary.md) (source retained) |
| PGDUR-05 | Live redeploy + journal evidence honesty | 🟢 Done (P3 2026-11-27T18:51:59Z) → [pipeline](../epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty/) · pkg-000102 · gate PASS · OPEN=0 · Residual · npm 594 · Soft≠Live · await OP P4 | [capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty.md](capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-05-live-redeploy-journal-honesty.md) (source retained) |
| PGDUR-06 | Durable cast path assert (bootstrap+invite+verify-bind) | 🟢 Done (P3 2026-11-27T20:19:13Z) → [pipeline](../epics/EPIC-SCR-CAPY-PGDUR/stories/STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert/) · pkg-000104 · gate PASS · OPEN=0 · Residual OK · npm 607 · Soft≠Live · await OP P4 | [capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md](capybara-postgres-family-identity-and-journals/STORY-SCR-CAPY-PGDUR-06-durable-cast-invite-path-assert.md) (source retained) |

Epic: [EPIC-SCR-CAPY-PGDUR.md](capybara-postgres-family-identity-and-journals/EPIC-SCR-CAPY-PGDUR.md) · pipeline [`../epics/EPIC-SCR-CAPY-PGDUR/`](../epics/EPIC-SCR-CAPY-PGDUR/) · REQ: [`../requirements/12-postgres-family-identity-and-journals.md`](../../requirements/12-postgres-family-identity-and-journals.md) · Arch: [`../architecture/12-postgres-family-identity-and-journals/00-overview.md`](../../architecture/12-postgres-family-identity-and-journals/00-overview.md) · Proposal: [`../analysis/proposal-pgdur-stories-2026-11-27.md`](../../analysis/proposal-pgdur-stories-2026-11-27.md) (**Approved**) · Порядок: `01…06 Done Soft≠Live` · live Residual · ≠ invent Pass · Materialized `2026-11-27T17:47:34Z`

---

## EPIC-SCR-CAPY-JCUT — Live journals Supabase cutover (Target Phase 3)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| JCUT-01 | Store-first journal read + filtered list | 🟢 Done (P3 2026-11-28T09:40:48Z) → [pipeline](../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list/) · pkg-000113 · gate PASS · npm 650 · Soft≠Live · await OP P4 | [capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md](capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-01-store-first-journal-read-filtered-list.md) (source retained) |
| JCUT-02 | Host/CLI/MCP journalStore inject + FailClosed | 🟢 Done (P3 2026-11-28T09:52:46Z) → [pipeline](../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed/) · pkg-000114 · gate PASS · npm 655 · Soft≠Live · residual · await OP P4 | [capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md](capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-02-host-cli-mcp-journalstore-inject-failclosed.md) (source retained) |
| JCUT-03 | Operator NDJSON import idempotent | 🟢 Done (P3 2026-11-28T10:01:45Z) → [pipeline](../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent/) · pkg-000115 · gate PASS · Soft≠Live · residual · await OP P4 | [capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md](capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-03-operator-ndjson-import-idempotent.md) (source retained) |
| JCUT-04 | Journal tables RLS service-role | 🟢 Done (P3 2026-11-28T10:06:52Z) → [pipeline](../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role/) · pkg-000116 · gate PASS · Soft≠Live · residual · await OP P4 | [capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role.md](capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-04-journal-tables-rls-service-role.md) (source retained) |
| JCUT-05 | Live cutover evidence + redeploy | 🟡 Residual (P3 2026-11-28T10:12:55Z) → [pipeline](../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy/) · pkg-000117 · AC-J08 PASS · Live Pass Absent · Soft≠Live · await OP P4 | [capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy.md](capybara-live-journals-supabase-cutover/STORY-SCR-CAPY-JCUT-05-live-cutover-evidence-redeploy.md) (source retained) |
| JCUT-06 | Postgres journal list pagination | 🟢 Done Soft≠Live · P3 re-entry `2026-12-08T17:01:27Z` · [pipeline](../epics/EPIC-SCR-CAPY-JCUT/stories/STORY-SCR-CAPY-JCUT-06-postgres-list-pagination/) · pkg-000122 · P6 t06 SSOT `2026-12-08T17:04:12Z` · Live Pass Absent → JCUT-05 |

Epic: [EPIC-SCR-CAPY-JCUT.md](capybara-live-journals-supabase-cutover/EPIC-SCR-CAPY-JCUT.md) · REQ: [`../requirements/14-live-journals-supabase-cutover.md`](../../requirements/14-live-journals-supabase-cutover.md) · Arch: [`../architecture/14-live-journals-supabase-cutover/00-overview.md`](../../architecture/14-live-journals-supabase-cutover/00-overview.md) · Interview: [`../analysis/zeya888.target-tech-arch-interview-14-live-journals-supabase-cutover-2026-11-28.md`](../../analysis/zeya888.target-tech-arch-interview-14-live-journals-supabase-cutover-2026-11-28.md) · Порядок: `(01 ∥ 03 ∥ 04) → 02 → 05 · 06` · Soft≠Live · Materialized `2026-11-28T09:05:35Z` · JCUT-06 `2026-12-01T14:35:05Z`

---

## EPIC-SCR-CAPY-MCP — MCP family tools + thin Skill (Target Phase 4)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| MCP-01 | Host MCP compose `/mcp` + enable + packaging | 🟢 Done (P3 2026-11-27T21:45:34Z) → [pipeline](../epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging/) · pkg-000106 · gate PASS · OPEN=0 · npm 617 · Soft≠Live · await OP P4 | [capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md](capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-01-host-mcp-compose-enable-packaging.md) (source retained) |
| MCP-02 | DualAuth→RoleGate on tools; parent-only | 🟢 Done (P3 2026-11-27T21:53:33Z) → [pipeline](../epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools/) · pkg-000107 · gate PASS · OPEN=0 · npm 624 · Soft≠Live · await OP P4 | [capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md](capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-02-dualauth-rolegate-parent-tools.md) (source retained) |
| MCP-03 | Tools 0–4 router wrap; 51/52 non-tools | 🟢 Done (P3 2026-11-27T22:00:13Z) → [pipeline](../epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap/) · pkg-000108 · gate PASS · npm 631 · Soft≠Live · await OP P4 | [capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md](capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-03-tools-0-4-router-wrap.md) (source retained) |
| MCP-04 | Debt + advance tools + journals | 🟢 Done (pkg-000109 · P3) → [pipeline](../epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals/) · Soft≠Live | [capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals.md](capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-04-debt-advance-tools-journals.md) (source retained) |
| MCP-05 | CAPY_MODE + confirm_token RAM TTL | 🟢 Done (pkg-000110 · P3 2026-11-27T22:17:33Z) → [pipeline](../epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram/) · gate PASS · Soft≠Live · await OP P4 | [capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram.md](capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-05-mode-confirm-token-ram.md) (source retained) |
| MCP-06 | Thin Skill + Bearer; keys never | 🟢 Done (pkg-000111 · P3 2026-11-27T22:23:42Z) → [pipeline](../epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys/) · gate PASS · Soft≠Live · await OP P4 | [capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys.md](capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-06-thin-skill-bearer-no-keys.md) (source retained) |
| MCP-07 | Live tool Pass honesty Soft≠Live | 🟢 Done (P3 2026-11-28T07:25:03Z) → [pipeline](../epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty/) · pkg-000112 · gate PASS · Residual · Soft≠Live · await OP P4 | [capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty.md](capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-07-live-tool-pass-honesty.md) (source retained) |
| MCP-08 | DualAuth Bearer MCP client (operator) | 🟢 Done Soft≠Live (P3 `2026-12-08T17:09:04Z` · P6 t05 SSOT `2026-12-08T17:12:30Z`) → [pipeline](../epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-08-dualauth-bearer-mcp-client-operator/) · pkg-000136 · gate PASS · P4 audit PASS · Soft≠Live · await OP P7 | [capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-08-dualauth-bearer-mcp-client-operator.md](capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-08-dualauth-bearer-mcp-client-operator.md) (source retained) |
| MCP-09 | Web3 child + pool balance operator SSOT | 🟢 Done Soft≠Live (P3 `2026-12-08T17:15:55Z` · P6 t05 SSOT `2026-12-08T17:18:10Z`) → [pipeline](../epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-09-web3-child-pool-balance-operator-ssot/) · pkg-000137 · gate PASS · P4 audit PASS · Soft≠Live · await OP P7 | [capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-09-web3-child-pool-balance-operator-ssot.md](capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-09-web3-child-pool-balance-operator-ssot.md) (source retained) |
| MCP-10 | Intermediary debt + advance compose | 🟢 Done Soft≠Live (P3 `2026-12-08T17:21:27Z` · P6 t05 SSOT `2026-12-08T17:24:09Z`) → [pipeline](../epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-10-intermediary-debt-advance-compose/) · pkg-000138 · gate PASS · P4 audit PASS · Soft≠Live · await OP P7 | [capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-10-intermediary-debt-advance-compose.md](capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-10-intermediary-debt-advance-compose.md) (source retained) |
| MCP-11 | payout.daily Phase-A preview fence | 🟢 Done Soft≠Live (P3 `2026-12-08T17:27:34Z` · P6 t05 SSOT `2026-12-08T17:30:42Z`) → [pipeline](../epics/EPIC-SCR-CAPY-MCP/stories/STORY-SCR-CAPY-MCP-11-payout-daily-phase-a-preview-fence/) · pkg-000139 · gate PASS · P4 audit PASS · Soft≠Live · await OP P7 | [capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-11-payout-daily-phase-a-preview-fence.md](capybara-mcp-family-tools-and-skill/STORY-SCR-CAPY-MCP-11-payout-daily-phase-a-preview-fence.md) (source retained) |

Epic: [EPIC-SCR-CAPY-MCP.md](capybara-mcp-family-tools-and-skill/EPIC-SCR-CAPY-MCP.md) · REQ: [`../requirements/13-mcp-family-tools-and-skill.md`](../../requirements/13-mcp-family-tools-and-skill.md) · Arch: [`../architecture/13-mcp-family-tools-and-skill/00-overview.md`](../../architecture/13-mcp-family-tools-and-skill/00-overview.md) · Proposal: [`../analysis/proposal-mcp-stories-2026-11-27.md`](../../analysis/proposal-mcp-stories-2026-11-27.md) (**Approved**) · Gaps: [`../analysis/gaps-mcp-operator-family-report-2026-12-04.md`](../../analysis/gaps-mcp-operator-family-report-2026-12-04.md) · Порядок: `01 → 02 → (03 ∥ 06) → 04 → 05 → 07` · gaps `08 → 11` · Locks: `CAPY_MCP_ENABLED=1` · `/mcp` · confirm RAM TTL · Materialized `2026-11-27T21:27:20Z` · wave `2026-12-04T10:30:14Z`

---


## EPIC-SCR-CAPY-MHARD — MCP Live hardening (Target Phase 4 wire)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| MHARD-01 | Confirm Phase A/B wire + read-only carve-out | 🟢 Done (P3 2026-11-28T10:24:33Z) → [pipeline](../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout/) · pkg-000118 · gate PASS · npm 674 Soft≠Live · await OP P4 | [capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md](capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-01-confirm-wire-readonly-carveout.md) (source retained) |
| MHARD-02 | Advance CatalogAlias + stub retire | 🟢 Done (P3 2026-11-28T10:35:38Z) → [pipeline](../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire/) · pkg-000119 · gate PASS · npm 678 Soft≠Live · await OP P4 | [capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md](capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-02-advance-alias-stub-retire.md) (source retained) |
| MHARD-03 | Money config preflight `EMCP_CONFIG_MONEY` | 🟢 Done (P3 2026-11-29T10:22:38Z) → [pipeline](../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money/) · pkg-000120 · gate PASS · npm 683 Soft≠Live · await OP P4 | [capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md](capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-03-money-config-emcp-config-money.md) (source retained) |
| MHARD-04 | Live MCP hardening Pass evidence Soft≠Live | 🟡 Residual (P3 2026-11-29T13:34:42Z) → [pipeline](../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-04-live-pass-evidence-soft-ne-live/) · pkg-000121 · Residual · !=Live · await OP P4 | [capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-04-live-pass-evidence-soft-ne-live.md](capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-04-live-pass-evidence-soft-ne-live.md) (source retained) |
| MHARD-05 | Live debt/advance limits residual honesty | 🟢 Done · P3 `2026-12-08T17:34:42Z` · pkg-000140 · [pipeline](../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-05-live-debt-advance-limits-residual-honesty/) · G-OPS-01 Close (docs) · residual → MHARD-06 Soft≠Live | [capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-05-live-debt-advance-limits-residual-honesty.md](capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-05-live-debt-advance-limits-residual-honesty.md) |
| MHARD-06 | Image bake: limits + family-catalog | 🟢 P7 PASS · wave complete · **pkg-000192** · OPEN **0** · [reaudit](../analysis/reaudit-STORY-SCR-CAPY-MHARD-06-image-bake-limits-and-catalog-2026-12-18.md) · [pipeline](../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-06-image-bake-limits-and-catalog/) · await **OP P8** · ≠ DONE | [capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-06-image-bake-limits-and-catalog.md](capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-06-image-bake-limits-and-catalog.md) |
| MHARD-07 | debt.summary limits read fail-soft | 🟢 P7 PASS · wave complete · **pkg-000194** · [reaudit](../analysis/reaudit-STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft-2026-12-18.md) · await OP P8 · ≠ lifecycle DONE | [capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft.md](capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-07-debt-summary-limits-read-failsoft.md) |
| MHARD-08 | Mock e2e revalidate after bake | 🟢 P7 PASS · wave complete · **pkg-000196** · [reaudit](../analysis/reaudit-STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake-2026-12-18.md) · await OP P8 · ≠ lifecycle DONE | [capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake.md](capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake.md) |
| MHARD-09 | Daily orphan journal residual Soft≠Live | 🟢 Product Done · P7 PASS · P8 `106dc19` `27ac681` · **pkg-000198** · ≠ lifecycle DONE | [capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual.md](capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-09-daily-orphan-journal-residual.md) |
| MHARD-10 | Image bake runtime proof | 🟢 Product Done · P4 PASS · P6 gap CLOSED · **pkg-000200** tip · **pkg-000201** gap none · ≠ lifecycle DONE | [capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof.md](capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-10-image-bake-runtime-proof.md) (source retained) |
| MHARD-11 | Host FS limits/catalog regression | 🟢 Product Done Soft≠Live · P6 gap CLOSED · gate PASS · tip **pkg-000202** | [capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-11-host-fs-limits-catalog-regression.md](capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-11-host-fs-limits-catalog-regression.md) (source retained) |
| MHARD-12 | Local mock MCP e2e execute | 🔵 Execute BLOCKED (E24) Soft≠Live · matrix 43/43 · **pkg-000204** active · P6 gap closed · [pipeline](../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-12-local-mock-mcp-e2e-execute/) · gate BLOCKED | [capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-12-local-mock-mcp-e2e-execute.md](capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-12-local-mock-mcp-e2e-execute.md) (source retained) |
| MHARD-13 | Daily orphan root-cause disposition | 🔵 Todo Soft≠Live · pkg-000205 active `2026-12-19T12:55:18Z` → [pipeline](../tasks/epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-13-daily-orphan-root-cause-disposition/) · gate OPEN · await P2/P3 | [capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-13-daily-orphan-root-cause-disposition.md](capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-13-daily-orphan-root-cause-disposition.md) (source retained) |
| MHARD-14 | payout.daily Phase B persist | 🔵 Todo Soft≠Live · materialize `2026-12-19T14:59:03Z` · pkg Absent · name≠create · depends LPOST-14 | [capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-14-payout-daily-phase-b-persist.md](capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-14-payout-daily-phase-b-persist.md) |
| MHARD-15 | Local mock debt repay journal revalidate | 🟢 Product Done Soft≠Live · P3 gate PASS local · **pkg-000215** | [STORY](capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate.md) · [pipeline](../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-15-local-mock-debt-repay-journal-revalidate/) |
| MHARD-16 | Local mock matrix args + E41 coverage | 🟢 Product Done Soft≠Live · P3 `2026-12-21T13:49:30Z` → [pipeline](../epics/EPIC-SCR-CAPY-MHARD/stories/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage/) · **pkg-000223** · gate PASS · evidence Present · ≠ lifecycle DONE | [STORY](capybara-mcp-live-hardening/STORY-SCR-CAPY-MHARD-16-local-mock-matrix-args-closure-coverage.md) (source retained) |

Epic: [EPIC-SCR-CAPY-MHARD.md](capybara-mcp-live-hardening/EPIC-SCR-CAPY-MHARD.md) · pipeline [`../epics/EPIC-SCR-CAPY-MHARD/`](../epics/EPIC-SCR-CAPY-MHARD/) · REQ: [`../requirements/15-mcp-live-hardening.md`](../../requirements/15-mcp-live-hardening.md) · Arch: [`../architecture/15-mcp-live-hardening/00-overview.md`](../../architecture/15-mcp-live-hardening/00-overview.md) · Nested tech [`../architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md`](../../architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md) · Interview: [`../analysis/zeya888.target-tech-arch-interview-15-mcp-live-hardening-2026-11-28.md`](../../analysis/zeya888.target-tech-arch-interview-15-mcp-live-hardening-2026-11-28.md) · Gaps: [`../analysis/gaps-mcp-operator-family-report-2026-12-04.md`](../../analysis/gaps-mcp-operator-family-report-2026-12-04.md) · Порядок: `(01 ∥ 02 ∥ 03) → 04` · residual docs `05` Soft≠Live · bake `06 → 07 → 08` Soft≠Live · parallel `09` Soft≠Live · runtime close `10 → 11 → 12` Soft≠Live · parallel `13` Soft≠Live · tip pkg-000121 MHARD-04 Residual (no flip) · Materialized pipeline MHARD-04 `2026-11-29T12:33:40Z` · Closed P3 Residual `2026-11-29T13:34:42Z` · wave `2026-12-04T10:30:14Z` · bake wave Soft≠Live `2026-12-18T13:42:55Z` · [QA wave audit](../../analysis/qa-audit-wave-MHARD-06-09-local-mcp-e2e-2026-12-19.md) INCOMPLETE Soft≠Live `2026-12-19T10:58:30Z` · runtime close materialize `2026-12-19T12:17:06Z` · repay-settled follow-on MHARD-15 Todo Soft≠Live `2026-12-21T10:38:51Z`

---

## EPIC-SCR-CAPY-JNORM — Journal normalize + user_id bind + remigration (Target Phase 3 follow-on)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| JNORM-01 | ALTER journal columns + indexes | 🟢 Done Soft≠Live (P3 `2026-12-04T15:42:56Z` · tip pkg-000123 Soft≠Live · Live apply Absent residual) | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md) |
| JNORM-02 | NDJSON remigrate dry-run/apply + remap completeness | 🟢 Done Soft≠Live (P3 `2026-12-05T09:02:32Z` · tip pkg-000124 Soft≠Live · Live remigrate Pass Absent residual → JNORM-05) | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-02-ndjson-remigrate-remap-completeness.md) |
| JNORM-03 | Store/writer `user_id` bind + list filter | 🟢 Done Soft≠Live (P3 `2026-12-05T09:36:16Z` · tip pkg-000125 Soft≠Live · Live MCP Pass Absent residual → JNORM-05) | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-03-store-writer-userid-bind-list-filter.md) |
| JNORM-04 | Legacy payload dual-read retire gate | 🟢 Done Soft≠Live · P8 Soft≠Live · ≠ invent Live Pass Soft≠Live | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire.md) |
| JNORM-05 | Soft≠Live remigrate/normalize evidence honesty | 🟢 Done Soft≠Live (`2026-12-05T10:00:43Z` · pkg-000127 Soft≠Live · Live Pass / evidence path Absent Soft≠Live residual) | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-05-soft-ne-live-evidence-honesty.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-05-soft-ne-live-evidence-honesty.md) |
| JNORM-06 | CLI/MCP Supabase key parity | 🟢 Done Soft≠Live `2026-12-07T11:01:45Z` · ≠ invent Live Pass / REQ-16 Done · P8 uncommitted Soft≠Live | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-06-cli-mcp-supabase-key-parity.md) |
| JNORM-07 | Journal bind from tx address | 🟢 Done Soft≠Live `2026-12-07T16:39:25Z` · P6 F-DOC-01 CLOSED `2026-12-07T16:42:41Z` · pkg **000129** · ≠ invent Live Pass / REQ-16 Done Soft≠Live | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-07-journal-bind-from-tx-address.md) |
| JNORM-08 | Remigrate mapper amounts / timestamps / tx | 🟢 Done Soft≠Live `2026-12-08T14:20:59Z` · tip **pkg-000130** Soft≠Live · Live Pass Absent Soft≠Live · G-MAP-01…03 Soft≠Live · ≠ invent Live Pass / REQ-16 Done Soft≠Live | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-08-remigrate-mapper-amounts-timestamps-tx.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-08-remigrate-mapper-amounts-timestamps-tx.md) |
| JNORM-09 | Attrs residual population | 🟢 Done Soft≠Live · P3 `2026-12-08T14:28:06Z` Soft≠Live · tip **pkg-000131** Soft≠Live · Live Pass Absent Soft≠Live · ≠ invent Live Pass Soft≠Live | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-09-attrs-residual-population.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-09-attrs-residual-population.md) |
| JNORM-10 | Payload nullable + columns-primary write | 🟢 Done Soft≠Live · P3 `2026-12-08T14:35:46Z` Soft≠Live · tip **pkg-000132** Soft≠Live · Live Pass Absent Soft≠Live · DROP Done Absent Soft≠Live · ≠ invent Live Pass Soft≠Live | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-10-payload-nullable-columns-primary-write.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-10-payload-nullable-columns-primary-write.md) |
| JNORM-11 | List / projections columns-primary | 🟢 Done Soft≠Live · P3 `2026-12-08T14:43:29Z` Soft≠Live · P6 t05 F-DOC-01 CLOSED Soft≠Live · tip **pkg-000133** Soft≠Live · OPEN TASKED empty Soft≠Live · Live Pass Absent Soft≠Live · ≠ invent Live Pass Soft≠Live · → [pipeline](../epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-11-list-projections-columns-primary/) Soft≠Live | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-11-list-projections-columns-primary.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-11-list-projections-columns-primary.md) |
| JNORM-12 | Residual unbound activity bind | 🟢 Done Soft≠Live · P3 `2026-12-08T15:04:20Z` Soft≠Live · tip **pkg-000134** Soft≠Live · Live Pass Absent Soft≠Live · residual **743** Accept Soft≠Live · ≠ invent Live Pass Soft≠Live · → [pipeline](../epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-12-residual-unbound-activity-bind/) Soft≠Live | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-12-residual-unbound-activity-bind.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-12-residual-unbound-activity-bind.md) |
| JNORM-13 | Child ledger view + payload DROP gate | 🟢 Done Soft≠Live · P3 `2026-12-08T15:25:54Z` Soft≠Live · tip **pkg-000135** Soft≠Live · Live view apply Pass Absent Soft≠Live · DROP Absent Soft≠Live · → [pipeline](../epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-13-child-ledger-view-and-payload-drop-gate/) Soft≠Live | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-13-child-ledger-view-and-payload-drop-gate.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-13-child-ledger-view-and-payload-drop-gate.md) |
| JNORM-14 | PG payload JSON → empty columns backfill | 🟢 Done · P3/P4 · P6 gap closed `2026-12-09T17:32:32Z` · pkg-000141 · [pipeline](../epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-14-pg-payload-columns-backfill/) · gate PASS · [p5 decision](run-reports/p5-jnorm14-gap-decision-20261209.md) Soft≠Live | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-14-pg-payload-columns-backfill.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-14-pg-payload-columns-backfill.md) |
| JNORM-15 | Writers columns-primary · stop blob on append | 🟢 Done Soft≠Live · P3 `2026-12-09T17:41:53Z` · P6 gap follow-up `2026-12-09T17:48:04Z` Soft≠Live · tip **pkg-000142** · → [pipeline](../epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-15-writers-columns-primary-stop-blob/) · gate PASS · OPEN TASKED empty Soft≠Live · ≠ invent Live Pass Soft≠Live | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-15-writers-columns-primary-stop-blob.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-15-writers-columns-primary-stop-blob.md) |
| JNORM-16 | List / filter column-only · no payload | 🟢 Done Soft≠Live · P3 `2026-12-09T17:54:50Z` · **P4 PASS** `2026-12-09T17:56:15Z` · tip **pkg-000143** · gate PASS · JNORM-16 **8** passing Soft≠Live · backlog §Verified synced P6 t06 Soft≠Live · Live list filter Pass Absent Soft≠Live · ≠ invent Live Pass Soft≠Live | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-16-list-filter-column-only-no-payload.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-16-list-filter-column-only-no-payload.md) |
| JNORM-17 | Payload null strip + DROP OP gate | 🟢 Done Soft≠Live · P3 `2026-12-09T18:08:53Z` · P6 gap wave `2026-12-09T18:16:33Z` · tip **pkg-000144** · gate PASS · JNORM-17 **9** tests Soft≠Live · OPEN TASKED **0** · Live strip/DROP Absent Soft≠Live · ≠ invent DROP Done Soft≠Live | [capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-17-payload-null-strip-and-drop-gate.md](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-17-payload-null-strip-and-drop-gate.md) · [pipeline](../epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-17-payload-null-strip-and-drop-gate/) |
| JNORM-18 | Attrs jsonb → attribute rows table | 🟢 Done Soft≠Live · P3 + P6 gap `2026-12-09T18:31:11Z` · tip **pkg-000145** immutable · gate PASS · JNORM-18 **9** tests Soft≠Live · P4 FAIL gaps closed · Live DROP attrs Absent Soft≠Live | [backlog](capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-18-attrs-jsonb-to-attribute-rows.md) · [pipeline](../epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-18-attrs-jsonb-to-attribute-rows/) · [P6 run-summary](../run-reports/run-summary-20261209-1831-capy-jnorm18-audit-followup.md) |

Epic: [EPIC-SCR-CAPY-JNORM.md](capybara-journal-normalize-user-bind-remigration/EPIC-SCR-CAPY-JNORM.md) · REQ: [`../../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../../requirements/16-journal-normalized-columns-user-bind-remigration.md) · Arch: [`../../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md`](../../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md) · Interview: [`../../analysis/zeya888.target-tech-arch-interview-16-journal-normalized-columns-user-bind-remigration-2026-12-04.md`](../../analysis/zeya888.target-tech-arch-interview-16-journal-normalized-columns-user-bind-remigration-2026-12-04.md) · Gaps: [`../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md`](../../analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md) · Plan Soft≠Live: [`../run-reports/plan-jnorm-payload-retire-progress-2026-12-09.md`](../run-reports/plan-jnorm-payload-retire-progress-2026-12-09.md) Soft≠Live · VAL Soft≠Live: [`../../analysis/validate-jnorm-14-16-payload-retire-readiness-2026-12-09.md`](../../analysis/validate-jnorm-14-16-payload-retire-readiness-2026-12-09.md) Soft≠Live · Порядок: `01 → (02 ∥ 03) → 04 → 05` · wire `06 → 07` Soft≠Live · view gaps `08 → 09 → (10 ∥ 12) → 11 → 13` Soft≠Live · payload retire Soft≠Live `14 → 15 → 16 → 18 → 17` Soft≠Live · hard fail unmapped · Materialized `2026-12-04T15:27:16Z` · wire `2026-12-06T12:40:50Z` · 08…13 `2026-12-08T11:14:34Z` Soft≠Live · 14…18 Soft≠Live `2026-12-09T16:44:40Z` Soft≠Live

---

## EPIC-SCR-CAPY-LPOST — Проводки и документы выплат (Target Phase 3)

Файл эпика не создан. Истории — backlog Todo.

| Key | Title | Status | Path |
|-----|-------|--------|------|
| LPOST-01 | Пустые таблицы проводок и документов | 🔵 Todo · P1.3 `2026-12-10T16:13:57Z` · tip **pkg-000146** · gate OPEN | [backlog](capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-01-empty-ledger-tables.md) · [pipeline](../epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-01-empty-ledger-tables/) |
| LPOST-02 | Правила разбора JSON в строки | 🔵 Todo | [capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-02-json-mapper-rules.md](capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-02-json-mapper-rules.md) |
| LPOST-03 | Сухой прогон и запись переноса | 🔵 Todo | [capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-03-migrate-cli-dry-run-apply.md](capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-03-migrate-cli-dry-run-apply.md) |
| LPOST-04 | Действия пишут проводку и документы | 🟢 Done Soft≠Live | [capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-04-writers-posting-documents.md](capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-04-writers-posting-documents.md) |
| LPOST-05 | `v_child_ledger_columns` читает проводки | 🟢 Done · P6 SSOT `2026-12-10` Soft≠Live | [capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-05-child-ledger-view.md](capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-05-child-ledger-view.md) |
| LPOST-06 | Удаление трёх журналов отдельной командой | 🟡 P6 follow-up Done Soft≠Live | [capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-06-drop-old-journals-gate.md](capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-06-drop-old-journals-gate.md) |
| LPOST-07 | Запись только в новые таблицы | 🟢 P7 PASS Soft≠Live · **pkg-000152** immutable · await OP P8 | [backlog](capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-07-writes-new-tables-only.md) · [pipeline](../epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-07-writes-new-tables-only/) |
| LPOST-08 | Чтение только из новых таблиц | 🟡 P4 FAIL · P5 `run_mode=capylpost08_dec11_audit_followup` · t06–t08 | [backlog](capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-08-reads-new-tables-only.md) · [pipeline](../epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-08-reads-new-tables-only/) |
| LPOST-14 | Daily payout persist plan | 🔵 P1 APPLY `2026-12-19T15:05:42Z` · **pkg-000208** active · pipeline · await P2 · feeds MHARD-14 | [STORY](capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-14-daily-payout-persist-plan.md) · [pipeline](../epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-14-daily-payout-persist-plan/) |
| LPOST-15 | repay-settled amount and kind roundtrip | 🟢 Product Done Soft≠Live · P3 gate PASS unit · **pkg-000213** · feeds MHARD-15 | [STORY](capybara-ledger-postings-and-documents/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip.md) · [pipeline](../epics/EPIC-SCR-CAPY-LPOST/stories/STORY-SCR-CAPY-LPOST-15-repay-settled-amount-kind-roundtrip/) |

Пакет: [INDEX.md](capybara-ledger-postings-and-documents/INDEX.md) · REQ: [`../../requirements/17-ledger-postings-and-documents.md`](../../requirements/17-ledger-postings-and-documents.md) · Arch: [`../../architecture/17-ledger-postings-and-documents/00-overview.md`](../../architecture/17-ledger-postings-and-documents/00-overview.md) · Interview: [`../../analysis/zeya888.target-tech-arch-interview-17-ledger-postings-and-documents-2026-12-10.md`](../../analysis/zeya888.target-tech-arch-interview-17-ledger-postings-and-documents-2026-12-10.md) · Порядок: `01 ∥ 02` → `03 ∥ 04` → `05` → `06` · persist follow-on LPOST-14 Todo Soft≠Live `2026-12-19T14:59:03Z` · repay-settled follow-on LPOST-15 Todo Soft≠Live `2026-12-21T10:38:51Z` · Materialized `2026-12-10T15:40:12Z` · имя представления `v_child_ledger_columns` сохраняется

---

## EPIC-SCR-CAPY-SOA — Parent SOA + statement MCP + journal tails (Target Phase 4)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| SOA-01 | Shared SOA services DI + mapping store compose | 🟢 P6 gap Done `2026-12-12T16:16:45Z` · gate PASS · P4 PASS Soft≠Live | OPEN TASKED **0** · WAIVED F-COV-01 · F-INFO-01 · await **P7** |
| SOA-02 | Parent statement MCP tool `statement.report` | 🟢 P6 gap Done `2026-12-12T16:33:15Z` · gate PASS · OPEN TASKED **0** (WAIVED F-INFO-01) | backlog + [pipeline](../epics/EPIC-SCR-CAPY-SOA/stories/STORY-SCR-CAPY-SOA-02-parent-statement-mcp-tool/) · [p5 decision](../run-reports/p5-soa02-gap-decision-20261212.md) · await **P7** |
| SOA-03 | CLI + MCP facades through shared services | 🟢 P6 gap Done `2026-12-12T16:40:47Z` · gate PASS · **7** grep SOA-03 Soft≠Live | backlog + [pipeline](../epics/EPIC-SCR-CAPY-SOA/stories/STORY-SCR-CAPY-SOA-03-cli-mcp-shared-facades/) · TASKED gaps closed · await **P7** |
| SOA-04 | Legacy journal / NDJSON SoT tail removal | 🟢 P7 PASS `2026-12-12T16:50:27Z` · INDEX sync P6 r2 `2026-12-12T16:52:38Z` Soft≠Live | backlog + [pipeline](../epics/EPIC-SCR-CAPY-SOA/stories/STORY-SCR-CAPY-SOA-04-legacy-journal-ndjson-tail-removal/) · gate PASS · **7** grep · OPEN TASKED **0** · WAIVED F-COV-01/03 · F-INFO-01 · await **P8** |

Epic: [EPIC-SCR-CAPY-SOA.md](capybara-parent-soa-statement-wave/EPIC-SCR-CAPY-SOA.md) · REQ: [`../../requirements/18-parent-soa-statement-wave.md`](../../requirements/18-parent-soa-statement-wave.md) · Arch: [`../../architecture/18-parent-soa-statement-wave/00-overview.md`](../../architecture/18-parent-soa-statement-wave/00-overview.md) · Interview: [`../../analysis/zeya888.target-tech-arch-interview-18-parent-soa-statement-wave-2026-12-12.md`](../../analysis/zeya888.target-tech-arch-interview-18-parent-soa-statement-wave-2026-12-12.md) · Порядок: `01 → 02 → 03 → 04` · Locks: tool **`statement.report`** · thin CLI statement in SOA-03 · Soft≠Live · Materialized `2026-12-12T15:54:55Z`

---

## EPIC-SCR-CAPY-MSOA — Parent money/debt/advance SOA strangler (Target Phase 4)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| SOA-05 | Debt+advance read → shared SOA | 🟡 P4 PASS · P6 gap Soft≠Live | backlog + [pipeline](../epics/EPIC-SCR-CAPY-MSOA/stories/STORY-SCR-CAPY-SOA-05-debt-advance-read-soa/) · gate PASS product · [audit](../analysis/audit-STORY-SCR-CAPY-SOA-05-debt-advance-read-soa-2026-12-13.md) · ≠ story DONE |
| SOA-06 | Debt+advance mutate → shared SOA | 🟡 P6 gap Done Soft≠Live | backlog + [pipeline](../epics/EPIC-SCR-CAPY-MSOA/stories/STORY-SCR-CAPY-SOA-06-debt-advance-mutate-soa/) · gate PASS · **8** grep · [audit](../analysis/audit-STORY-SCR-CAPY-SOA-06-debt-advance-mutate-soa-2026-12-13.md) · await **P7** · ≠ story DONE |
| SOA-07 | Money daily/charge/activity → shared SOA | 🟡 P6 gap Done Soft≠Live | backlog + [pipeline](../epics/EPIC-SCR-CAPY-MSOA/stories/STORY-SCR-CAPY-SOA-07-money-daily-charge-activity-soa/) · gate PASS · **8** grep · await **P7** · ≠ story DONE |
| SOA-08 | `capy.sweep` → shared SOA | 🟢 P6 gap Done · wave complete | [pipeline story](../epics/EPIC-SCR-CAPY-MSOA/stories/STORY-SCR-CAPY-SOA-08-capy-sweep-soa/STORY-SCR-CAPY-SOA-08-capy-sweep-soa.md) · [backlog](capybara-parent-money-journal-soa-strangler/STORY-SCR-CAPY-SOA-08-capy-sweep-soa.md) |
| SOA-09 | Retire dual Action ctors + AC honesty | 🟢 P6 gap Done Soft≠Live | backlog + [pipeline](../epics/EPIC-SCR-CAPY-MSOA/stories/STORY-SCR-CAPY-SOA-09-retire-dual-ctors-honesty/) · gate PASS · OPEN **0** · await **OP P7** · ≠ story DONE |

Epic: [EPIC-SCR-CAPY-MSOA.md](capybara-parent-money-journal-soa-strangler/EPIC-SCR-CAPY-MSOA.md) · REQ: [`../../requirements/19-parent-money-journal-soa-strangler.md`](../../requirements/19-parent-money-journal-soa-strangler.md) · Arch: [`../../architecture/19-parent-money-journal-soa-strangler/00-overview.md`](../../architecture/19-parent-money-journal-soa-strangler/00-overview.md) · Interview: [`../../analysis/zeya888.target-tech-arch-interview-19-parent-money-journal-soa-strangler-2026-12-13.md`](../../analysis/zeya888.target-tech-arch-interview-19-parent-money-journal-soa-strangler-2026-12-13.md) · Порядок: `05 → 06 → 07 → 08 → 09` · Soft≠Live · Materialized `2026-12-13T15:06:58Z`

---

## EPIC-SCR-CAPY-DMRG — Parent SOA domain merge (Target Phase 4)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| SOA-10 | Debt family orchestrator (merge, не wrap) | 🟢 P4 PASS · P6 gap closed Soft≠Live | backlog + [pipeline](../epics/EPIC-SCR-CAPY-DMRG/stories/STORY-SCR-CAPY-SOA-10-debt-family-orchestrator/) · gate PASS · **pkg-000167** · await **OP P7** · ≠ DONE |
| SOA-11 | Advance family orchestrator (merge, не wrap) | 🟢 P4 PASS · P6 gap closed Soft≠Live | backlog + [pipeline](../epics/EPIC-SCR-CAPY-DMRG/stories/STORY-SCR-CAPY-SOA-11-advance-family-orchestrator/) · gate PASS · **pkg-000169** · **pkg-000170** gap `activation: none` · await **OP P7** · ≠ DONE |
| SOA-12 | Daily / charge / activity orchestrators | 🟢 Product Done Soft≠Live | backlog + [pipeline](../epics/EPIC-SCR-CAPY-DMRG/stories/STORY-SCR-CAPY-SOA-12-money-family-orchestrators/) · gate PASS · **pkg-000171** `activation: none` · P8 SHAs · ≠ lifecycle DONE |
| SOA-13 | Sweep family orchestrator | 🟢 P7 PASS · wave complete | backlog + [pipeline](../epics/EPIC-SCR-CAPY-DMRG/stories/STORY-SCR-CAPY-SOA-13-sweep-family-orchestrator/) · **pkg-000173** · [reaudit](../analysis/reaudit-STORY-SCR-CAPY-SOA-13-sweep-family-orchestrator-2026-12-13.md) · await **OP P8** · ≠ DONE |
| SOA-14 | Domain merge honesty + trust + no-regress | 🟢 Product Done Soft≠Live | backlog + [pipeline](../epics/EPIC-SCR-CAPY-DMRG/stories/STORY-SCR-CAPY-SOA-14-domain-merge-honesty/) · P8 `28386e8` `d3e6ce4` `91d67e9` · [reaudit](../analysis/reaudit-STORY-SCR-CAPY-SOA-14-domain-merge-honesty-2026-12-13.md) · DMRG queue exhausted · ≠ lifecycle DONE |

Epic: [backlog](capybara-parent-soa-domain-merge/EPIC-SCR-CAPY-DMRG.md) · [pipeline](../epics/EPIC-SCR-CAPY-DMRG/EPIC-SCR-CAPY-DMRG.md) · REQ: [`../../requirements/20-parent-soa-domain-merge.md`](../../requirements/20-parent-soa-domain-merge.md) · Arch: [`../../architecture/20-parent-soa-domain-merge/00-overview.md`](../../architecture/20-parent-soa-domain-merge/00-overview.md) · Interview: [`../../analysis/zeya888.target-tech-arch-interview-20-parent-soa-domain-merge-2026-12-13.md`](../../analysis/zeya888.target-tech-arch-interview-20-parent-soa-domain-merge-2026-12-13.md) · Порядок: `10 → 11 → 12 → 13 → 14` · Soft≠Live · Materialized `2026-12-13T18:52:19Z` · pipeline SOA-10 P1.3 `2026-12-13T19:00:00Z` · SOA-11 P1.3 `2026-12-13T19:12:14Z` · SOA-12 P1.3 `2026-12-13T19:21:28Z` · SOA-13 P1.3 `2026-12-13T19:31:52Z` · SOA-14 P1.3 `2026-12-13T19:39:56Z`

---

## EPIC-SCR-CAPY-HYGN — Parent SOA domain hygiene (Target Phase 4)

| Key | Title | Status | Path |
|-----|-------|--------|------|
| SOA-15 | Layer invert: formatAmountHuman in soa (H7) | 🟢 Product Done Soft≠Live | backlog + [pipeline](../epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-15-format-amount-human-soa/) · P8 `668ad09` `6397bce` `8714a28` · ≠ lifecycle DONE |
| SOA-16 | F-ARCH-02 retire: activity → advance orch (H4) | 🟢 Product Done Soft≠Live | backlog + [pipeline](../epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-16-activity-advance-orchestrator-api/) · P8 `098b907` `51e7b23` `3167d84` · **6** grep · ≠ lifecycle DONE |
| SOA-17 | Env-shim retire: command-first (H1) | 🟢 Product Done Soft≠Live | [pipeline](../epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-17-command-first-debt-advance/) · P8 `4c9676a` `c44c53b` `9dcdcbd` · **6** grep · ≠ lifecycle DONE |
| SOA-18 | Single SoT; demote NDJSON (H3) | 🟢 Product Done Soft≠Live | [pipeline](../epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-18-journal-sot-demote-ndjson/) · P8 `a685d1f` `ab2e54a` `9d228cd` · **11** grep · ≠ lifecycle DONE |
| SOA-19 | Dual-plane confirm + reality (H2) | 🟢 P7 PASS · wave complete | [reaudit](../analysis/reaudit-STORY-SCR-CAPY-SOA-19-confirm-dual-plane-reality-2026-12-18.md) · OPEN **0** · await **OP P8** · ≠ DONE |
| SOA-20 | Gated entry Soft guard (H6) | 🟢 Product Done Soft≠Live | P8 `0b61c26` `cba922f` `0197a7f` · **10** grep · **pkg-000189** gap none · ≠ lifecycle DONE |
| SOA-21 | God-class split debt/advance (H5) | 🟢 Product Done Soft≠Live | P8 `8a44d32` `86f655e` `3b31d63` · **8** grep · HYGN **15…21** complete · ≠ lifecycle DONE |
| SOA-22 | FromEnv maps CAPYBARA_DEBT_* sanction/fine/operation keys | 🟢 Product Done Soft≠Live (unit) · P7 PASS OPEN **0** · P8 gap closed `2026-12-21T13:10:09Z` · ≠ lifecycle DONE | backlog + [pipeline](../epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys/) · **pkg-000218** · **9** mocha |

Epic: [backlog](capybara-parent-soa-domain-hygiene/EPIC-SCR-CAPY-HYGN.md) · [pipeline](../epics/EPIC-SCR-CAPY-HYGN/EPIC-SCR-CAPY-HYGN.md) · REQ: [`../../requirements/21-parent-soa-domain-hygiene.md`](../../requirements/21-parent-soa-domain-hygiene.md) · Arch: [`../../architecture/21-parent-soa-domain-hygiene/00-overview.md`](../../architecture/21-parent-soa-domain-hygiene/00-overview.md) · Interview: [`../../analysis/zeya888.target-tech-arch-interview-21-parent-soa-domain-hygiene-2026-12-14.md`](../../analysis/zeya888.target-tech-arch-interview-21-parent-soa-domain-hygiene-2026-12-14.md) · Порядок: `15 → 16 → 17 → 18 → 19 → 20 → 21` · follow-on `22` · SOA-22 P8 · Materialized `2026-12-14T12:25:18Z` · pipeline SOA-15 P1.3 `2026-12-14T12:56:25Z` · SOA-22 pipeline P1 `2026-12-21T12:59:43Z`

---

## Related docs

- [ROADMAP.md](ROADMAP.md) — Target State phases 0–5 (current SSOT)
- [ROADMAP-archive-2026-10-legacy-68-stories.md](ROADMAP-archive-2026-10-legacy-68-stories.md) — legacy 68-story archive
- [VALIDATION-MINT-01-04-2026-10-12](capybara-mint/VALIDATION-MINT-01-04-2026-10-12.md)
- [gap-capy-mint-frontend-vs-target-2026-10-12](../../analysis/gap-capy-mint-frontend-vs-target-2026-10-12.md)
- [concept-activity-payouts-family-catalog](../../analysis/concept-activity-payouts-family-catalog-2026-09-28.md)
- [audit-backlog-vs-migration-plan](../../analysis/audit-backlog-vs-migration-plan-2026-07-07.md)
- [plan-migration-scripts-to-capybara](../../analysis/plan-migration-scripts-to-capybara-2026-07-07.md)
- [UX mockups](UX/mockups/)

**Intake source:** [`scripts/docs/runtime-infrastructure/`](../../../scripts/docs/runtime-infrastructure/README.md)

**Tooling backlog** (`STORY-SCR-WFCONSOLE-*`) — профиль `scripts`, не capybara.
