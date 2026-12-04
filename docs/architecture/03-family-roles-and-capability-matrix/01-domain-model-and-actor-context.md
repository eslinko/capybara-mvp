# Domain model and ActorContext

**Package:** [`00-overview.md`](./00-overview.md)  
**REQ:** [`../../requirements/03-family-roles-and-capability-matrix.md`](../../requirements/03-family-roles-and-capability-matrix.md) §2, AC-R01…R08  
**Interview:** DP2, DP5, DP7 accepted (auto UX/arch)

## Logical entities (no invented storage schema)

| Entity | Meaning | Constraints from REQ |
|--------|---------|----------------------|
| Family | Boundary of pool + members | One deploy instance per family at product level (REQ-04 bootstrap; pointer only) |
| Membership | user × family × role × address | role ∈ {`parent`,`child`}; address → one role globally; role immutable |
| ActorContext | Call-time identity | membership id, role, address, active family id; used by RoleGate and journals |

Multi-family: same user may have several Memberships (different families); still one address → one role (AC-R06/R07).

## ActorContext (logical contract)

Inputs to every gated action:

- `actorMembershipId` (stable id — storage format Unknown until REQ-04)  
- `role`  
- `address`  
- `familyId`  
- optional `userId` when Supabase bind exists (REQ-04)

Child scope (AC-R04): any `resourceChildId` / address in the call must be **self** for role=child. Parent: resources limited to members of `familyId`.

Attribution (AC-R05, DP7): persist actor membership id + role + address on parent mutations; do not expand PII beyond that for this focus.

## Mapping to as-is (temporary)

| Legacy | Target |
|--------|--------|
| Wallet name `tristan` / `bastian` | Membership role=`child` + that address (via adapter) |
| Wallet name `parent` | Membership role=`parent` + parent address; **not** sufficient as sole attribution — need distinct parent membership when ≥2 parents |

## Not in this doc

Supabase table DDL · invite rows (REQ-05) · capability id list (REQ-06).
