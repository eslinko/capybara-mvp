# Target tech-arch interview — 06-role-scoped-capability-catalog

**UTC:** 2026-11-20T12:40:46Z (`builder_resolve_queue.py --print-utc-now`)  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `06-role-scoped-capability-catalog`

## Inputs + use-case

| Input | Path |
|-------|------|
| REQ | [`../requirements/06-role-scoped-capability-catalog.md`](../requirements/06-role-scoped-capability-catalog.md) |
| Story package / list | none |
| Arch root | [`../architecture/06-role-scoped-capability-catalog/00-overview.md`](../architecture/06-role-scoped-capability-catalog/00-overview.md) |

**Use case:** целевая tech-архитектура catalog bind / AC-C06 (alias vs expand) для REQ-06 — без NEW STORY/pkg/кода в этом прогоне.

**Story scope:** none (0 STORY files read).

## Level classify

| Level | Evidence | Implication |
|-------|----------|-------------|
| Mixed functional+tech | §2–§3 / AC-C01…C05 product catalog; §0 + AC-C06 alias/expand Unknown | Tech → arch package; REQ stays product-facing |

## Operator process note

Operator authorized **auto-accept recommendations** each turn (UX convenience + architectural elegance/consistency across arch-03…05 and as-is RoleGate), with reporting in dialog — decisions recorded as **accepted** (advisory recommendation taken).

## Verbatim decision log

### DP1 — Catalog strategy (AC-C06 / F3)

- **Question:** Expand RoleGate to §3 ids vs alias layer vs hybrid?
- **Options summary:** A expand §3 · B alias (coarse stay) · C hybrid.
- **Options analytics:** A direct AC-C06 but migrates INV/AUTH callers; B least churn, REQ allows alias; C needs expand criteria.
- **Architecture fit:** B fits coexistence + §0 honesty; tension with “single dictionary” mitigated by documented map.
- **Agent recommendation:** B.
- **Operator decision:** **accepted** (auto UX/arch) — B.

### DP2 — Components / trust (F2)

- **Question:** Where does alias sit vs RoleGate?
- **Options summary:** A before `decide` · B duplicate §3 in ALLOW_BY_ROLE · C alias only at MCP edge.
- **Options analytics:** A one fail-closed path; B conflicts DP1-B; C splits CLI/MCP contracts (arch-03 conflict).
- **Architecture fit:** A fits arch-03 shared RoleGate.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** (auto) — A.

### DP3 — Alias map shape (F3)

- **Question:** Full §3 map vs seed from §0 divergence vs ad-hoc?
- **Options summary:** A full §3 · B §0 seed + unmapped deny · C ad-hoc.
- **Agent recommendation:** B (honesty; no invent).
- **Operator decision:** **accepted** (auto) — B.

### DP4 — Forbidden mint/deploy (AC-C05 / F7)

- **Question:** Deny-always ids vs unknown-only vs OOS?
- **Options summary:** A deny-always · B unknown only · C OOS.
- **Agent recommendation:** A (same pattern as `membership.change_role`).
- **Operator decision:** **accepted** (auto) — A.

### DP5 — Ownership / SSOT (F5)

- **Question:** Who owns product vs alias vs runtime ids?
- **Options summary:** (implicit) triple split vs single collapsed table.
- **Agent recommendation:** REQ §3 product · arch alias tech · `capabilities.js` runtime; no second P/C matrix in arch.
- **Operator decision:** **accepted** (auto).

### DP6 — Runtime / packaging / verify / deploy / migration (F4–F10)

- **Question:** Topology, packaging, verify, residual, caller migration?
- **Options summary:** in-process + packaging N/A + unit alias/gate + MCP OOS + coarse callers stay.
- **Agent recommendation:** that bundle (align arch-03/04/05).
- **Operator decision:** **accepted** (auto).

### DP7 — F1 success / conscious OOS

- **Question:** What counts as success vs OOS for this focus?
- **Options summary:** success = §3 product SSOT + alias→coarse + AC-C05 deny-always + AC-C06-ready; OOS = MCP implement, expand wave, Railway, NEW STORY.
- **Agent recommendation:** that split (REQ §1/§4).
- **Operator decision:** **accepted** (auto).

## Open Unknowns

- U1: Timing/criteria for unmapped (`advance.*`, `family.overview`, …) → alias or selective expand.
- U2: Physical MCP/host entry (REQ §4 OOS).
- U3: Later hybrid expand after alias stabilization?

## Link matrix

| Artifact | Link |
|----------|------|
| REQ-06 | [`../requirements/06-role-scoped-capability-catalog.md`](../requirements/06-role-scoped-capability-catalog.md) |
| Arch root | [`../architecture/06-role-scoped-capability-catalog/00-overview.md`](../architecture/06-role-scoped-capability-catalog/00-overview.md) |
| Siblings | `01-catalog-ssot-and-alias` · `02-rolegate-bind-and-forbidden` · `03-coexistence-and-verify` |
| This report | (this file) |

## Packaging

**N/A** for this focus (in-process RoleGate/alias; no image packaging pack).

## Method notes

- Inputs (REQ) ≠ target tech arch ≠ new work items.  
- Packaging **N/A** — «Git ownership ≠ image packaging» not applied.  
- Recommendation advisory; operator decides — here operator pre-authorized auto-accept of UX/elegance recommendations.
