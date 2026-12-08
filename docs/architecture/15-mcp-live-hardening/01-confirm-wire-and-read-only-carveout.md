# Confirm wire and read-only carve-out

**UTC:** `2026-11-28T09:16:42Z` · slug `15-mcp-live-hardening` · Soft≠Live

## Problem (Live smoke)

1. **Phase A drop:** `executeFamilyAction` returns `{ ok:false, needsConfirm, confirmToken, preview }` but `mcpHttp` / tools-router wrap only surfaces a truncated `result` (or empty body) — client never sees `confirm_token` for Phase B.
2. **Read-only false positive:** `actionNeedsConfirmToken` treats **all** MCP `action` tools as mutating; `debt.summary` / `debt.show` (and advance twins) demand a token though FR-H01 forbids it.

## Target shape

### Confirm need (Q1)

Decide confirm **before** invoke by tool identity, not by blanket `action`:

| Tool / op | Confirm token |
|-----------|----------------|
| `debt.summary`, `debt.show` | **No** |
| `advance.summary`, `advance.show` | **No** |
| `debt.create` / `repay` / `forgive` / `fine` / … | **Yes** (Phase A then B) |
| `advance.issue` / `forgive` / `settle` / … | **Yes** |
| `family.check`, `pool.view`, … (read family) | **No** (existing) |
| Money mutators (`pool.charge`, `payout.daily`, …) | **Yes** (existing) |
| `payout.daily` Phase-A **preview** (no `confirm_token` on call) | **No execution** — returns `needs_confirm` + `preview` only (MCP-11 operator fence) |

Implementation locus (Soft Present; names illustrative): `host/mcp/actionInvoker.js` — replace/narrow `actionNeedsConfirmToken` so carve-out is keyed off `debtOp` / `advanceOp` (or equivalent registry metadata), not “any action tool”. **Operator honesty (G-PAY-01):** action 2 still requires a token for Phase B mutate; preview without token is the organic read path for family report req 3 — runbook [`../../manuals/MCP-PAYOUT-DAILY-PHASE-A-PREVIEW-FENCE.md`](../../manuals/MCP-PAYOUT-DAILY-PHASE-A-PREVIEW-FENCE.md). Soft≠Live · ≠ invent `payout.summary`.

### Phase A JSON (Q2)

When invoke returns `needsConfirm` without executing side effects, **HTTP/MCP JSON must include at top level** (or documented envelope that clients already parse):

| Field | Meaning |
|-------|---------|
| `needs_confirm` | boolean true |
| `confirm_token` | opaque string (TTL Soft RAM) |
| `preview` | see U2 — `toolId`, `action`, `previewHash`, light args |

Do **not** silently fold these into an empty `result` string. Soft residual: if DualAuth fails, still return auth error — confirm fields only apply when auth Pass and action is in confirm path.

### Phase B schema (Q3)

Add optional `confirm_token` / `confirmToken` **only** on mutating tool input schemas (debt/advance mutators + existing money mutators). Read-only tools must **omit** the field so clients do not send dead parameters.

Phase B path: client resubmits same args + token → invoker validates TTL/hash → executes → journal append (after JCUT: Postgres SoT).

### Preview contract (U2)

`preview` object for Phase A:

```text
{
  "toolId": "<mcp tool name>",
  "action": "<capability/action id>",
  "previewHash": "<stable hash of canonical args>",
  "argsLite": { /* wallet / op / amount if present — not full isolatedEnv */ }
}
```

**Out:** dumping full `isolatedEnv`, secrets, or Bearer material into preview.

## Acceptance map

| AC | Arch obligation |
|----|-----------------|
| AC-H01 | Phase A top-level fields present |
| AC-H02 | Phase B with schema token completes mutate |
| AC-H03 | `debt.summary` / `show` + advance read twins without token |

## Soft≠Live

Wire changes land in Git Soft first; Live Pass only after deploy. Confirm store remains Soft RAM TTL (MCP-05) — no invent durable confirm DB here.
