# Target technical architecture — Activity payout advance (Capybara CLI)

**UTC:** 2026-11-10T11:17:31Z  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `02-activity-payout-advance`  
**Mode:** system package (this overview + siblings)

## Context & inputs

| Input | Role |
|-------|------|
| [`../../requirements/02-activity-payout-advance.md`](../../requirements/02-activity-payout-advance.md) | Functional REQ (FR-01…05, AC-01…12, §2–§10) |
| Story scope | **none** (0 STORY files in this run) |
| Interview report | [`../../analysis/zeya888.target-tech-arch-interview-02-activity-payout-advance-2026-11-10.md`](../../analysis/zeya888.target-tech-arch-interview-02-activity-payout-advance-2026-11-10.md) |
| Sibling etalon | [`../01-child-debt-accounting/00-overview.md`](../01-child-debt-accounting/00-overview.md) |
| As-is CLI / monofile arch | [`../../ARCHITECTURE.md`](../../ARCHITECTURE.md); entry [`../../../cli/capybara.js`](../../../cli/capybara.js); registry [`../../../packages/core/src/actions/index.js`](../../../packages/core/src/actions/index.js) |

**Split:** REQ stays product-facing (advance lifecycle, clawback vs forgive, action-4 binding, AC). This package is **how** Advance realizes inside the existing Node CLI — Twin Debt layout — not new STORY/pkg/tasks/code.

**Functional vs tech:** FR/AC and §1–§8 = product; journal tree, CLI surface, settle-helper, action-4 preflight, limits ownership, verify = tech decisions locked in interview (see report).

## Target technical architecture of the focus

One **existing** Capybara CLI process hosts Advance as a **new action slot** (candidate **7**) with env-selected sub-operations (REQ §7), plus an optional hook on action 4 when `ADVANCE_ID` is set. No new service, DB, or smart contract (REQ §9 OOS).

```mermaid
flowchart TD
  cli[cli/capybara.js CAPYBARA_ACTION]
  router[CapybaraRouter]
  advAct[AdvanceLedgerAction env sub-op]
  payAct[ActivityPayoutAction optional ADVANCE_ID]
  domain[Advance domain projection limits]
  journal[AdvanceJournal per-child NDJSON]
  settle[Shared settle-helper]
  transfer[CapyToken transfer confirm mock]
  debtLog[Debt NDJSON]
  payLog[Payment NDJSON]
  cli --> router
  router --> advAct
  router --> payAct
  advAct --> domain
  advAct --> journal
  advAct -->|"issue / manual settle"| transfer
  advAct --> settle
  payAct -->|"payout parent to child"| transfer
  payAct -->|"after preflight + payout"| settle
  settle -->|"clawback child to pool"| transfer
  settle --> journal
  settle -.->|"does not write"| debtLog
  settle -.->|"does not write charge"| payLog
```

| Module (logical) | Responsibility |
|------------------|----------------|
| Advance CLI surface | One free action (candidate **7**; not 5/6); sub-ops `issue` / `settle` / `forgive` / `summary` / `show`; TTY preview/confirm for mutations; reads without confirm |
| Advance domain | Open remainder = issue until settle/forgive; full settle only (no partial in v1); limits checks; scope/child guards |
| AdvanceJournal | Separate append-only NDJSON under `logs/capybara/advance/…`; mock isolation; projection for summary/show |
| Settle-helper | Single clawback + journal close path for **manual** action-7 settle and **embedded** action-4 hook |
| Action-4 hook | Optional `ADVANCE_ID`; preflight + combined preview **before** payout; then payout → settle-helper |
| Transfer reuse | Same `CapyToken` / confirm / mock-gate; **not** full `ChargeToPoolAction` (no payment-ledger `charge` for advance settle) |
| Limits loader | Separate file SSOT + optional env overrides; fail-closed |

Siblings: [01-journal-and-projection.md](./01-journal-and-projection.md) · [02-cli-surface-and-action4-hook.md](./02-cli-surface-and-action4-hook.md) · [03-limits-config-and-ownership.md](./03-limits-config-and-ownership.md)

## Ownership / contracts (decided)

| Artifact class | Owner |
|----------------|--------|
| Application source (Advance modules) | Git (`capybara/`) |
| Limits **example/template** | Git |
| Working limits file | **Local** (operator machine; gitignore) |
| Advance NDJSON journals (prod + mock) | **Local** under `logs/capybara/advance/…` |
| Debt NDJSON | Unchanged — Advance never writes Debt journal (AC-11) |
| Payment NDJSON | Unchanged local SSOT — Advance settle does **not** append `charge` |
| Secrets / keys | Existing `.env` pattern — not in limits or journals |
| Packaging / container image | **N/A** — local Node CLI |

## Runtime / packaging / verify / env

- **Start:** `node capybara/cli/capybara.js` from DOGEstonia root with `CAPYBARA_ACTION` + advance / payout env (names TBD).
- **Packaging:** N/A (Git ownership ≠ image packaging does not apply).
- **Verify:** unit tests for journal/projection **and** mock CLI/action entry path; no automatic live transfers in CI (REQ §9). Production entry = CLI action path, not only pure domain units.
- **Read-ops:** `summary` / `show` emit machine-readable JSON on stdout + human text on stderr (Debt DEBT-08/09 pattern).
- **Env:** reuse mode/chain/token/wallets/pool; advance-op and `ADVANCE_ID` env names TBD at implement (do not claim implemented).

## Coexistence with as-is

- Registry today: actions `0–4`, `6`, `51–52` ([`packages/core/src/actions/index.js`](../../../packages/core/src/actions/index.js) lines 30–38); action **5** tip to 51/52; action **6** = Debt — **unchanged** by Advance ops (AC-11).
- Action 4 without `ADVANCE_ID` — behavior unchanged (AC-03).
- Action 3 `ChargeToPoolAction` unchanged; Advance clawback must not be “disguised charge”.
- Monofile [`ARCHITECTURE.md`](../../ARCHITECTURE.md) remains general CLI overview; this package is Advance-specific target arch.
- Debt package [`01-child-debt-accounting`](../01-child-debt-accounting/00-overview.md) remains SSOT for Debt — not merged with Advance.

## Open questions

- Final action number (candidate **7**).
- Exact env names (`CAPYBARA_ADVANCE_*`, logical `ADVANCE_ID` binding).
- Exact limits example/working filenames.
- Full NDJSON field schemas (logical event kinds below; JSON Schema at implement/stories).

## Explicit Not in this doc

NEW STORY keys · NEW pkg · P3 execute · product code · invented deploy contracts · auto-average scoring · UI · partial settle · mass settle · cancel-with-return.
