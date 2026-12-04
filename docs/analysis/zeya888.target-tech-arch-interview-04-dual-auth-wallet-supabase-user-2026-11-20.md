# Target tech-arch interview — 04-dual-auth-wallet-supabase-user

**UTC:** 2026-11-20T07:29:49Z (`builder_resolve_queue.py --print-utc-now`)  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `04-dual-auth-wallet-supabase-user`

## Inputs + use-case

| Input | Path |
|-------|------|
| REQ | [`../requirements/04-dual-auth-wallet-supabase-user.md`](../requirements/04-dual-auth-wallet-supabase-user.md) |
| Story package / list | none |
| Arch root | [`../architecture/04-dual-auth-wallet-supabase-user/00-overview.md`](../architecture/04-dual-auth-wallet-supabase-user/00-overview.md) |

**Use case:** целевая tech-архитектура dual-auth (wallet proof → Supabase user → session → gate before RoleGate, bootstrap pool+founder) для REQ-04 — без NEW STORY/pkg/кода в этом прогоне.

**Story scope:** none (0 STORY files read).

## Level classify

| Level | Evidence | Implication |
|-------|----------|-------------|
| Mixed functional+tech | REQ-04 §1–§5 product dual-auth/bootstrap; SIWE/host/packaging Silent | This prompt primary; tech in arch package; REQ stays product-facing; packaging pack mandatory (deployability-gap) |

## Operator process note

Operator authorized **auto-accept recommendations** each turn (UX convenience + elegance + architectural consistency across key positions), with reporting in dialog — decisions recorded as **accepted** (advisory recommendation taken). Standing order applied for F1–F12 themes below.

## Verbatim decision log

### DP1 — Components & trust boundaries (F2)

- **Question:** Where do signature verify, Supabase bind, and dual-auth gate live vs `packages/core`?
- **Options summary:** A Auth edge + DualAuthGate before RoleGate · B All inside core · C Edge-only, core without auth precondition.
- **Options analytics:** A matches server session + AC-A01/A03 and keeps RoleGate role-only; B pulls secrets/HTTP into money-core (tension); C conflicts AC-A01 on family entry.
- **Architecture fit:** A **fits** arch-03 (RoleGate in-process; dual-auth was OOS there) + ROLE `userId` slot.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto UX/arch) — A.

### DP2 — Success / OOS for focus (F1)

- **Question:** Is bootstrap pool+founder in this arch package?
- **Options summary:** A In scope with login · B Login only · C Founder without session model.
- **Options analytics:** A covers AC-A05/A06; B tensions AC-A05; C weak family onboarding UX.
- **Architecture fit:** A **fits** REQ §3.
- **Agent recommendation:** A. OOS: invite (05), catalog (06), custody, rebind.
- **Operator decision:** **accepted** (auto) — A.

### DP3 — Data / logical contracts (F3)

- **Question:** How far to specify data without inventing fields?
- **Options summary:** A Logical entities only · B Full Supabase DDL invent · C Role-only JWT without membership.
- **Options analytics:** A fits analysis.mdc + ROLE; B invent fields; C conflicts «role on membership».
- **Architecture fit:** A **fits**; B **conflicts**; C **conflicts**.
- **Agent recommendation:** A (`AuthChallenge`, `AddressProof`, `SupabaseUserLink`, `Session`, `FamilyBootstrap`, `Membership.userId`).
- **Operator decision:** **accepted** (auto) — A.

### DP4 — Runtime topology (F4)

- **Question:** Production topology for dual-auth vs CLI?
- **Options summary:** A Host-primary hybrid; CLI residual · B Dual-auth in CLI · C Edge-only without core gate.
- **Options analytics:** A MetaMask UX + per-family deploy; B poor terminal UX; C conflicts AC-A01.
- **Architecture fit:** A **fits** «deploy на семью» + arch-03 «CLI or future host».
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto) — A.

### DP5 — Ownership matrix (F5)

- **Question:** Who owns code, users, runtime, secrets, keys?
- **Options summary:** A Git / Supabase / Railway / env / non-custodial · B Everything in Git volumes · C Shared multi-tenant without per-family.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto) — A.

### DP6 — Packaging seam (F6)

- **Question:** How does Git ownership relate to the runtime image?
- **Options summary:** A Image = host entry + core; no live session bake; verify production entry · B Unit-src image only · C Bake auth fixtures as proof.
- **Architecture fit:** A **fits** deployability-gap; packaging pack **applied**.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto) — A.

### DP7 — Env / fail-closed (F7)

- **Question:** Behavior when Supabase/session/challenge config missing?
- **Options summary:** A Fail-closed · B Soft anonymous family · C Secrets in client bundle.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto) — A.

### DP8 — Verify surfaces (F8)

- **Question:** What proves dual-auth architecture readiness?
- **Options summary:** A Unit (verify/gate/bind) + production-entry smoke · B Unit only · C Live MetaMask E2E only.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto) — A.

### DP9 — Deploy residual (F9)

- **Question:** What counts as Done vs residual?
- **Options summary:** A Live Railway+Supabase+wallet = proof; local mock = residual · B Local mock = Done · C Docs-only = Done.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto) — A.

### DP10 — Integration / migration (F10)

- **Question:** Order relative to RoleGate and membership?
- **Options summary:** A Auth → session → membership → DualAuthGate → RoleGate → action · B Role from JWT · C Ignore userId slot.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto) — A.

### DP11 — Privacy / security (F12)

- **Question:** Custody and PII for login?
- **Options summary:** A Non-custodial; server session; minimal address+userId; money-sign OOS · B Server custodial login keys · C Long-lived client private key store.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto) — A.

## Open Unknowns

- U1: Exact env var names / Supabase project layout.  
- U2: Supabase Auth provider vs custom user rows + RLS.  
- U3: Session transport (cookie vs bearer).  
- U4: CLI DualAuthGate obligation beyond residual.  
- U5: Membership persistence DDL.

## Link matrix

| Artifact | Link |
|----------|------|
| REQ-04 | [`../requirements/04-dual-auth-wallet-supabase-user.md`](../requirements/04-dual-auth-wallet-supabase-user.md) |
| Arch root | [`../architecture/04-dual-auth-wallet-supabase-user/00-overview.md`](../architecture/04-dual-auth-wallet-supabase-user/00-overview.md) |
| Siblings | `01-trust…` · `02-logical…` · `03-bootstrap…` · `04-runtime…` |
| This report | (this file) |

## Packaging

**Decided** — theme pack applied (host image entry; Git ≠ live session/membership data).

## Method notes

- Inputs (REQ) ≠ target tech arch ≠ new work items.  
- Git ownership ≠ image packaging (packaging pack applied).  
- Recommendation advisory; operator decides — here standing order auto-accepted recommendations (UX / elegance / architectural consistency).
