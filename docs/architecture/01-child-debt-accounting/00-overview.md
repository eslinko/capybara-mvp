# Target technical architecture — Child debt accounting (Capybara CLI)

**UTC:** 2026-10-26T14:43:07Z  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `01-child-debt-accounting`  
**Mode:** system package (this overview + siblings)

## Context & inputs

| Input | Role |
|-------|------|
| [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md) | Functional REQ (FR-01…10, AC-01…26, §9–§13) |
| Story scope | **none** (0 STORY files in this run) |
| Interview report | [`../../analysis/zeya888.target-tech-arch-interview-01-child-debt-accounting-2026-10-26.md`](../../analysis/zeya888.target-tech-arch-interview-01-child-debt-accounting-2026-10-26.md) |
| As-is CLI / monofile arch | [`../../ARCHITECTURE.md`](../../ARCHITECTURE.md); entry [`../../../cli/capybara.js`](../../../cli/capybara.js) |

**Split:** REQ stays product-facing (debt lifecycle, limits, sanctions, AC). This package is **how** Debt realizes inside the existing Node CLI — not new STORY/pkg/tasks/code.

**Functional vs tech:** FR/AC and §2–§8 = product; journal layout, CLI surface, repay stack, limits ownership, intent/reconcile = tech decisions locked in interview (see report).

## Target technical architecture of the focus

One **existing** Capybara CLI process hosts Debt as a **new action slot** with env-selected sub-operations (REQ §9). No new service, DB, or smart contract (REQ §12 OOS).

```mermaid
flowchart TD
  cli[cli/capybara.js CAPYBARA_ACTION]
  router[CapybaraRouter]
  debtAct[DebtAction env sub-op]
  domain[Debt domain math limits sanctions]
  journal[DebtJournal per-child NDJSON]
  transfer[CapyToken transfer confirm mock]
  payLog[Payment NDJSON payment sweep charge]
  cli --> router --> debtAct
  debtAct --> domain
  debtAct --> journal
  debtAct -->|"repay only"| transfer
  transfer -.->|"does not write charge for debt settle"| payLog
  domain --> journal
```

| Module (logical) | Responsibility |
|------------------|----------------|
| Debt CLI surface | One free action (candidate **6**; not 5); sub-op enum from §9; TTY preview/confirm for mutations; read ops without confirm |
| Debt domain | Remainder formula (§3); percent floor; create/repay/forgive/fine/set-due/sanctions/limits/overdue Tallinn |
| DebtJournal | Separate append-only NDJSON family; per-child under accounting scope; intent/pending/settled; projection |
| Limits loader | File SSOT + optional env overrides; fail-closed `max_outstanding` |
| Transfer reuse | Same `CapyToken` / confirm / mock-gate as other money paths; **not** `ChargeToPoolAction` |

Siblings: [01-journal-and-projection.md](./01-journal-and-projection.md) · [02-cli-surface-and-repay.md](./02-cli-surface-and-repay.md) · [03-limits-config-and-ownership.md](./03-limits-config-and-ownership.md)

## Ownership / contracts (decided)

| Artifact class | Owner |
|----------------|--------|
| Application source (Debt modules) | Git (`capybara/`) |
| Limits **example/template** | Git |
| Working limits file | **Local** (operator machine; gitignore) |
| Debt NDJSON journals (prod + mock) | **Local** under `logs/capybara/debt/…` (exact scope segments TBD at implement) |
| Payment NDJSON | Unchanged local SSOT (`logs/capybara/*.ndjson`) — Debt does not append debt settle as `charge` |
| Secrets / keys | Existing `.env` pattern — not in limits file |
| Packaging / container image | **N/A** — local Node CLI |

## Runtime / packaging / verify / env

- **Start:** `node capybara/cli/capybara.js` from DOGEstonia root with `CAPYBARA_ACTION` + debt env (names TBD). Shim `scripts/capybara.js` exists but is not for new operator runs.
- **Packaging:** N/A (Git ownership ≠ image packaging does not apply).
- **Verify:** offline unit tests + isolated mock lifecycle (REQ §12); production entry = CLI action path, not only pure domain units. No automatic live transfers in CI.
- **Env:** reuse mode/chain/token/wallets/`PARENT_ADDRESS`; debt-op and parameter env names TBD at implement (do not claim implemented).

## Coexistence with as-is

- Actions `0–4`, `51–52` remain ([`packages/core/src/actions/index.js`](../../../packages/core/src/actions/index.js)); action **5** reserved as invalid tip toward 51/52 ([`cli/capybara.js`](../../../cli/capybara.js)).
- Action 3 charge and action 2 daily payments **unchanged**; external charge/sweep/payment **do not** settle Debt (REQ §10.1, AC-24).
- Monofile [`ARCHITECTURE.md`](../../ARCHITECTURE.md) remains general CLI overview; this package is Debt-specific target arch.

## Open questions

- Final action number (candidate 6).
- Exact env names and filesystem path encoding for `<scope>` and limits filename.
- File-lock primitive (flock vs mkdir) — must serialize per REQ §10.6; choose against as-is at implement.
- Whether `show` without known child scans all child files in scope.

## Explicit Not in this doc

NEW STORY keys · NEW pkg · P3 execute · product code · invented JSON field schemas beyond REQ logical names · invented deploy contracts.
