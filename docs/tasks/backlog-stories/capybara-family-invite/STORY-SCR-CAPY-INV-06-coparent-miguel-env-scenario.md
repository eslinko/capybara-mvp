# STORY-SCR-CAPY-INV-06 — Co-parent Miguel env + scenario (G6)

## Meta
- **Key:** `STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario`
- **Epic:** `EPIC-SCR-CAPY-INV`
- **Status:** 🟢 Done (P3 2026-11-25T15:39:12Z) → [pipeline](../../epics/EPIC-SCR-CAPY-INV/stories/STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario/) · pkg-000089 · gate PASS · npm 527
- **Parent REQ:** [`../../requirements/05-family-membership-parent-adds-child.md`](../../requirements/05-family-membership-parent-adds-child.md) AC-M04 · soft [`03-family-roles-and-capability-matrix.md`](../../requirements/03-family-roles-and-capability-matrix.md)
- **Gap:** [`../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G6**
- **Scenario:** [`../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 4
- **Depends:** INV-04 · INV-05 · soft children invites Done in scenario order
- **Drafted:** `2026-11-25T13:44:45Z`

## Scope (requirements only)
- After children are invited/bound, founder can invite **co-parent** (Miguel) with `role=parent` on the same host invite path (AC-M04).
- Operator env names Miguel address for ops (`MIGUEL_ADDRESS` or documented equivalent) alongside Tristan/Bastian — without baking secrets.
- Scenario order lock: Miguel **after** Tristan/Bastian; equal parent rights after accept (REQ-03).

## Out of scope
- New invite role invent · opaque token · reimplement INV-04/05 · UI chrome · implement detail

## Verified current state
- Core + host INV-04/05 Present; `MIGUEL_ADDRESS` Present in `.env.example` (no private key); Scenario Step 4 Present G6; live Pass Residual.

## Acceptance Criteria
- [x] AC-G6-01: Operator can invite Miguel as `role=parent` after kids (scenario Step 4)
- [x] AC-G6-02: Env/example documents Miguel address key for ops (no private keys)
- [x] AC-G6-03: After accept, Miguel has parent family capabilities per catalog (equal parent — REQ-03)
- [x] AC-G6-04: Does not invent a second bootstrap for co-parent

## Technical solution

Co-parent = same address-first invite with `role=parent` (AC-M04) **after** children; consume INV-04/05 host path; ops env names Miguel address (no secrets); equal parent after accept (REQ-03). No second bootstrap. Cite: arch-05 AC-M04 · [`FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 4 · gap G6.

## Technical subtasks

| ID | Название | Кратко |
|----|----------|--------|
| t01 | Env/example Miguel address | Document `MIGUEL_ADDRESS` (or equivalent) in `.env.example` — no private keys |
| t02 | Scenario Step 4 order lock | Miguel after Tristan/Bastian; invite `role=parent`. **Consume:** scenario · **AC-M04** |
| t03 | Soft live checklist | Consume INV-04 create + INV-05 accept; verify equal parent caps (REQ-03) · no second bootstrap |

## Validation Gate
- [x] G6 closed when co-parent path executable on host after INV-04/05 · docs alone ≠ Done · t01–t03 Present · P3 gate PASS 2026-11-25T15:39:12Z

## Handoff
Completes people cast in family onboarding scenario (pool = AUTH-06).
