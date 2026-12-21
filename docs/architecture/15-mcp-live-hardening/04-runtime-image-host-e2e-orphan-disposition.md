# 04 — Runtime image, host FS, local MCP e2e, orphan disposition

**UTC:** `2026-12-19T12:17:06Z` · slug `15-mcp-live-hardening` · Soft≠Live  
**Package:** [`00-overview.md`](./00-overview.md)  
**Follow-on of:** [`03-verify-residual-coexistence.md`](./03-verify-residual-coexistence.md) MHARD-06…09  
**Stories (backlog, name≠create pipeline):** MHARD-10…13 · [`../../tasks/backlog-stories/capybara-mcp-live-hardening/INDEX.md`](../../tasks/backlog-stories/capybara-mcp-live-hardening/INDEX.md)  
**Follow-on Soft≠Live:** MHARD-15 local mock debt repay journal revalidate after LPOST-15 · [`../17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md`](../17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md)

Nested tech for the runtime/coverage close wave. Requirements live in STORY Scope/AC, not a second REQ.

## Seams

Git Dockerfile bake, a built image, and the Railway SUCCESS SHA are three different artifacts. Host FS default paths, local mock MCP e2e, and LPOST-02 persist are separate verify surfaces.

```mermaid
flowchart TD
  gitBake[Git_Dockerfile_COPY]
  builtImage[docker_build_image]
  railwaySha[Railway_SUCCESS_SHA]
  hostFs[Host_default_config_paths]
  localE2e[Local_mock_MCP_e2e]
  orphan[payout_daily_LPOST02]
  gitBake --> builtImage
  builtImage --> hostFs
  hostFs --> localE2e
  railwaySha -.->|"may lag Git"| builtImage
  localE2e --> orphan
```

## Image seam (MHARD-10)

| Surface | Proves | Does not prove |
|---------|--------|----------------|
| Git [`Dockerfile`](../../../Dockerfile) L22–24 `COPY` catalog + example→working limits | Source bake lines Present | Files exist inside a built image |
| MHARD-06 unit grep [`mhard06-image-bake-dockerfile-soft.test.js`](../../../tests/unit/mhard06-image-bake-dockerfile-soft.test.js) | Dockerfile/dockerignore/source files | `docker build` · `/app/config` inspect |
| `docker build` + inspect `/app/config/family-catalog/systems.json` · `/app/config/debt-limits.json` · `/app/config/advance-limits.json` | Runtime image carries loader paths | Railway is running that image |
| MHARD-10 recorded evidence [`mhard10-image-bake-runtime-proof-evidence.md`](../../manuals/evidence/mhard10-image-bake-runtime-proof-evidence.md) + unit [`mhard10-image-bake-runtime-proof-soft.test.js`](../../../tests/unit/mhard10-image-bake-runtime-proof-soft.test.js) | Soft local `docker build` SUCCESS + three paths Present in image · `.env` Absent | **≠** MHARD-06 grep-only · **≠** Live Pass / REQ-15 Accept |
| Railway SUCCESS commit | Which Git SHA is deployed | Image inspect of that SHA unless recorded |

Working limits stay gitignored ([`.gitignore`](../../../.gitignore) L3–4) and out of build context ([`.dockerignore`](../../../.dockerignore) L19–20). Image runtime files come from committed examples. Secrets / `.env` stay out ([`Dockerfile`](../../../Dockerfile) L28 · `.dockerignore` L4–5).

Loaders resolve from [`CAPYBARA_ROOT`](../../../packages/core/src/env-path.js) (`packages/core/src` → package root; in image `/app`):

- [`debtLimits.js`](../../../packages/core/src/debt/debtLimits.js) L7 → `config/debt-limits.json`
- [`advanceLimits.js`](../../../packages/core/src/advance/advanceLimits.js) L7 → `config/advance-limits.json`
- [`family-catalog/load.js`](../../../packages/core/src/family-catalog/load.js) L7 → `config/family-catalog/systems.json`

QA audit `2026-12-19T10:58:30Z`: local HEAD `27ac681` contains bake `0d8edad`; Railway SUCCESS `dd637f4e-5749-49e1-baa8-1be6ecaa8b48` commit `3b31d63` (`2026-12-19T10:36:25.895Z`) does not. Redeploy is OP, not this arch invent.

