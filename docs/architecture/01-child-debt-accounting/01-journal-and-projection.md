# Debt journal and remainder projection

Parent: [00-overview.md](./00-overview.md)  
REQ: [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md) §3, §10.2–10.10, AC-20/21/25

## Decisions

1. **Separate** Debt NDJSON family — not the payment ledger (`payment` / `sweep` / `charge` in `logs/capybara/{wallet}.ndjson`).
2. **Per-child** files under an accounting-scope directory (mode + chainId + token + pool identity; exact path encoding TBD).
3. **Mock vs prod** isolation mirrored after as-is payment mock subdir pattern (REQ §10.3, AC-18).
4. **Intent / pending / settled** live in the **same** child Debt file (append-only). Remainder changes only on confirmed settle / forgive / fine rules — not on bare intent.
5. **Reconcile** completes the original `operation_id` / tx; does not send a new transfer (REQ §10.8–10, AC-20/21).
6. Projection rebuilds open remainder from durable events (REQ §3 formula; AC-25). Corrupt lines must not be silently skipped for availability/repay (REQ §10.5).

## Logical event kinds (names architectural; schema version TBD)

Aligned with REQ §10.4 — not a frozen JSON Schema:

- Lifecycle: create, set-due, fine, cancel-fine, forgive, repay-intent, repay-pending, repay-settled, repay-failed
- Sanctions: sanction-add, sanction-cancel, closure-resolve
- Metadata: schema version, event_id, operation_id, debt_id / sanction_id, child, scope, timestamps, amounts, remainder before/after, comments; repay includes sender, pool, tx hash, confirmation

## Coexistence

- Action 2 journal-trust continues to read **payment** NDJSON only.
- Existing payment logs are **not** auto-imported as debts (REQ §12).

## Not in this doc

Concrete filename strings · full JSON Schema · NEW STORY.
