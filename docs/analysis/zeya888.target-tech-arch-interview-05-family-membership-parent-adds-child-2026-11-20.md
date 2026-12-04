# Target tech-arch interview — 05-family-membership-parent-adds-child

**UTC:** 2026-11-20T10:25:55Z (`builder_resolve_queue.py --print-utc-now`)  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `05-family-membership-parent-adds-child`

## Inputs + use-case

| Input | Path |
|-------|------|
| REQ | [`../requirements/05-family-membership-parent-adds-child.md`](../requirements/05-family-membership-parent-adds-child.md) |
| Story package / list | none |
| Arch root | [`../architecture/05-family-membership-parent-adds-child/00-overview.md`](../architecture/05-family-membership-parent-adds-child/00-overview.md) |

**Use case:** целевая tech-архитектура invite → pending membership → invitee dual-auth bind (child + co-parent) для REQ-05 — без NEW STORY/pkg/кода в этом прогоне.

**Story scope:** none (0 STORY files read).

## Level classify

| Level | Evidence | Implication |
|-------|----------|-------------|
| Mixed functional+tech | REQ-05 §1–§5 product invite/pending; pending lifecycle Silent in code | This prompt primary; tech in arch package; REQ stays product-facing |

## Operator process note

Operator authorized **auto-accept recommendations** each turn (UX convenience + elegance + architectural consistency), with reporting in dialog — decisions recorded as **accepted**. Standing order applied for themes below.

## Verbatim decision log

### DP1 — Components & pending placement (F2)

- **Question:** Where do invite + pending live vs `MembershipStore.addMembership`?
- **Options summary:** A Invite module + pending status on membership · B Separate InviteStore · C Immediate active addMembership.
- **Options analytics:** A matches FR-M01/AC-M06; B splits stores; C conflicts AC-M06.
- **Architecture fit:** A **fits** AUTH bind + ROLE membership; tension with current no-status `addMembership`.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto UX/arch) — A.

### DP2 — Success / OOS (F1)

- **Question:** Child + co-parent in one pattern?
- **Options summary:** A Both (REQ) · B Child only · C Soft-disable in this arch.
- **Agent recommendation:** A. Soft-disable OOS.
- **Operator decision:** **accepted** (auto) — A.

### DP3 — Logical contracts (F3)

- **Question:** How far to specify data?
- **Options summary:** A Logical fields only · B Invent token DDL · C Email magic link.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto) — A.

### DP4 — Runtime (F4)

- **Question:** Modules first vs host-only vs CLI-primary?
- **Options summary:** A Modules+tests; host consumes · B Host-only · C CLI-primary.
- **Agent recommendation:** A (align AUTH).
- **Operator decision:** **accepted** (auto) — A.

### DP5 — Ownership (F5)

- **Question:** Who owns invite/membership artifacts?
- **Options summary:** A Git code; external persist later; secrets env · B Bake in Git · C Multi-tenant bus.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto) — A.

### DP6 — Packaging (F6)

- **Question:** New invite image pack?
- **Options summary:** A N/A — reuse arch-04 host packaging · B Invite-only image.
- **Agent recommendation:** A. Packaging **N/A** for this focus.
- **Operator decision:** **accepted** (auto) — A.

### DP7 — Fail-closed (F7)

- **Question:** Pending capabilities / non-parent invite?
- **Options summary:** A Fail-closed · B Soft allow pending caps.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto) — A.

### DP8 — Verify (F8)

- **Question:** What proves invite architecture?
- **Options summary:** A Unit matrix (parent/pending/bind/co-parent/conflict) · B E2E MetaMask only.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto) — A.

### DP9 — Deploy residual (F9)

- **Question:** Live vs unit Done?
- **Options summary:** A Unit = module Done; live host+wallet residual · B Docs-only Done.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto) — A.

### DP10 — Integration (F10)

- **Question:** Order with AUTH / RoleGate / bootstrap?
- **Options summary:** A Parent gated createInvite; invitee AUTH bind; post-bootstrap only · B Bootstrap all children · C Role from client at bind.
- **Agent recommendation:** A. Gate closest Present: `family.members_settings`.
- **Operator decision:** **accepted** (auto) — A.

### DP11 — Privacy / security (F12)

- **Question:** Trust rules for invite?
- **Options summary:** A Address-first; frozen role; pending no caps; address↔role 1:1 · (others omitted as weaker).
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto) — A.

## Open Unknowns

- U1: Persist pending beyond in-memory (Supabase DDL).  
- U2: `family.invite_member` RoleGate id vs `family.members_settings`.  
- U3: Opaque invite id vs address+family lookup.  
- U4: Soft-disable later.

## Link matrix

| Artifact | Link |
|----------|------|
| REQ-05 | [`../requirements/05-family-membership-parent-adds-child.md`](../requirements/05-family-membership-parent-adds-child.md) |
| Arch root | [`../architecture/05-family-membership-parent-adds-child/00-overview.md`](../architecture/05-family-membership-parent-adds-child/00-overview.md) |
| Siblings | `01-invite…` · `02-bind…` · `03-gates…` |
| This report | (this file) |

## Packaging

**N/A** for this focus (modules; host packaging remains arch-04).

## Method notes

- Inputs (REQ) ≠ target tech arch ≠ new work items.  
- Packaging N/A (Git ownership ≠ image packaging does not apply to this focus).  
- Recommendation advisory; operator decides — here standing order auto-accepted (UX / elegance / consistency).
