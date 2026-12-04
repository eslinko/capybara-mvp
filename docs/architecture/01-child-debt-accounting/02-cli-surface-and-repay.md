# CLI surface and repay transfer seam

Parent: [00-overview.md](./00-overview.md)  
REQ: [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md) §4 FR-02, §9, §10.1/§10.11, AC-24

## CLI surface (decided)

- **One** new `CAPYBARA_ACTION` slot + env-selected sub-operation matching REQ §9 table (`create`, `repay`, `forgive`, `set-due`, `fine`, `cancel-fine`, `sanction-add`, `sanction-cancel`, `resolve-closure`, `summary`, `show`, `reconcile`).
- Candidate action number: **6** (as-is map uses `0–4`, `51–52`; `5` is rejected in CLI with tip to 51/52). Final number confirmed at implement — not claimed shipped.
- Mutations: preview + TTY confirm (existing approach). Reads: no confirm. After DEBT-08, `summary` / `show` emit one machine-readable JSON object on stdout (same `projectDebtRemainder` as the journal; not a separate schema file).
- Exit classes distinguish success, cancel, validation/balance error, confirmed failure, pending-reconcile (REQ §10.11).

## Repay seam (decided)

1. Orchestration belongs to Debt action — **not** dispatch of action 3 (`ChargeToPoolAction`).
2. On-chain move reuses **CapyToken transfer** + existing confirm / mock-gate / receipt waiting patterns.
3. Pool recipient = existing family payout pool from config (`PARENT_ADDRESS` / as-is binding — verify at implement; REQ FR-02).
4. After confirmed success only: append repay-settled to **Debt** journal with amount, hash, link to debt.
5. Do **not** write payment-ledger `type: 'charge'` for debt settle (keeps AC-24 / §10.1 clear: charge alone does not settle debt; debt settle is not disguised as charge).
6. Insufficient balance: error with required/available/shortfall; no transfer; no remainder change (FR-02, AC-03).
7. Pre-send: durable intent + `operation_id` in Debt journal; on ambiguity block conflicting ops until reconcile (see [01-journal-and-projection.md](./01-journal-and-projection.md)).

## Coexistence

- Action 3 behavior unchanged.
- Sweep / daily payment / manual external transfers do not auto-settle Debt.

## Not in this doc

Exact env key strings · argv redesign · NEW STORY.
