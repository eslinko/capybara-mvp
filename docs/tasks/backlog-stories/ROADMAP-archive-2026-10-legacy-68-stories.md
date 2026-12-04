# Capybara Roadmap — ARCHIVE (legacy 68 stories)

> **Status:** historical / **superseded** as of `2026-11-19T19:28:31Z`.  
> **Do not use** for new Target State waves.  
> **Current SSOT:** [`ROADMAP.md`](ROADMAP.md) (Target State phases 0–5).  
> Preserved for audit of the old Express/Mongo/CAPYUI operational table.

# Capybara Roadmap (legacy snapshot)

**Updated:** 2026-10-26  
**Overall:** `[█░░░░░░░░░░░░░░░░░░░] 4/68 (6%)`  
**Last validated:** MINT-01..04 (re-verify [VALIDATION-MINT-01-04](capybara-mint/VALIDATION-MINT-01-04-2026-10-12.md); UX status/terminal gap → MINT-05/06)  
**Active story:** DEBT-01 (backlog materialized; await P1.3)

| Phase | Runner | Done | Total | Gate |
|-------|--------|------|-------|------|
| A Migration+Doc | `[░░░░░░░░░░] 0/11` | 0 | 11 | 113 tests + shim CLI |
| B Core+Server | `[░░░░░░░░░░] 0/13` | 0 | 13 | ProductAction E2E mock |
| C UI | `[░░░░░░░░░░] 0/7` | 0 | 7 | mockup-02..05 smoke |
| D Mongo | `[░░░░░░░░░░] 0/6` | 0 | 6 | readonly journal parity |
| E Activity+Payouts | `[░░░░░░░░░░] 0/4` | 0 | 4 | action 4 mock + catalog |
| F Mint UI | `[███████░░░] 4/6` | 4 | 6 | mint wired; matrix terminal pending |
| G Token contract CLI | `[░░░░░░░░░░] 0/5` | 0 | 5 | actions 51/52 mock + journal |
| H Multi-EVM network | `[░░░░░░░░░░] 0/6` | 0 | 6 | interview + env switch any EVM |
| I Reconcile journal-trust | `[░░░░░░░░░░] 0/4` | 0 | 4 | journal actual without blockscan |
| J Child debt accounting | `[░░░░░░░░░░] 0/6` | 0 | 6 | REQ-01 debt CLI + journal |

**SSOT:** этот файл — operational progress tracker. Обновлять **только** после прохождения Validation Gate story.  
**План:** [audit §12](../../analysis/audit-backlog-vs-migration-plan-2026-07-07.md) · **Index:** [INDEX.md](INDEX.md)

---

## Протокол актуализации бегунка

1. Все AC story отмечены `[x]`.
2. Automated gate пройден (см. Validation Gate в файле story).
3. Story Status → `🟢 Done`; строка ниже → `🟢 validated`, дата в `Validated`.
4. Пересчитать runners: `filled = round(done/total * 10)` символов `█`, остальное `░`.
5. Sync [INDEX.md](INDEX.md).

**Правило:** `🟡 in_progress` не двигает runner. Только `🟢 validated` увеличивает Done.

---

## Stories

