# MHARD-12 local mock MCP e2e — evidence (Soft≠Live)

**≠ invent Live Pass · ≠ REQ-15 Accept · ≠ lifecycle DONE**

| Field | Value |
|-------|-------|
| UTC probe | 2026-12-19T13:39:15.776Z |
| Overall | **BLOCKED** (E24 residual · ≠ product Pass) |
| AC-H12-01 stack | pass |
| AC-H12-02 host+env | pass |
| Local journal SoT | memberships=3 posting=61 allowance_line=352 allowance=26 |
| Supabase config | Present api **55321** · Amanita **untouched** |
| `.env.local-e2e` | Present (gitignored) |
| Supabase runtime | up (55321) |
| Host http://127.0.0.1:18080/health | HTTP 200 |
| Bearer logged | **no** (this file) |
| Bearer mint | local challenge→verify ok (token redacted) |
| Prod DB / Railway | **not mutated** |
| tools/list count | 23 |
| Child membership (E16) | m-invitee-1-1795812745973 |
| Matrix P0 pass | 6/6 |
| Matrix rows recorded | 43/43 |

## Runthrough §5 matrix (live host)

| ID | Result | Notes |
|----|--------|-------|
| E00 | pass | GET /health 200 ok:true |
| E01 | pass | 23 tools |
| E02 | pass | EAUTH_DUAL_DENY |
| E03 | pass | EAUTH_SESSION_INVALID class |
| E04 | pass | ok mode=mock |
| E05 | pass | CAPY_MODE=mock · local URL |
| E10 | pass | debt.summary ok |
| E11 | pass | debt.summary ok |
| E12 | pass | EDEBT_VALIDATION |
| E13 | pass | EDEBT_VALIDATION |
| E14 | pass | bastian+tristan ok mode=mock |
| E15 | pass | EADVANCE_VALIDATION |
| E16 | pass | statement sections present |
| E17 | pass | ok empty or sparse sections |
| E20 | pass | capy.sweep ok mock |
| E21 | pass | needs_confirm |
| E22 | pass | pool.charge B ok |
| E23 | pass | needs_confirm |
| E24 | residual | EJOURNAL_PERSIST_FAILED residual row MHARD-09 |
| E25 | pass | validate ok |
| E26 | pass | EMCP_INVOKE |
| E30 | pass | needs_confirm |
| E31 | pass | debtId present (wallet=tristan) |
| E32 | pass | debt.show matches |
| E33 | pass | set_due ok |
| E34 | pass | fine ok |
| E35 | skip | no fineId in host payload |
| E36 | fail | EDEBT_VALIDATION (gadget sanction needs dates) |
| E37 | skip | no sanctionId |
| E38 | pass | repay mock ok |
| E39 | skip | forgive create failed (limits/journal) |
| E40 | skip | no operationId / pending reconcile for mock repay |
| E41 | skip | no pending closure state in runner |
| E50 | pass | needs_confirm |
| E51 | pass | advanceId |
| E52 | pass | advance.show |
| E53 | pass | settle ok |
| E54 | pass | honest EADVANCE_VALIDATION |
| E60 | pass | still needs_confirm |
| E61 | pass | reuse token unknown |
| E62 | pass | EMCP_CONFIRM_TOKEN_MISMATCH |
| E70 | pass | documented FAIL: Phase A on amount=0 |
| E71 | skip | no child Bearer (not invented) |

## E24 residual honesty

- E24 **residual** (yes) ≠ product Pass · feeds MHARD-13 disposition
- Re-run note: repeated full matrix without journal restore may hit `EDEBT_CORRUPT` on E31 — restore SoT from `/tmp` dump before another mutator sweep
- Checklist SSOT: `docs/manuals/MCP-MOCK-E2E-REVALIDATE-AFTER-BAKE-OPERATOR-CHECKLIST.md`
- Restore from local dump in `/tmp` only — not committed
- Host left **up** for VAL P4 re-probe