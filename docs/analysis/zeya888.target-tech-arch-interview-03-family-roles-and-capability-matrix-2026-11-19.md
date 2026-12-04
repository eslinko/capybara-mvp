# Target tech-arch interview — 03-family-roles-and-capability-matrix

**UTC:** 2026-11-19T21:10:50Z (`builder_resolve_queue.py --print-utc-now`)  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `03-family-roles-and-capability-matrix`

## Inputs + use-case

| Input | Path |
|-------|------|
| REQ | [`../requirements/03-family-roles-and-capability-matrix.md`](../requirements/03-family-roles-and-capability-matrix.md) |
| Story package / list | none |
| Arch root | [`../architecture/03-family-roles-and-capability-matrix/00-overview.md`](../architecture/03-family-roles-and-capability-matrix/00-overview.md) |

**Use case:** целевая tech-архитектура ролевой модели и enforcement (RoleGate / ActorContext / CLI adapter) для REQ-03 — без NEW STORY/pkg/кода в этом прогоне.

**Story scope:** none (0 STORY files read).

## Level classify

| Level | Evidence | Implication |
|-------|----------|-------------|
| Functional-heavy | REQ-03 §1–§5 product roles/matrix; dual-auth/catalog OOS to siblings | This prompt primary; tech in arch package; REQ stays product-facing |

## Operator process note

Operator authorized **auto-accept recommendations** each turn (UX convenience + architectural consistency), with reporting in dialog — decisions recorded as **accepted** (advisory recommendation taken).

## Verbatim decision log

### DP1 — RoleGate placement (F2)

- **Question:** Where does role enforcement live vs CapybaraRouter/actions?
- **Options summary:** A gate inside each Action · B shared RoleGate before Action · C only at future MCP/API edge.
- **Options analytics:** A duplicates/misses checks; B one SSOT fits REQ §2; C leaves CLI ungated → conflicts REQ §1.
- **Architecture fit:** B fits etalon action+domain CLI packages; as-is no gate (`WalletRegistry.js:5-6` names-as-roles) = tension.
- **Agent recommendation:** B.
- **Operator decision:** **accepted** (auto UX/arch) — B.

### DP2 — Logical domain model (F3)

- **Question:** How to represent Family / role / actor for AC-R02/R05/R06/R07?
- **Options summary:** A wallet name = role · B Family + Membership + ActorContext · C role only in session JWT.
- **Agent recommendation:** B.
- **Operator decision:** **accepted** (auto) — B. Storage schema Unknown until REQ-04.

### DP3 — WalletRegistry coexistence (F10)

- **Question:** How to migrate from env wallet names without breaking CLI?
- **Options summary:** A delete env names now · B compatibility adapter · C two forever worlds.
- **Agent recommendation:** B.
- **Operator decision:** **accepted** (auto) — B.

### DP4 — Capability id SSOT (REQ-06 stitch)

- **Question:** Where do capability ids for RoleGate live?
- **Options summary:** A duplicate matrix in arch-03 · B bind REQ-06 catalog · C hardcode per action.
- **Agent recommendation:** B.
- **Operator decision:** **accepted** (auto) — B.

### DP5 — Child resource scope (AC-R04)

- **Question:** How to prevent id substitution?
- **Options summary:** A trust client childId · B scope from ActorContext · C UI-only.
- **Agent recommendation:** B.
- **Operator decision:** **accepted** (auto) — B.

### DP6 — Runtime for this focus (F4)

- **Question:** Where does RoleGate run given REQ-03 OOS on Railway/MCP?
- **Options summary:** A in-process next to core/actions · B separate auth microservice.
- **Agent recommendation:** A. Packaging N/A.
- **Operator decision:** **accepted** (auto) — A.

### DP7 — Attribution privacy (F12)

- **Question:** What to log for AC-R05?
- **Options summary:** (implicit) minimal actor fields vs broad PII.
- **Agent recommendation:** membership id + role + address; no extra PII for this focus.
- **Operator decision:** **accepted** (auto).

## Open Unknowns

- U1: Physical Membership store (Supabase / other) — REQ-04 / Phase 2.
- U2: Railway production entry — ROADMAP Phase 1+.
- U3: Deprecation date for wallet-name adapter.

## Link matrix

| Artifact | Link |
|----------|------|
| REQ-03 | [`../requirements/03-family-roles-and-capability-matrix.md`](../requirements/03-family-roles-and-capability-matrix.md) |
| Arch root | [`../architecture/03-family-roles-and-capability-matrix/00-overview.md`](../architecture/03-family-roles-and-capability-matrix/00-overview.md) |
| Siblings | `01-domain-model…` · `02-rolegate…` · `03-cli-coexistence…` |
| This report | (this file) |

## Method notes

- Inputs (REQ) ≠ target tech arch ≠ new work items.  
- Packaging **N/A** for this focus (no image packaging pack applied).  
- Recommendation advisory; operator decides — here operator pre-authorized auto-accept of recommendations.
