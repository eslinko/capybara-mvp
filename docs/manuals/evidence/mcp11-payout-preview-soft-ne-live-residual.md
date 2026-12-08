# MCP-11 residual — payout.daily Phase-A preview Soft≠Live

- **Story:** STORY-SCR-CAPY-MCP-11-payout-daily-phase-a-preview-fence
- **Gap:** G-PAY-01 (docs preview fence)
- **Soft Present:** operator runbook [`../MCP-PAYOUT-DAILY-PHASE-A-PREVIEW-FENCE.md`](../MCP-PAYOUT-DAILY-PHASE-A-PREVIEW-FENCE.md) · bootstrap §E · arch-13/02 + arch-15/01 footnotes
- **Live mutate Pass Absent:** Phase-A `payout.daily` without token returns preview only; completing reconcile+payout requires OP-ordered Phase B with `confirm_token` — docs ≠ production payout execution Pass
- **Historical journal MCP read Absent:** no `payout.summary` tool; ambiguity (c) remains Unknown/Absent in catalog
- **≠ invent:** `payout.summary` MCP tool · historical journal Pass from preview JSON alone

Soft≠Live · JCUT-06 pagination residual may limit period completeness claims without Live list evidence.