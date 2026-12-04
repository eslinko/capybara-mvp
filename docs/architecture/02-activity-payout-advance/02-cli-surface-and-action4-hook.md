# CLI surface, settle-helper, and action 4 hook

Parent: [00-overview.md](./00-overview.md)  
REQ: [`../../requirements/02-activity-payout-advance.md`](../../requirements/02-activity-payout-advance.md) §4 FR-01…05, §7, AC-01…08, AC-11

## CLI surface (decided)

- **One** new `CAPYBARA_ACTION` slot + env-selected sub-operation matching REQ §7: `issue`, `settle`, `forgive`, `summary`, `show`.
- Candidate action number: **7** (as-is map uses `0–4`, `6`, `51–52`; `5` rejected with tip to 51/52 — [`actions/index.js`](../../../packages/core/src/actions/index.js) lines 30–38, 138–140). Final number confirmed at implement — not claimed shipped.
- Mutations: preview + TTY confirm in `gfl_reality`; mock without live transfer. Reads: no confirm.
- `summary` / `show`: one machine-readable JSON object on **stdout** + human text on **stderr** (Debt DEBT-08/09 pattern).
- Exit classes: success / cancel / validation / pending reconcile (REQ §6 п.6) — exact code map at implement.

## Issue seam (decided)

1. Limits fail-closed before transfer (see [03-limits…](./03-limits-config-and-ownership.md)).
2. Transfer **pool→child** via `CapyToken` (same family pool binding as action 4 / parent — verify at implement; REQ FR-01).
3. Append `issue` to **Advance** journal only after successful receipt (AC-01).
4. Failed transfer → no open advance row.

## Settle-helper (decided)

1. **One** shared helper for:
   - manual `settle` (action 7);
   - embedded path after action 4 payout when `ADVANCE_ID` set.
2. Orchestration is Advance-owned — **not** dispatch of action 3 (`ChargeToPoolAction`).
3. On-chain clawback: `CapyToken.transfer` **child→pool** + existing confirm/mock/receipt patterns (child→pool already exists in charge/debt-repay stacks; do not write payment `charge`).
4. Amount = entire open remainder of that `advance_id`; wrong child/scope → error (AC-12).
5. After confirmed success only: append settle-settled (or equivalent), remainder 0.
6. Repeat settle/forgive on closed advance → error (AC-08).
7. **Manual** settle balance rule: `баланс_сейчас ≥ остаток_аванса`; else error, no close.

## Action 4 + `ADVANCE_ID` (decided)

| Case | Behavior |
|------|----------|
| No `ADVANCE_ID` | Action 4 unchanged (AC-03) |
| With `ADVANCE_ID` | **Preflight before payout** + **one combined preview** (payout + clawback). If preflight fails → **neither** payout nor settle. If ok → confirm once → payout → settle-helper |

**Embedded preflight balance formula (locked):**

`баланс_сейчас + сумма_payout ≥ остаток_аванса`

Also require: advance open; same child/scope as payout wallet; not already closed.

Activity/payment journal still records **full** payout. Advance journal records settle separately (AC-04). Soft-skip of failed settle after successful payout is **out** — preflight is the v1 guard (AC-05).

As-is payout path today: parent→child in [`ActivityPayoutAction.js`](../../../packages/core/src/actions/ActivityPayoutAction.js) (`_transferParentToChild` ~370–378); no `ADVANCE_ID` yet.

## Coexistence

- Action 6 Debt unchanged (AC-11).
- Action 3 unchanged; Advance clawback is not a charge row.
- External transfers do not auto-settle advances without `advance_id` / settle op (REQ §9 OOS).

## Not in this doc

Exact env key strings · argv redesign · NEW STORY.
