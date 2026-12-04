# Advance journal and remainder projection

Parent: [00-overview.md](./00-overview.md)  
REQ: [`../../requirements/02-activity-payout-advance.md`](../../requirements/02-activity-payout-advance.md) §3, §6, AC-01/07–12

## Decisions

1. **Separate** Advance NDJSON family — not payment ledger (`payment` / `sweep` / `charge`) and **not** Debt journal under `logs/capybara/debt/…` (REQ §6 п.1, AC-11).
2. **Tree mirrors Debt:** root `logs/capybara/advance/` for `gfl_reality`; all other modes under `logs/capybara/advance/mock/`; then `mode--chainId--token--pool/<child>.ndjson` (same scope-key idea as [`debtPath.js`](../../../packages/core/src/debt/debtPath.js) lines 5–59). Exact helper module name TBD at implement.
3. **Per-child** files; `advance_id` is an id inside the child’s event stream, not a separate file per id (v1).
4. **Append-only** events; remainder changes only on confirmed issue success (open = issue amount), settle success (0), or forgive (0). Bare intent/pending does not close an advance.
5. **No partial settle** in v1 — settle closes the entire open remainder of one `advance_id` (REQ §3).
6. **Amounts:** human on CLI, `token_raw` / bigint in journal; no float (REQ §3).
7. **Mock** must not write prod advance journal (AC-09).
8. Projection rebuilds open remainder from durable events for `summary` / `show` (AC-10). Corrupt lines must not be silently skipped for mutate paths (same spirit as Debt).

## Logical event kinds (architectural names; schema_version TBD)

Aligned with REQ §6 — not a frozen JSON Schema:

- `issue` (after successful pool→child transfer): amount, hash, label/reason, `advance_id`, remainder after
- settle pipeline: intent / pending / settled (or equivalent existing transfer pipeline patterns) with `operation_id`, tx hash on settled
- `forgive`: reason required; remainder 0; no transfer
- Metadata: schema_version, event_id, child, scope, timestamps, amount_unit `token_raw`, comments

## Coexistence

- Action 2 / payment journal-trust continues to read **payment** NDJSON only.
- Debt projection and Debt files are never updated by Advance writers (AC-11).
- Activity/payment journal on action 4 still records **full** payout amount; advance settle is a separate Advance event (AC-04).

## Not in this doc

Concrete lock primitive · full JSON Schema · NEW STORY.
