# MHARD-15 local mock debt repay journal revalidate — evidence (Soft≠Live)

**≠ invent Live Pass · ≠ REQ-15 Accept · ≠ lifecycle DONE**

Historical MHARD-12 files **not rewritten**: `mhard12-local-mock-mcp-e2e-execute-evidence.md` · `mhard12-local-mock-mcp-e2e-rerun-after-lpost14.md`

| Field | Value |
|-------|-------|
| UTC start | 2026-12-21T11:14:18.640Z |
| UTC end | 2026-12-21T11:14:31.761Z |
| Host | `http://127.0.0.1:18080` · `CAPYBARA_ENV_PATH=.env.local-e2e` |
| Supabase DB | local **55322** only · prod **not mutated** |
| Dual-auth token logged | **no** |
| Dual-auth mint | local challenge→verify ok (token redacted) |
| Backfill t01 | **no-op** · null before=0 · updated=0 · no mock repay with NULL amount_raw |
| debt.summary t02 (standalone probe) | bastian FAIL unknown · tristan FAIL unknown (no MCP initialize in probe) |
| debt.summary t02 (matrix E10/E11) | **pass** · no `EDEBT_CORRUPT` on repay rows |
| AC-H15-02 debt.summary | **PASS** matrix contour · **≠** standalone probe |
| Matrix dump | `/tmp/mhard15-matrix-2026-12-21T111418640Z.json` (not committed) |
| E24 residual | no |
| E32–E40 pass/fail only | 9/9 · skip in band=0 |
| MHARD-12 Status | **unchanged BLOCKED** |
| MHARD-13 Status | **unchanged BLOCKED** |
| MHARD-12 historical files | **not rewritten** by this script · execute-evidence working-tree may retain MHARD-14 appendix (F-REG-01) |

## Runthrough matrix E00–E71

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
| E24 | pass | payout.daily B ok (≠ residual block) |
| E25 | pass | validate ok |
| E26 | pass | EMCP_INVOKE |
| E30 | pass | needs_confirm |
| E31 | pass | debtId present |
| E32 | pass | debt.show matches |
| E33 | pass | set_due ok |
| E34 | pass | fine ok |
| E35 | fail | no fineId after E34 |
| E36 | fail | EDEBT_VALIDATION |
| E37 | fail | E36=EDEBT_VALIDATION |
| E38 | pass | repay mock ok |
| E39 | fail | EMCP_CONFIRM_TOKEN_MISMATCH |
| E40 | fail | EDEBT_VALIDATION |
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
| E71 | skip | no child dual-auth token (not invented) |

## Skip / fail honesty (t04)

- E32–E40 run or honest fail: 9/9 recorded pass/fail (skip count=0)
- E41/E71 skip ≠ Pass: E41=skip · E71=skip
- EDEBT_CORRUPT residual rows: none · **≠ product Pass**

## LPOST-15 seam

- Mapper `repay → repay-settled` on disk (LPOST-15 P8) · local backfill ≠ code seam

## P6 gap hygiene (F-REG-01 · F-EVID-01)

- `mhard12-local-mock-mcp-e2e-execute-evidence.md` working tree **dirty** (+9/-1) from MHARD-14 probe appendix · **not** modified by `mhard15-execute-local-revalidate.js` @ P6 re-run `2026-12-21T11:14:31Z`
- `mhard12-local-mock-mcp-e2e-rerun-after-lpost14.md` unchanged by MHARD-15 mutator
- Evidence lexicon: dual-auth token (no secret values logged)
