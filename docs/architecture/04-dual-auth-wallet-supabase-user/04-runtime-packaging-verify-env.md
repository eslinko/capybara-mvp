# 04 — Runtime, packaging, verify, env, deploy-residual

**Package:** [`00-overview.md`](./00-overview.md)  
**UTC:** 2026-11-20T07:29:49Z

## Runtime topology (F4-A)

| Surface | Role |
|---------|------|
| Family host | Production entry: auth edge + DualAuthGate + in-process core |
| Wallet UI | Challenge request + sign (non-custodial) |
| CLI / ROLE adapter | Operator/dev coexistence; dual-auth AC product gate **not** claimed Done on CLI |

Production start command: **family host entry** (exact binary/script name Unknown until Phase 1 packaging implement).

## Packaging (F6-A) — pack applied

| Rule | Meaning |
|------|---------|
| Git ownership ≠ image packaging | Source in Git; image carries host entry + core — not live sessions/membership rows |
| Image contents | Production auth/family entry, not only `src` unit-test tree |
| External | Supabase project; per-family Railway service |
| Do not bake | Secrets, session stores, or «auth fixtures» as production proof |

## Env / fail-closed / health (F7-A)

**Classes** (exact key names Unknown — U1):

- Supabase project URL / server credentials for bind  
- Session secret / signing material for server session  
- Challenge TTL / binding config  

Missing required class → fail-closed (no dual-auth, no family capabilities). Health endpoint must not leak secrets.

## Verify surfaces (F8-A)

| Surface | What |
|---------|------|
| Unit / src | Challenge verify logic; DualAuthGate deny without session; `userId` bind into ActorContext |
| Production entry | Smoke: challenge → verify → session → gated family call on host entry |

Unit-only green ≠ packaging Done.

## Deploy residual (F9-A)

| Gate | Meaning |
|------|---------|
| Live proof | Railway family instance + real Supabase + real wallet signature |
| Local substitute | Mock verifier allowed only if labeled **residual** — not Phase Done for dual-auth |

## Related Target Path

REQ notes Railway / Supabase implement as Phase 1–2; this doc is target architecture only — not a claim of runtime Present.
