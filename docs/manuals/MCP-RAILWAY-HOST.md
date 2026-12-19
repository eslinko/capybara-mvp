# MCP Railway host — debt/advance limits residual (Soft≠Live)

**Story:** STORY-SCR-CAPY-MHARD-05 · **MHARD-06** image bake · closes gap **G-OPS-01** (docs + product bake) Soft≠Live.  
**≠ invent** Live limits Pass · **≠ invent** REQ-15 Accepted / Done from this manual alone.

## Role

Operator SSOT for the **Railway family host** surface (`REQ-07`) when closing the organic family-report path ([`../analysis/gaps-mcp-operator-family-report-2026-12-04.md`](../analysis/gaps-mcp-operator-family-report-2026-12-04.md)). This file names **residual honesty** for debt/advance **limits** files on Live — not a second money-preflight story (see MHARD-03 `EMCP_CONFIG_MONEY`).

## Order (G-OPS-01 — mandatory)

| Step | Gap | Action |
|------|-----|--------|
| 1 | **G-AUTH-01** | DualAuth Bearer in MCP client **first** — [`MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md`](./MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md) · organic path **C** |
| 2 | G-BAL / G-LEDGER / G-PAY | web3 balances · debt/advance compose · payout preview — only **after** Bearer unlock |
| 3 | **G-OPS-01** (this doc) | Interpret limit-related failures as **secondary** Live residual — **do not** treat docs closure as Live limits Pass |

Limits honesty is **downstream** of Bearer. A `401` / `EAUTH_*` on MCP is **not** a limits-file defect.

## Live limits — Present Soft via bake (MHARD-06)

| Layer | Soft local | Live Railway image (host Dockerfile MHARD-06) |
|-------|------------|-----------------------------------------------|
| Family catalog | `capybara/config/family-catalog/systems.json` (Git) | **Present Soft via bake** — `COPY config/family-catalog/` → `/app/config/family-catalog/` |
| Debt limits file | `capybara/config/debt-limits.json` (gitignore locally; example `debt-limits.example.json`) | **Present Soft via bake** — example copied as `config/debt-limits.json` in image · Git working file remains gitignored |
| Advance limits file | `capybara/config/advance-limits.json` (gitignore; example `advance-limits.example.json`) — see [`USER-MANUAL.md`](./USER-MANUAL.md) § advance limits | **Present Soft via bake** — example copied as runtime path in image |
| MCP wire | [`../../host/mcp/actionInvoker.js`](../../host/mcp/actionInvoker.js) passes optional `limitsPath` into action 6 / 7 ctors **when caller supplies it** | Host MCP invoke path may **omit** `limitsPath` → core defaults to `CAPYBARA_ROOT/config/*-limits.json` |
| Mutating ops needing limits | `loadDebtLimitsFile` / advance loader — `ENOENT` → `EDEBT_LIMITS` class (fail-closed) | Same code path on Live — missing file ≠ “limits passed QA” |
| Read-only `debt.summary` (MHARD-07) | `debtLedgerReadService` summary path — missing limits → **fail-soft** ok (debts/outstanding Present; gadgets use START_* minutes default) | **Soft≠Live** defense-in-depth when gitignored limits absent locally · baked image (MHARD-06) still preferred · **≠ invent Live limits Pass** |
| Money env miss | — | **`EMCP_CONFIG_MONEY`** (MHARD-03) — **distinct** from limits-file residual |

**Honesty lock:** **Present Soft via bake** closes ENOENT for default loader paths in the **built host image** ≠ invent **Live limits enforcement Pass** on mutating journal ops ≠ **REQ-15 Accept**. Example JSON in image is not operator-customized limits QA on Live. Read-only summaries (MHARD-01 carve-out) and mutating ops still need Bearer first (order table above). Railway volume / per-env limits override — out of MHARD-06 scope.

## Mock e2e revalidate after bake (MHARD-08 · Soft≠Live)

