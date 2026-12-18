# MCP mock e2e revalidate after bake — operator checklist (Soft≠Live · MHARD-08)

**Story:** `STORY-SCR-CAPY-MHARD-08-mock-e2e-revalidate-after-bake` · **pkg:** `pkg-000196`  
**Skill:** javascript-pro · **Soft≠Live** · **≠ invent Live Pass / REQ-15 Accept**  
**Depends:** MHARD-06 image bake · MHARD-07 `debt.summary` fail-soft  
**Evidence template:** [`evidence/mhard08-mock-e2e-revalidate-template.md`](evidence/mhard08-mock-e2e-revalidate-template.md)  
**Host (example):** `https://capybara-mvp.up.railway.app` · **≠** production `gfl_reality` mutators on real journals

## Purpose

After redeploy with MHARD-06 baked limits/catalog, operator re-runs a **temporary mock window** (`CAPY_MODE=mock`) on the Railway family host. This proves post-bake wiring in mock — **not** a Live MCP hardening Pass.

## Honesty locks (AC-H08-03)

| Lock | Rule |
|------|------|
| Mock window | Set `CAPY_MODE=mock` **only** for this exercise; **restore `CAPY_MODE=gfl_reality`** before leaving the session |
| Mutators | **Mock-only** — no `gfl_reality` debt/advance/payout mutates on real child data during this window |
| Pass | Filling the evidence template ≠ Live Pass · ≠ REQ-15 Accept |
| Orphan residual | `payout.daily` / `EJOURNAL_PERSIST_FAILED` class → record fail row · root-cause **MHARD-09** · not fixed here |
| Bearer | **G-AUTH-01 first** — [`MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md`](MCP-DUALAUTH-BEARER-REFRESH-RUNBOOK.md) |

## Preconditions

1. Railway deploy includes MHARD-06 bake (catalog + example limits in image) — [`MCP-RAILWAY-HOST.md`](MCP-RAILWAY-HOST.md).
2. `CAPY_MCP_ENABLED=1` on host (not baked secret).
3. DualAuth Bearer for parent actor ready (out-of-band challenge/verify).

## Ordered steps (AC-H08-01)

| # | Step | Tool / action | Pass criterion (mock) |
|---|------|---------------|------------------------|
| 0 | **Record** start UTC + prior `CAPY_MODE` value | Railway env | Written in evidence template |
| 1 | Set **`CAPY_MODE=mock`** | Railway variable · redeploy/restart if required | Host picks up mock router |
| 2 | **Bearer** | `/auth/challenge` → sign → `/auth/verify` | MCP `tools/call` accepts Bearer |
| 3 | `family.check` | wallet e.g. `tristan` | Response shows **`mode=mock`** |
| 4 | `debt.summary` | read-only | **ok** (post MHARD-07 fail-soft; baked limits optional) |
| 5 | `debt.create` **Phase A** | confirm preview | `needs_confirm` / Phase A payload Present |
| 6 | `debt.create` **Phase B** | confirm token | Mock mutate completes or honest fail row |
| 7 | `advance.issue` **Phase A→B** | mock issue path | Same pattern as debt mutate |
| 8 | `activity.validate_payout` | **skipPayout** Soft path per operator SSOT | Record pass/fail · do not invent payout Live Pass |
| 9 | **Restore `CAPY_MODE=gfl_reality`** | Railway env · redeploy/restart | **Mandatory** before session end |
| 10 | Fill evidence template | [`mhard08-mock-e2e-revalidate-template.md`](evidence/mhard08-mock-e2e-revalidate-template.md) | pass/fail table complete |

## Verify (Soft)

```bash
test -f capybara/docs/manuals/MCP-MOCK-E2E-REVALIDATE-AFTER-BAKE-OPERATOR-CHECKLIST.md
cd capybara && npm test -- --grep MHARD-08
```