## Host FS seam (MHARD-11)

MCP read path: [`actionInvoker.js`](../../../host/mcp/actionInvoker.js) L456–468 → [`executeDebtAdvanceReadFromEnv.js`](../../../packages/core/src/soa/executeDebtAdvanceReadFromEnv.js) L106–113 → [`runDebtLedgerOpFromCommand`](../../../packages/core/src/soa/debtLedgerOrchestratorFromCommand.js) L56–59 → [`runDebtSummaryRead`](../../../packages/core/src/soa/debtLedgerReadService.js).

| Path | Missing limits file |
|------|---------------------|
| `debt.summary` read | fail-soft ok · gadget minutes `FAILSOFT_GADGET_MINUTES='60'` · [`debtLedgerReadService.js`](../../../packages/core/src/soa/debtLedgerReadService.js) L205–216 |
| Debt mutate | fail-closed `EDEBT_LIMITS` · [`loadDebtLimitsFile`](../../../packages/core/src/debt/debtLimits.js) L139–146 · [`scaledLimits`](../../../packages/core/src/soa/debtLedgerOrchestratorService.js) L214–215 |
| Catalog load | `family-catalog: cannot read …` · [`load.js`](../../../packages/core/src/family-catalog/load.js) L37–45 |

MHARD-07 unit injects a missing `limitsPath` on `MemoryJournalStore`. That does not prove default `WORKING_LIMITS_PATH` on host FS, nor MCP HTTP. Workstation files `config/debt-limits.json` / catalog Present locally ≠ container `/app/config`.

MHARD-11 unit [`mhard11-host-fs-limits-catalog-regression-soft.test.js`](../../../tests/unit/mhard11-host-fs-limits-catalog-regression-soft.test.js) + helper [`mhard11-isolated-host-fs-soft.js`](../../../tests/unit/helpers/mhard11-isolated-host-fs-soft.js): isolated host root with default-shaped `config/debt-limits.json` / `config/family-catalog/systems.json` Absent · summary fail-soft · mutate fail-closed including `debt.sanction_add` · catalog cannot-read when missing · **≠** Live Pass / REQ-15 Accept.

`DebtLedgerOrchestrator.summary()` L403–417 still calls `loadDebtLimitsFile` fail-closed. MCP/CLI summary execute path is `runDebtSummaryRead` ([`actionInvoker.js`](../../../host/mcp/actionInvoker.js) → [`executeDebtAdvanceReadFromEnv.js`](../../../packages/core/src/soa/executeDebtAdvanceReadFromEnv.js) → [`runDebtLedgerOpFromCommand`](../../../packages/core/src/soa/debtLedgerOrchestratorFromCommand.js) → [`runDebtSummaryRead`](../../../packages/core/src/soa/debtLedgerReadService.js)). Do not treat the leftover `summary()` as the MCP seam without a caller.

## Local MCP e2e seam (MHARD-12)

| Lock | Rule |
|------|------|
| Contour | Local host `http://127.0.0.1:18080` + local Supabase (ports 55321+) · `CAPY_MODE=mock` · `.env.local-e2e` |
| Prod / Railway | Do not write prod DB · do not flip Railway `CAPY_MODE` for this contour |
| MHARD-08 | Checklist/docs Product Done; execute is this follow-on. Local contour does not require Railway restore `gfl_reality` |
| Matrix | Runthrough §5 E00–E71 · DualAuth · confirm two-phase · residual E24 row required |
| `npm test` | [`package.json`](../../../package.json) runs `tests/unit/**/*.test.js` only · `tests/integration` Absent |
| mcp01 | [`mcp01-host-mcp-compose-enable-packaging.test.js`](../../../tests/unit/mcp01-host-mcp-compose-enable-packaging.test.js) proves initialize/health, not the family tools/call cycle |

