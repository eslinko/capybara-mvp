# Target tech-arch interview — 01-child-debt-accounting

**UTC:** 2026-10-26T14:43:07Z (`builder_resolve_queue.py --print-utc-now`)  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `01-child-debt-accounting`

## Inputs + use-case

| Input | Path |
|-------|------|
| REQ | [`../requirements/01-child-debt-accounting.md`](../requirements/01-child-debt-accounting.md) |
| Story package / list | none |
| Arch root | [`../architecture/01-child-debt-accounting/00-overview.md`](../architecture/01-child-debt-accounting/00-overview.md) |

**Use case:** зафиксировать целевую техническую реализацию учёта долгов ребёнка в существующем Capybara CLI (target tech arch), без NEW STORY/pkg/кода в этом прогоне.

**Story scope:** none (0 STORY files read).

## Level classify

| Level | Evidence | Implication |
|-------|----------|-------------|
| Mixed functional+tech | REQ FR/AC product; §9–§10 tech rules without path-level schema | This prompt primary; tech in arch; REQ stays product-facing |

## Verbatim decision log

### Q1 — Debt journal family (F3)

- **Question:** Separate Debt NDJSON vs extend payment `*.ndjson` vs hybrid.
- **Options summary:** A separate · B extend same files · C hybrid ledger + payment link.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** — answer **A**.

### Q2 — Debt file partitioning (F3)

- **Question:** Per-child vs single ledger vs per-debt_id files.
- **Options summary:** A per-child under scope · B one ledger · C file per debt_id.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** — answer **A**.

### Q3 — CLI surface (F2)

- **Question:** One action + env sub-op vs many action numbers vs argv.
- **Options summary:** A one action + env · B multiple actions · C argv after `--`.
- **Agent recommendation:** A (candidate action 6).
- **Operator decision:** **accepted** — answer **A**.

### Q4 — Limits configuration (F7)

- **Question:** Where limits live.
- **Options summary:** A file only · B env only · C file SSOT + env overrides.
- **Agent recommendation:** C.
- **Operator decision:** **accepted** — answer **C**.

### Q5 — Repay vs action 3 (F10)

- **Question:** How on-chain repay is implemented.
- **Options summary:** A reuse CapyToken + Debt orchestration · B call action 3 then debt · C duplicate transfer helper.
- **Agent recommendation:** A (no charge row for debt settle).
- **Operator decision:** **accepted** — answer **A**.

### Q6 — Intent / pending storage (F3/F8)

- **Question:** Where durable repay intent lives.
- **Options summary:** A same child Debt NDJSON · B separate pending file · C in-memory only.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** — answer **A**.

### Q7 — Ownership (F5)

- **Question:** Git vs local for limits and journals.
- **Options summary:** A example in Git + local working config/journals · B local only · C commit real family limits.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** — answer **A**.

## Open Unknowns

- Final `CAPYBARA_ACTION` number (candidate 6).
- Exact env names and `<scope>` / limits path strings.
- File-lock primitive implementation.
- `show` without known child — scan policy.

## Link matrix

| From | To |
|------|----|
| REQ | arch [`../architecture/01-child-debt-accounting/00-overview.md`](../architecture/01-child-debt-accounting/00-overview.md); this report |
| Arch root | REQ; this report; siblings 01–03 |
| This report | REQ; arch root |

## Packaging

**N/A** — local Node CLI; no image packaging seam for this focus.

## Method notes

- Inputs (REQ and/or stories) ≠ target tech arch ≠ new work items.
- Packaging N/A (Git ownership ≠ image packaging not applied).
- Recommendation advisory; operator decides (all seven decisions: accepted).
