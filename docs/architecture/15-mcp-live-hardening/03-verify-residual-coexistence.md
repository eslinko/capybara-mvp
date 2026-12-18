# Verify, residual, coexistence

**UTC:** `2026-11-28T09:16:42Z` · slug `15-mcp-live-hardening` · Soft≠Live

## Journals depend (Q7 · H7 · AC-H07)

REQ-15 **consumes** REQ-14 / JCUT journal SoT. Hardening Pass for debt/daily that asserts journal durability is **Blocked** until JCUT Accept (or equivalent Live inject Present).

| Layer | Owner |
|-------|-------|
| Import NDJSON → PG · host inject · no file SoT | REQ-14 / arch-14 / JCUT-01…05 |
| MCP confirm / alias / stubs / money code | REQ-15 / this package |
| Evidence Pass after both | Operator (U3) |

Do **not** re-implement journalStore inject in MCP hardening stories.

## Bearer wipe residual (Q8)

Honesty residual: if operator/session wipes Bearer mid-pass, DualAuth fails — **not** an MCP confirm bug. Checklist / evidence must record auth state separately from Phase A/B.

## Evidence path (Q9 · U3)

| Item | Path |
|------|------|
| Target evidence (name) | `capybara/docs/manuals/evidence/live-mcp-hardening-pass-result.md` |
| Status until Pass | **Absent** (name ≠ create) |
| Checklist | [`../../manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md`](../../manuals/MCP-LIVE-TOOL-PASS-OPERATOR-CHECKLIST.md) |

Pass matrix (minimum): family.check · debt.summary (no token) · debt mutate Phase A→B · advance.summary · money miss → `EMCP_CONFIG_MONEY` · (post-JCUT) journal row visible via store.

## Packaging (Q10)

**N/A** — no new runtime image dependency; Soft MCP SDK already on host. Deploy = Soft code ship + Live redeploy only.

## Soft≠Live coexistence

| Concern | Rule |
|---------|------|
| Soft Git | Wire/alias/stub/money code land Soft first |
| Live | Pass only after redeploy; Soft MCP stubs ≠ Live product |
| Journals | Local NDJSON Soft residual until JCUT Live cutover |
| Confirm store | Soft RAM TTL — Live multi-instance residual unchanged (MCP-05) |

## Live debt/advance limits — Present Soft via bake (MHARD-06 · G-OPS-01 product)

| Item | Rule |
|------|------|
| Live image | Host [`../../../../Dockerfile`](../../../../Dockerfile) **Present Soft** · `config/family-catalog/` + `*-limits.example.json` baked as runtime `debt-limits.json` / `advance-limits.json` under `/app/config/` — default loader paths **Present Soft** after deploy · **≠** operator-customized Live limits Pass |
| Prior (MHARD-05) | Pre-bake honesty: limits **may be Absent** — superseded for **built image** path by MHARD-06 bake; evidence [`../../manuals/evidence/mhard05-limits-soft-ne-live-residual.md`](../../manuals/evidence/mhard05-limits-soft-ne-live-residual.md) remains historical |
| Order | Close **G-AUTH-01** / MCP-08 Bearer **before** attributing journal/limit failures to limits residual. |
| Operator SSOT | [`../../manuals/MCP-RAILWAY-HOST.md`](../../manuals/MCP-RAILWAY-HOST.md) |
| Honesty | **Present Soft via bake** **≠ invent Live limits Pass** · **≠ REQ-15 Accept** |

## debt.summary limits read fail-soft (MHARD-07 · Soft≠Live)

| Path | Rule |
|------|------|
| `debt.summary` read | Missing/unreadable `debt-limits.json` → **ok Soft** (journal debts/outstanding); gadget minutes **START_*** default — align with MHARD-01 read-only carve-out |
| Debt mutate | Still **fail-closed** `EDEBT_LIMITS` without limits file |
| Honesty | **≠ invent Live limits Pass** · bake (MHARD-06) preferred for host image ENOENT |

Operator SSOT: [`../../manuals/MCP-RAILWAY-HOST.md`](../../manuals/MCP-RAILWAY-HOST.md) · inventory: MHARD-07 t01 artifact.

## Mock e2e revalidate after bake (MHARD-08 · Soft≠Live)

| Item | Rule |
|------|------|
| When | After MHARD-06 redeploy · operator mock window on Railway host |
| SSOT | [`../../manuals/MCP-MOCK-E2E-REVALIDATE-AFTER-BAKE-OPERATOR-CHECKLIST.md`](../../manuals/MCP-MOCK-E2E-REVALIDATE-AFTER-BAKE-OPERATOR-CHECKLIST.md) |
| Evidence | [`../../manuals/evidence/mhard08-mock-e2e-revalidate-template.md`](../../manuals/evidence/mhard08-mock-e2e-revalidate-template.md) — **≠ invent Live Pass** |
| Locks | Restore `gfl_reality` · mock-only mutators · MHARD-09 orphan footnote |

## Daily orphan journal residual (MHARD-09 · Soft≠Live)

| Item | Rule |
|------|------|
| Symptom | `payout.daily` Phase B → `EJOURNAL_PERSIST_FAILED` · `LPOST-02: orphan day with positive debt` |
| Inventory SSOT | [`../../manuals/MCP-MHARD-09-DAILY-ORPHAN-CODE-PATH-INVENTORY.md`](../../manuals/MCP-MHARD-09-DAILY-ORPHAN-CODE-PATH-INVENTORY.md) |
| Residual note | [`../../manuals/evidence/mhard09-daily-orphan-journal-residual-note.md`](../../manuals/evidence/mhard09-daily-orphan-journal-residual-note.md) — data vs code · **≠ invent Pass** |
| Locks | Bake (MHARD-06) **OOS** · Live Pass **OOS** · no silent LPOST-02 disable |
| Code gate | `ledgerJsonMigratePlan.js` orphan day + owed > 0 — intentional LPOST-02 |

## Explicit not Done

Phase 4 ROADMAP Done · invent durable Bearer · invent durable confirm DB · REQ-14 SQL/import in this package · Live limits enforcement Pass from docs alone