| # | Key | Phase | Pkg | Status | Depends | Mockup/Ref | Validation | Validated |
|---|-----|-------|-----|--------|---------|------------|------------|-----------|
| 1 | [DOC-01](capybara-doc/STORY-SCR-CAPY-DOC-01-sync-capybara-epic-status.md) | A | doc | ⬜ backlog | — | — | doc review | — |
| 2 | [MIG-01](capybara-mig/STORY-SCR-CAPY-MIG-01-monorepo-scaffold.md) | A | mig | ⬜ backlog | — | [plan §4.1](../../analysis/plan-migration-scripts-to-capybara-2026-07-07.md) | `npm test` scaffold | — |
| 3 | [MIG-02](capybara-mig/STORY-SCR-CAPY-MIG-02-move-core-sources.md) | A | mig | ⬜ backlog | MIG-01 | plan §4.2 | grep no scripts refs | — |
| 4 | [MIG-03](capybara-mig/STORY-SCR-CAPY-MIG-03-paths-ssot.md) | A | mig | ⬜ backlog | MIG-02 | plan §4.3 | env + logs paths | — |
| 5 | [MIG-04](capybara-mig/STORY-SCR-CAPY-MIG-04-move-tests.md) | A | mig | ⬜ backlog | MIG-03 | plan §2.4 | 113 passing | — |
| 6 | [MIG-05](capybara-mig/STORY-SCR-CAPY-MIG-05-cli-shim.md) | A | mig | ⬜ backlog | MIG-04 | plan §3 | action 0 via shim | — |
| 7 | [MIG-06](capybara-mig/STORY-SCR-CAPY-MIG-06-cleanup.md) | A | mig | ⬜ backlog | MIG-05 | plan §4 | rg clean | — |
| 8 | [DOC-02](capybara-doc/STORY-SCR-CAPY-DOC-02-move-runtime-docs.md) | A | doc | ⬜ backlog | MIG-03 | — | links resolve | — |
| 9 | [DOC-03](capybara-doc/STORY-SCR-CAPY-DOC-03-relocate-analysis.md) | A | doc | ⬜ backlog | — | — | paths exist | — |
| 10 | [DOC-04](capybara-doc/STORY-SCR-CAPY-DOC-04-ux-readme-canonical.md) | A | doc | ⬜ backlog | — | UX | canonical mockup-04 | — |
| 11 | [DOC-05](capybara-doc/STORY-SCR-CAPY-DOC-05-index-roadmap.md) | A | doc | ⬜ backlog | MIG-06 | — | INDEX synced | — |
| 12 | [CAPY-06](capybara-core/STORY-SCR-CAPY-06-journal-v2-schema.md) | B | core | ⬜ backlog | MIG-04 | [mockup-03](../UX/mockups/mockup-03-capybara-ui-log-viewer.md) | unit tests | — |
| 13 | [CAPY-12](capybara-core/STORY-SCR-CAPY-12-action-context-refactor.md) | B | core | ⬜ backlog | CAPY-06 | [mockup-05](../UX/mockups/mockup-05-capybara-ui-confirm-modal.md) | CLI + params tests | — |
| 14 | [CAPY-07](capybara-core/STORY-SCR-CAPY-07-exchange-to-fiat.md) | B | core | ⬜ backlog | CAPY-12 | mockup-04 §8 | mock E2E | — |
| 15 | [CAPY-08](capybara-core/STORY-SCR-CAPY-08-payment-split.md) | B | core | ⬜ backlog | CAPY-12 | mockup-04 §9 | group_id journal | — |
| 16 | [CAPY-09](capybara-core/STORY-SCR-CAPY-09-daily-payment-preview.md) | B | core | ⬜ backlog | CAPY-12 | mockup-04 §10 | preview unit tests | — |
| 17 | [CAPY-10](capybara-core/STORY-SCR-CAPY-10-pay-entrega.md) | B | core | ⬜ backlog | CAPY-12 | mockup-04 §11 | mock E2E | — |
| 18 | [CAPY-11](capybara-core/STORY-SCR-CAPY-11-abstract-payment.md) | B | core | ⬜ backlog | CAPY-12 | mockup-04 §12 | reward/charge | — |
| 19 | [CAPY-13](capybara-core/STORY-SCR-CAPY-13-dashboard-read-service.md) | B | core | ⬜ backlog | CAPY-06 | [mockup-02](../UX/mockups/mockup-02-capybara-ui-app-shell.md) | balances API | — |
| 20 | [SRV-01](capybara-server/STORY-SCR-CAPY-SRV-01-server-scaffold.md) | B | server | ⬜ backlog | MIG-01 | plan §6 | express starts | — |
| 21 | [SRV-02](capybara-server/STORY-SCR-CAPY-SRV-02-api-health.md) | B | server | ⬜ backlog | SRV-01, MIG-05 | mockup-02 | curl /api/health | — |
| 22 | [SRV-03](capybara-server/STORY-SCR-CAPY-SRV-03-api-logs.md) | B | server | ⬜ backlog | SRV-01, CAPY-06 | mockup-03 | GET /api/logs | — |
| 23 | [SRV-04](capybara-server/STORY-SCR-CAPY-SRV-04-product-actions-api.md) | B | server | ⬜ backlog | SRV-01, CAPY-12,07–11 | mockup-04 | POST product-actions | — |
| 24 | [SRV-05](capybara-server/STORY-SCR-CAPY-SRV-05-api-dashboard.md) | B | server | ⬜ backlog | SRV-02, CAPY-13 | mockup-02 | GET /api/dashboard | — |
| 25 | [CAPYUI-00](capybara-ui/STORY-SCR-CAPYUI-00-app-skeleton-and-design-system.md) | C | ui | ⬜ backlog | SRV-01, SRV-02 | mockup-00,02 | build web | — |
| 26 | [CAPYUI-05](capybara-ui/STORY-SCR-CAPYUI-05-i18n-scaffold.md) | C | ui | ⬜ backlog | CAPYUI-00 | mockup-02 | EN+RU switch | — |
| 27 | [CAPYUI-03](capybara-ui/STORY-SCR-CAPYUI-03-dashboard.md) | C | ui | ⬜ backlog | SRV-05, CAPYUI-00 | mockup-02,02a | dashboard smoke | — |
| 28 | [CAPYUI-01](capybara-ui/STORY-SCR-CAPYUI-01-log-viewer.md) | C | ui | ⬜ backlog | SRV-03, CAPYUI-00 | mockup-03 | journal filters | — |
| 29 | [CAPYUI-02a](capybara-ui/STORY-SCR-CAPYUI-02a-actions-forms.md) | C | ui | ⬜ backlog | CAPYUI-00, CAPYUI-05 | mockup-04 | 5 forms | — |
| 30 | [CAPYUI-02b](capybara-ui/STORY-SCR-CAPYUI-02b-actions-submit-flow.md) | C | ui | ⬜ backlog | CAPYUI-02a, SRV-04 | mockup-04 | submit mock | — |
| 31 | [CAPYUI-04](capybara-ui/STORY-SCR-CAPYUI-04-confirm-dialog.md) | C | ui | ⬜ backlog | CAPYUI-02b | mockup-05 | confirm dialog | — |
| 32 | [MDB-01](capybara-data/STORY-SCR-CAPY-MDB-01-mongo-schema.md) | D | data | ⬜ backlog | CAPY-06 | mockup-03 | schema + indexes | — |
| 33 | [MDB-02](capybara-data/STORY-SCR-CAPY-MDB-02-dual-write.md) | D | data | ⬜ backlog | MDB-01 | plan §8.3 | dual-write tests | — |
| 34 | [MDB-03](capybara-data/STORY-SCR-CAPY-MDB-03-backfill-script.md) | D | data | ⬜ backlog | MDB-01 | plan §8.3 | backfill idempotent | — |
| 35 | [MDB-04](capybara-data/STORY-SCR-CAPY-MDB-04-mongo-primary-read.md) | D | data | ⬜ backlog | MDB-02, SRV-03 | mockup-03 | logs from Mongo | — |
| 36 | [MDB-05](capybara-data/STORY-SCR-CAPY-MDB-05-sync-job.md) | D | data | ⬜ backlog | MDB-04 | mockup-03 | cloud sync | — |
| 37 | [MDB-06](capybara-data/STORY-SCR-CAPY-MDB-06-readonly-validation.md) | D | data | ⬜ backlog | MDB-05, CAPYUI-01 | mockup-03 | parity test | — |
| 38 | [ACT-01](capybara-act/STORY-SCR-CAPY-ACT-01-family-catalog.md) | E | act | ⬜ backlog | — | [concept](../../analysis/concept-activity-payouts-family-catalog-2026-09-28.md) | catalog unit | — |
| 39 | [ACT-02](capybara-act/STORY-SCR-CAPY-ACT-02-journal-activity-events.md) | E | act | ⬜ backlog | ACT-01 | concept §6 | journal staging | — |
| 40 | [ACT-03](capybara-act/STORY-SCR-CAPY-ACT-03-action4-payouts-cli.md) | E | act | ⬜ backlog | ACT-01, ACT-02 | USER-MANUAL | action 4 mock | — |
| 41 | [ACT-04](capybara-act/STORY-SCR-CAPY-ACT-04-catalog-template-seed.md) | E | act | ⬜ backlog | ACT-01 | concept §8 | ≥3 templates | — |
| 42 | [MINT-01](capybara-mint/STORY-SCR-CAPY-MINT-01-mint-constants-ssot.md) | F | mint | 🟢 validated | — | [gap mint](../../analysis/gap-capy-mint-frontend-vs-target-2026-10-12.md) | config constants file | 2026-10-12 |
| 43 | [MINT-02](capybara-mint/STORY-SCR-CAPY-MINT-02-extract-mint-module.md) | F | mint | 🟢 validated | MINT-01 | gap G2–G4 | mint.js module | 2026-10-12 |
| 44 | [MINT-03](capybara-mint/STORY-SCR-CAPY-MINT-03-wire-html-to-module.md) | F | mint | 🟢 validated | MINT-01, MINT-02 | gap T1–T2 | HTML wired | 2026-10-12 |
| 45 | [MINT-04](capybara-mint/STORY-SCR-CAPY-MINT-04-operator-docs.md) | F | mint | 🟢 validated | MINT-03 | gap G8 | operator docs | 2026-10-12 |
| 46 | [MINT-05](capybara-mint/STORY-SCR-CAPY-MINT-05-matrix-terminal-brief.md) | F | mint | ⬜ backlog | MINT-01..04 | [VALIDATION §5](capybara-mint/VALIDATION-MINT-01-04-2026-10-12.md) | matrix brief | — |
| 47 | [MINT-06](capybara-mint/STORY-SCR-CAPY-MINT-06-matrix-terminal-impl.md) | F | mint | ⬜ backlog | MINT-05 + TECH | [TECH matrix](capybara-mint/TECH-mint-matrix-debug-terminal.md) | matrix + status fix | — |
| 48 | [TKN-01](capybara-tkn/STORY-SCR-CAPY-TKN-01-config-registry-5x.md) | G | tkn | ⬜ backlog | — | [interview](capybara-tkn/INTERVIEW-CAPY-TKN-51-52-2026-10-12.md) | config+registry 51/52 | — |
| 49 | [TKN-02](capybara-tkn/STORY-SCR-CAPY-TKN-02-contract-ops-shared.md) | G | tkn | ⬜ backlog | TKN-01 | interview 5* reuse | ContractOps shared | — |
| 50 | [TKN-03](capybara-tkn/STORY-SCR-CAPY-TKN-03-action51-deploy.md) | G | tkn | ⬜ backlog | TKN-02 | interview 51 | deploy action | — |
| 51 | [TKN-04](capybara-tkn/STORY-SCR-CAPY-TKN-04-action52-mint.md) | G | tkn | ⬜ backlog | TKN-02 | interview 52 | mint action | — |
| 52 | [TKN-05](capybara-tkn/STORY-SCR-CAPY-TKN-05-journal-manual-tests.md) | G | tkn | ⬜ backlog | TKN-03, TKN-04 | interview journal+docs | journal+manual+tests | — |
| 53 | [EVM-01](capybara-evm/STORY-SCR-CAPY-EVM-01-network-profile-ssot.md) | H | evm | ⬜ backlog | Interview Q1 | [interview](capybara-evm/INTERVIEW-CAPY-EVM-NETWORK-2026-10-14.md) | explorer URL in config | — |
| 54 | [EVM-02](capybara-evm/STORY-SCR-CAPY-EVM-02-indexer-chainid-align.md) | H | evm | ⬜ backlog | Q2, Q3 | interview chainId | indexer≠137 default | — |
| 55 | [EVM-03](capybara-evm/STORY-SCR-CAPY-EVM-03-reconcile-source-abstraction.md) | H | evm | ⬜ backlog | Q2, Q4, Q5, EVM-02 | interview scanner | neutral WARN + driver | — |
| 56 | [EVM-04](capybara-evm/STORY-SCR-CAPY-EVM-04-provider-any-chain.md) | H | evm | ⬜ backlog | — | ProviderFactory | non-137 JsonRpc | — |
| 57 | [EVM-05](capybara-evm/STORY-SCR-CAPY-EVM-05-docs-switch-runbook.md) | H | evm | ⬜ backlog | EVM-01..03 | USER-MANUAL | switch-network runbook | — |
| 58 | [EVM-06](capybara-evm/STORY-SCR-CAPY-EVM-06-tests-and-smoke.md) | H | evm | ⬜ backlog | EVM-03 | DogeOS smoke | tests + checklist | — |
| 59 | [REC-01](capybara-rec/STORY-SCR-CAPY-REC-01-reconcile-mode-config.md) | I | rec | ⬜ backlog | Interview Q1–Q3 | [interview](capybara-rec/INTERVIEW-CAPY-REC-JOURNAL-TRUST-2026-10-20.md) | reconcile mode config | — |
| 60 | [REC-02](capybara-rec/STORY-SCR-CAPY-REC-02-journal-actual-engine.md) | I | rec | ⬜ backlog | REC-01, Q5 | journal actual | no eth_getLogs | — |
| 61 | [REC-03](capybara-rec/STORY-SCR-CAPY-REC-03-action2-wire-warn.md) | I | rec | ⬜ backlog | REC-02, Q4 | action 2 | WARN/TTY journal | — |
| 62 | [REC-04](capybara-rec/STORY-SCR-CAPY-REC-04-tests-and-manual.md) | I | rec | ⬜ backlog | REC-03 | USER-MANUAL | tests + docs | — |
| 63 | [DEBT-01](capybara-debt/STORY-SCR-CAPY-DEBT-01-journal-and-projection.md) | J | debt | ⬜ backlog | — | [REQ-01](../requirements/01-child-debt-accounting.md) | journal + projection | — |
| 64 | [DEBT-02](capybara-debt/STORY-SCR-CAPY-DEBT-02-limits-and-overdue.md) | J | debt | ⬜ backlog | DEBT-01 | REQ §5–6 | limits + overdue | — |
| 65 | [DEBT-03](capybara-debt/STORY-SCR-CAPY-DEBT-03-cli-ledger-ops.md) | J | debt | ⬜ backlog | DEBT-01, DEBT-02 | action 6 | CLI ledger ops | — |
| 66 | [DEBT-04](capybara-debt/STORY-SCR-CAPY-DEBT-04-repay-intent-reconcile.md) | J | debt | ⬜ backlog | DEBT-01, DEBT-03 | FR-02 | repay + reconcile | — |
| 67 | [DEBT-05](capybara-debt/STORY-SCR-CAPY-DEBT-05-sanctions-closure.md) | J | debt | ⬜ backlog | DEBT-01, DEBT-03 | §7 | sanctions + closure | — |
| 68 | [DEBT-06](capybara-debt/STORY-SCR-CAPY-DEBT-06-tests-and-manual.md) | J | debt | ⬜ backlog | DEBT-01…05 | USER-MANUAL | tests + docs | — |

