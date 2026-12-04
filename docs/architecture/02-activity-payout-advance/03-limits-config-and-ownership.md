# Limits config and artifact ownership (Advance)

Parent: [00-overview.md](./00-overview.md)  
REQ: [`../../requirements/02-activity-payout-advance.md`](../../requirements/02-activity-payout-advance.md) §5, AC-02  
Etalon: [`../01-child-debt-accounting/03-limits-config-and-ownership.md`](../01-child-debt-accounting/03-limits-config-and-ownership.md)

## Limits (decided)

- Logical parameters: `max_open_advances`, `max_advance_outstanding` (CAPY amount **or** explicit disabled), one-shot override with mandatory reason (REQ §5).
- **Separate file SSOT** from Debt limits — do **not** add an `advance` section inside `debt-limits.json`.
- **Optional env overrides** for smoke/CI only; precedence documented at implement.
- **Fail-closed:** invalid/missing required limit semantics → clear error; silence ≠ unlimited.
- Starting numeric values are **operator-chosen** in working config (REQ §5 recommendation 2 or 3 open — not hardcoded in application source).
- Issue blocked by limits; forgive/settle remain allowed when new issues are blocked (REQ §5).

## Ownership (decided)

| Artifact | Git | Local |
|----------|-----|-------|
| Limits **example/template** | yes | — |
| Working limits file | no (gitignore) | yes |
| Advance journals | no | yes (`logs/capybara/advance/…`) |
| Debt journals / debt limits | unchanged | unchanged |
| Payment journals | no (existing) | yes |

No family secrets in the example file.

## Verify / packaging

- **Verify:** domain unit tests + mock CLI/action entry; live `gfl_reality` transfers not required for gate (REQ §9).
- **Packaging:** N/A — operator runs Node CLI on a machine with local filesystem; no image packaging seam for this focus.

## Not in this doc

Concrete filename · JSON/YAML choice · NEW STORY.
