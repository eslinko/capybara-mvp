# Limits config and artifact ownership

Parent: [00-overview.md](./00-overview.md)  
REQ: [`../../requirements/01-child-debt-accounting.md`](../../requirements/01-child-debt-accounting.md) §5, FR-06 duration, §13

## Limits (decided)

- Logical parameters: `max_outstanding`, `max_open_debts`, `block_on_overdue`, per-child overrides, gadget standard minutes (default 60 — value in config, not hardcoded forever).
- **File SSOT** for structured limits + per-child blocks.
- **Optional env overrides** for smoke/CI only; document precedence at implement.
- **Fail-closed:** missing explicit `max_outstanding` (amount or explicit disable) → clear error; silence ≠ unlimited (REQ §5).
- Zero limit = forbid, not disable. Disable must be explicit.
- Create-time checks list all violations; one-shot override with reason logged (AC-13). Repay/forgive ignore borrow blocks (REQ §5).

## Ownership (decided)

| Artifact | Git | Local |
|----------|-----|-------|
| Limits **example/template** | yes | — |
| Working limits file | no (gitignore) | yes |
| Debt journals | no | yes (`logs/capybara/debt/…`) |
| Payment journals | no (existing) | yes |

No family secrets in the example file. Starting CAPY amount for `max_outstanding` is operator-chosen at setup (REQ §13) — do not invent a default in code.

## Packaging

N/A — operator runs Node CLI on a machine with local filesystem; no image packaging seam for this focus.

## Not in this doc

Concrete filename · JSON/YAML choice · NEW STORY.