**Critical path:** DOC-01 → MIG-01..06 → CAPY-06 → CAPY-12 → SRV-04 → CAPYUI-02b → CAPYUI-04.  
**ACT path (независимо от UI core):** ACT-01 → ACT-02 → ACT-03 (ACT-04 параллельно).  
**MINT path (независимо от ACT/UI core):** MINT-01 → MINT-02 → MINT-03 → MINT-04 → MINT-05 → TECH → MINT-06.  
**TKN path (CLI contract ops):** TKN-01 → TKN-02 → (TKN-03 ∥ TKN-04) → TKN-05.  
**EVM path (multi-network):** Interview Q1–Q7 → EVM-01 → EVM-02 → EVM-03 → (EVM-04 ∥) → EVM-05 → EVM-06.  
**REC path (journal-trust):** Interview Q0 locked → Q1–Q5 → REC-01 → REC-02 → REC-03 → REC-04.  
**DEBT path (child debt):** REQ-01 + tech-arch → DEBT-01 → DEBT-02 → DEBT-03 → (DEBT-04 ∥ DEBT-05) → DEBT-06.

---

## Sprint map

| Sprint | Stories | Exit |
|--------|---------|------|
| S0 | ROADMAP, INDEX, 6 EPICs, DOC-01 | roadmap visible |
| S1 | MIG-01..06, DOC-02..05 | 11/41, 113 tests, shim |
| S2 | CAPY-06, CAPY-12, SRV-01..02 | journal v2 + health API |
| S3 | CAPY-07,08,09, SRV-03 | 3 product ops + logs API |
| S4 | CAPY-10,11,13, SRV-04,05 | all 5 ops + dashboard API |
| S5 | CAPYUI-00,05,03 | shell + dashboard UI |
| S6 | CAPYUI-01,02a | journal + forms |
| S7 | CAPYUI-02b,04 | actions E2E mock mode |
| S8 | MDB-01..06 | readonly journal parity |
| S9 | ACT-01..04 | action 4 + family catalog |
| S10 | MINT-01..04 | mint UI config + extract + wire + docs |
| S11 | MINT-05, TECH, MINT-06 | matrix debug terminal + visible status |
| S12 | TKN-01..05 | CLI actions 51 deploy / 52 mint |
| S13 | EVM interview + EVM-01..06 | multi-EVM env switch; scanner/indexer portable |
| S14 | REC interview + REC-01..04 | journal-trust reconcile without slow blockscan |
| S15 | DEBT-01..06 | child debt accounting CLI (REQ-01) |