P3 matrix `2026-12-19T13:39:15Z`: local `supabase start` (capybara **55321** · Amanita untouched) + host **:18080** with gitignored `.env.local-e2e` → Runthrough **43/43** on evidence · P0 **6/6** · **E24 residual** `EJOURNAL_PERSIST_FAILED` (MHARD-09 class). Runners [`scripts/mhard12-probe-local-contour.js`](../../../scripts/mhard12-probe-local-contour.js) · [`scripts/mhard12-matrix-e2e.js`](../../../scripts/mhard12-matrix-e2e.js) · [`scripts/mhard12-local-auth-mint.js`](../../../scripts/mhard12-local-auth-mint.js). Fresh migrate: `drop view` in `20261210171324_lpost05_*` (jnorm13→lpost05 id type). **Overall BLOCKED (E24)** · execute AC recorded · **≠** product Pass · **≠** Live Pass / REQ-15 Accept.

Follow-on persist-plan owner Soft≠Live: LPOST-14 / MHARD-14 · [`05-daily-payout-persist-lpost-plan.md`](./05-daily-payout-persist-lpost-plan.md). Residual E24 ≠ Pass. MHARD-12 Status stays BLOCKED until a later execute re-gate.

Follow-on repay-settled owner Soft≠Live: LPOST-15 then MHARD-15 · [`../17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md`](../17-ledger-postings-and-documents/05-repay-settled-amount-kind-roundtrip.md). Rerun after LPOST-14: FAIL E10/E11/E31 `EDEBT_CORRUPT` · evidence [`../../manuals/evidence/mhard12-local-mock-mcp-e2e-rerun-after-lpost14.md`](../../manuals/evidence/mhard12-local-mock-mcp-e2e-rerun-after-lpost14.md). Residual/`EDEBT_CORRUPT` ≠ Pass. MHARD-12/13 Status stay BLOCKED in materialize. Historical MHARD-12 files stay.

## Orphan persist seam (MHARD-13)

MCP `payout.daily` Phase B persist consumes LPOST-02. Gate [`ledgerJsonMigratePlan.js`](../../../packages/core/src/journals/ledgerJsonMigratePlan.js) L851–870: orphan `day` with `owed > 0` and no matching payment day → `LPOST-02: orphan day with positive debt`. Writer wraps plan fail as `EJOURNAL_PERSIST_FAILED` ([`ledgerWriterFromJournalPayload.js`](../../../packages/core/src/journals/ledgerWriterFromJournalPayload.js)).

Path inventory: [`../../manuals/MCP-MHARD-09-DAILY-ORPHAN-CODE-PATH-INVENTORY.md`](../../manuals/MCP-MHARD-09-DAILY-ORPHAN-CODE-PATH-INVENTORY.md). Residual note classifies likely **data** vs code; root-cause journal inventory is MHARD-13, not MHARD-09 docs AC. P3 evidence: [`../../manuals/evidence/mhard13-daily-orphan-root-cause-disposition-evidence.md`](../../manuals/evidence/mhard13-daily-orphan-root-cause-disposition-evidence.md) · probe [`../../../scripts/mhard13-probe-journal-inventory.js`](../../../scripts/mhard13-probe-journal-inventory.js).

[`lpost02-json-mapper-soft.test.js`](../../../tests/unit/lpost02-json-mapper-soft.test.js) «orphan day with debt stops plan» is a pure `buildLedgerMigratePlan` fixture. It is not MCP persist coverage.

Silent disable of LPOST-02 is forbidden. Code fix only after disposition says the root is code.

Persist-plan follow-on Soft≠Live: [`05-daily-payout-persist-lpost-plan.md`](./05-daily-payout-persist-lpost-plan.md). Runtime `writeActivityJournalPayload` feeds one event; batch migrate feeds all file events. MHARD-13 disposition **data** remains the recorded MHARD-13 row. E24 residual owner after this sibling: LPOST-14 (persist contract) then MHARD-14 (MCP Phase B / E24 honesty).

## Honesty

| Green / Present | ≠ |
|-----------------|---|
| `npm test` / MHARD-06…09 unit | image inspect Pass |
| Git Dockerfile bake | Railway SUCCESS image |
| Local host FS files | `/app/config` in deployed image |
| Local mock e2e | Live `gfl_reality` Pass · REQ-15 Accept · MHARD-04 Pass |
| MHARD-09 inventory docs | orphan root-cause closed |

## Explicit not in this doc

NEW REQ · epic pipeline trees · Railway redeploy execute · invent Live Pass · commit working limits · prod dump · silent LPOST-02 disable