| Item | SSOT |
|------|------|
| Operator checklist | [`MCP-MOCK-E2E-REVALIDATE-AFTER-BAKE-OPERATOR-CHECKLIST.md`](./MCP-MOCK-E2E-REVALIDATE-AFTER-BAKE-OPERATOR-CHECKLIST.md) — temporary `CAPY_MODE=mock` window after MHARD-06 deploy |
| Evidence template | [`evidence/mhard08-mock-e2e-revalidate-template.md`](./evidence/mhard08-mock-e2e-revalidate-template.md) — pass/fail table only · **≠ Live Pass** |
| Locks | **Restore `CAPY_MODE=gfl_reality`** mandatory · **mock-only** mutators during window · `payout.daily` orphan → MHARD-09 |

Bearer first (order table). Filled template ≠ REQ-15 Accept.

## Daily orphan journal residual (MHARD-09 · Soft≠Live)

| Item | SSOT |
|------|------|
| Code-path inventory | [`MCP-MHARD-09-DAILY-ORPHAN-CODE-PATH-INVENTORY.md`](./MCP-MHARD-09-DAILY-ORPHAN-CODE-PATH-INVENTORY.md) |
| Residual note (data vs code) | [`evidence/mhard09-daily-orphan-journal-residual-note.md`](./evidence/mhard09-daily-orphan-journal-residual-note.md) · **≠ invent Pass** |
| Locks | MHARD-06 bake **OOS** · Live Pass **OOS** · LPOST-02 gate **not** disabled in docs |

## Image bake runtime proof (MHARD-10 · Soft≠Live)

| Item | SSOT |
|------|------|
| Recorded `docker build` + image inspect | [`evidence/mhard10-image-bake-runtime-proof-evidence.md`](./evidence/mhard10-image-bake-runtime-proof-evidence.md) — `/app/config/family-catalog/systems.json` · `/app/config/debt-limits.json` · `/app/config/advance-limits.json` Present in **built** image · `.env` Absent |
| Unit | [`../../tests/unit/mhard10-image-bake-runtime-proof-soft.test.js`](../../tests/unit/mhard10-image-bake-runtime-proof-soft.test.js) — **≠** substitute for MHARD-06 Dockerfile grep alone |
| SHA honesty | Git bake (`0d8edad` on local HEAD) **≠** Railway SUCCESS commit `3b31d63` until OP redeploy — fact-only in evidence · **≠ invent Live Pass** · **≠ REQ-15 Accept** |
| Arch seam | [`../architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md`](../architecture/15-mcp-live-hardening/04-runtime-image-host-e2e-orphan-disposition.md) § Image seam |

Railway redeploy **OOS** (OP). MHARD-06 grep PASS does not close MHARD-10.

## Journal numbers path (Soft≠Live)

Live debt/advance **figures** for operator reports inherit MCP-10 compose: two read tools · wallet `tristan` · [`MCP-DEBT-ADVANCE-COMPOSE-OPERATOR-SSOT.md`](./MCP-DEBT-ADVANCE-COMPOSE-OPERATOR-SSOT.md). Under the hood, journal amounts may flow via Actions → store/list → blob / `amounts.amount` Soft≠Live; column `amount_raw` is **not** SSOT until soft JNORM-11 Accept — do not overclaim column-primary list Pass from this residual note.

## Related evidence (≠ Live Pass)

- MCP Live hardening Pass target name (Absent until OP U3): [`evidence/live-mcp-hardening-pass-result.md`](./evidence/live-mcp-hardening-pass-result.md)
- Current Soft residual owner: [`evidence/live-mcp-hardening-pass-residual.md`](./evidence/live-mcp-hardening-pass-residual.md) (MHARD-04)
- MHARD-05 closure residual: [`evidence/mhard05-limits-soft-ne-live-residual.md`](./evidence/mhard05-limits-soft-ne-live-residual.md)

## REQ-15 footnote

Parent REQ stays **Draft** ([`../requirements/15-mcp-live-hardening.md`](../requirements/15-mcp-live-hardening.md)). This manual is a **residual/coexistence footnote** only — **not** a second REQ and **not** REQ-15 Accept.

## Verify (Soft)

```bash
test -f capybara/docs/manuals/MCP-RAILWAY-HOST.md
rg -n "G-AUTH-01|Bearer first|limits.*Absent|≠ invent Live limits Pass" capybara/docs/manuals/MCP-RAILWAY-HOST.md
cd capybara && npm test -- --grep MHARD-05
```