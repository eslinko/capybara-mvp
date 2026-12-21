# MHARD-16 local mock matrix args + closure coverage — evidence (Soft≠Live)

**≠ invent Live Pass · ≠ REQ-15 Accept · ≠ lifecycle DONE**

Historical files **not rewritten**: `mhard-matrix-current-code-honesty-gap-revalidate-evidence.md` · `mhard15-local-mock-debt-repay-journal-revalidate-evidence.md` · MHARD-12 execute evidence · honesty `12:20` · current-code `12:31`

| Field | Value |
|-------|-------|
| UTC start | 2026-12-21T13:48:19.796Z |
| UTC end | 2026-12-21T13:48:35.807Z |
| Host | `http://127.0.0.1:18080` · `CAPYBARA_ENV_PATH=.env.local-e2e` |
| Host process | PID **40640** · `node host/start.js` · restarted **Mon Dec 21 15:44:32 2026** (local) · health **200** |
| Runner delta | `invokeResult` gated MCP unwrap · `activeFines` harvest · `remainder_human` strip for E41 repay |
| Supabase DB | local **55322** only · prod **not mutated** |
| Dual-auth token logged | **no** |
| Dual-auth mint | local challenge→verify ok (token redacted) |
| Matrix dump | `/tmp/mhard16-matrix-2026-12-21T134819796Z.json` (not committed) |
| Matrix ID count | **43** |
| E24 residual | no |
| E39 | pass · forgive ok |
| E54 | pass · forgive ok |
| E35 | fail · EDEBT_VALIDATION · fine not found (harvested `fineId` ≠ ledger row on contour) |
| E36 | pass · sanction_add |
| E41 | skip · no pending closure state in runner (sanction not on card after repay; not invented) |
| MHARD-12 Status | **unchanged BLOCKED** |
| MHARD-13 Status | **unchanged BLOCKED** |
| Product wire | **unchanged** (runner args only) |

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
| E26 | pass | EMCP_INVOKE · family-catalog unknown system |
| E30 | pass | needs_confirm |
| E31 | pass | debtId present |
| E32 | pass | debt.show matches |
| E33 | pass | set_due ok |
| E34 | pass | fine ok |
| E35 | fail | EDEBT_VALIDATION |
| E36 | pass | sanction_add |
| E37 | fail | EDEBT_VALIDATION |
| E38 | pass | repay mock ok |
| E39 | pass | forgive ok |
| E40 | fail | EDEBT_VALIDATION · repay operation not found: cbb9d7dd-5731-49c8-ae8d-8775f2631cbd |
| E41 | skip | no pending closure state in runner |
| E50 | pass | needs_confirm |
| E51 | pass | advanceId |
| E52 | pass | advance.show |
| E53 | pass | settle ok |
| E54 | pass | forgive ok |
| E60 | pass | still needs_confirm |
| E61 | pass | reuse token unknown |
| E62 | pass | EMCP_CONFIRM_TOKEN_MISMATCH |
| E70 | fail | Phase A needs_confirm on amount=0 |
| E71 | skip | no child dual-auth token (not invented) |

## Honesty

- skip ≠ Pass · documented_fail ≠ pass
- pass 37 · fail E35, E37, E40, E70 · documented_fail none · skip E41, E71
