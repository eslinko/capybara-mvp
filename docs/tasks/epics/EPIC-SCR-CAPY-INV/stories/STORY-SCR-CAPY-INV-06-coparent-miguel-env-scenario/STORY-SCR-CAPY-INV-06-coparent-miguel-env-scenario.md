# STORY-SCR-CAPY-INV-06 — Co-parent Miguel env + scenario (G6)

## Meta
- **Key:** `STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario`
- **Epic:** `EPIC-SCR-CAPY-INV`
- **Status:** 🟢 Done (pkg-000089-20261125-capy-inv-06-coparent-miguel-env-scenario · P3 2026-11-25T15:39:12Z)
- **Parent REQ:** [`../../../../../requirements/05-family-membership-parent-adds-child.md`](../../../../../requirements/05-family-membership-parent-adds-child.md) AC-M04 · soft [`../../../../../requirements/03-family-roles-and-capability-matrix.md`](../../../../../requirements/03-family-roles-and-capability-matrix.md)
- **Gap:** [`../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md`](../../../../../analysis/gap-family-onboarding-http-invite-sign-2026-11-25.md) **G6**
- **Scenario:** [`../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md`](../../../../../manuals/FAMILY-ONBOARDING-OPERATOR-SCENARIO.md) Step 4
- **Depends:** INV-04 · INV-05 · soft children invites Done in scenario order
- **Execution skill:** `javascript-pro`
- **source:** `backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario.md`
- **decision_ref:** `capybara/docs/tasks/backlog-stories/capybara-family-invite/STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario.md`
- **Package:** `pkg-000089-20261125-capy-inv-06-coparent-miguel-env-scenario`
- **Scaffolded:** `2026-11-25T15:35:43Z`
- **P3 closed:** `2026-11-25T15:39:12Z`
- **OPEN:** 0
- **Lock:** co-parent = same invite path `role=parent` after kids (AC-M04) · `MIGUEL_ADDRESS` in `.env.example` — no private keys · equal parent after accept (REQ-03) · no second bootstrap · no opaque token · no reimplement INV-04/05

## Scope
- After children are invited/bound, founder can invite **co-parent** (Miguel) with `role=parent` on the same host invite path (AC-M04).
- Operator env names Miguel address for ops (`MIGUEL_ADDRESS` or documented equivalent) alongside Tristan/Bastian — without baking secrets.
- Scenario order lock: Miguel **after** Tristan/Bastian; equal parent rights after accept (REQ-03).

## Out of scope
- New invite role invent · opaque token · reimplement INV-04/05 · UI chrome · implement detail

## Verified current state (post-P3)
- `.env.example` `MIGUEL_ADDRESS` Present — no `MIGUEL_PRIVATE_KEY`
- Scenario Step 4 **Present G6** · soft checklist `CO-PARENT-MIGUEL-ENV-SCENARIO.md`
- Consume INV-04 create + INV-05 accept — no second bootstrap
- `tests/unit/inv06-miguel-env-scenario.test.js` · `npm test` **527**
- Live MetaMask / family onboarding Done **not** claimed (Live Residual)

## Acceptance Criteria
- [x] AC-G6-01: Operator can invite Miguel as `role=parent` after kids (scenario Step 4)
- [x] AC-G6-02: Env/example documents Miguel address key for ops (no private keys)
- [x] AC-G6-03: After accept, Miguel has parent family capabilities per catalog (equal parent — REQ-03)
- [x] AC-G6-04: Does not invent a second bootstrap for co-parent

## Technical subtasks

| ID | Folder | Status |
|----|--------|--------|
| t01 | task-scr-capybara-t01-env-example-miguel-address | 🟢 Done |
| t02 | task-scr-capybara-t02-scenario-step-4-order-lock | 🟢 Done |
| t03 | task-scr-capybara-t03-soft-live-checklist | 🟢 Done |

## Validation Gate
- [x] G6 closed when co-parent path executable on host after INV-04/05 · docs alone ≠ Done · t01–t03 Present
- Gate: [`story-acceptance-gate-STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario.md`](./story-acceptance-gate-STORY-SCR-CAPY-INV-06-coparent-miguel-env-scenario.md) **PASS** · Date 2026-11-25T15:39:12Z · npm test **527**

## Handoff
Completes people cast in family onboarding scenario (pool = AUTH-06). Docs/unit alone ≠ invent family onboarding Done / live MetaMask Pass.
