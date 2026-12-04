# Target tech-arch interview — 02-activity-payout-advance

**UTC:** 2026-11-10T11:17:31Z (`builder_resolve_queue.py --print-utc-now`)  
**Profile:** `capybara` · focus `capybara/`  
**Slug:** `02-activity-payout-advance`

## Inputs + use-case

| Input | Path |
|-------|------|
| REQ | [`../requirements/02-activity-payout-advance.md`](../requirements/02-activity-payout-advance.md) |
| Story package / list | none |
| Arch root | [`../architecture/02-activity-payout-advance/00-overview.md`](../architecture/02-activity-payout-advance/00-overview.md) |

**Use case:** зафиксировать целевую техническую реализацию аванса payout (issue / clawback settle / forgive / hook action 4) в существующем Capybara CLI — target tech arch, без NEW STORY/pkg/кода в этом прогоне.

**Story scope:** none (0 STORY files read).

## Level classify

| Level | Evidence | Implication |
|-------|----------|-------------|
| Mixed functional+tech | REQ FR/AC product; §6–§7 logical contracts; path/env/preflight left to tech plan | This prompt primary; tech in arch; REQ stays product-facing |

## Verbatim decision log

### Q1 — Components & boundaries (F2)

- **Question:** How Advance is laid out vs Debt / Charge / ActivityPayout.
- **Options analytics summary:** A Twin Debt (new action + `advance/*` + CapyToken clawback, not full ChargeToPoolAction, shared settle-helper) · B fat Action 4 + thin action 7 · C shared ledger-kit refactor Debt+Advance.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** — answer **A** (after plain-language explanation of A).

### Q2 — Journal tree (F3)

- **Question:** On-disk layout for advance journals.
- **Options analytics summary:** A mirror Debt under `logs/capybara/advance/` + same scope key + mock subdir · B flat per-child without scope · C share Debt root with different stems.
- **Agent recommendation:** A (explained in human language on request; standing rule thereafter).
- **Operator decision:** **accepted** — answer **A**.

### Q3 — Action 4 + ADVANCE_ID sequencing (F10)

- **Question:** Order of preflight / confirm / payout / clawback when ADVANCE_ID set.
- **Options analytics summary:** A preflight before payout + one combined preview · B payout first then settle with loud failure · C two separate confirms.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** — answer **A**.

### Q4 — Embedded preflight balance formula

- **Question:** How to test child balance before embedded payout+clawback.
- **Options analytics summary:** A `balance_now + payout ≥ advance_remainder` · B `balance_now ≥ remainder` only · C leave formula to implement.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** — answer **A**.

### Q5 — Limits & ownership (F5/F7)

- **Question:** Where advance limits live relative to Debt.
- **Options analytics summary:** A separate twin limits SSOT (Git example + local working; env overlay) · B section inside debt-limits · C env-only.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** — answer **A**.

### Q6 — Verify surfaces + summary/show (F8)

- **Question:** What verify covers; read-ops contract for v1 arch.
- **Options analytics summary:** A unit + CLI/action mock entry; JSON stdout + human stderr; packaging N/A · B unit-only / soft summary · C mandatory live gfl_reality in gate.
- **Agent recommendation:** A.
- **Operator decision:** **accepted** — answer **A**.

## Open Unknowns

- Final `CAPYBARA_ACTION` number (candidate **7**).
- Exact env names (`CAPYBARA_ADVANCE_*`, ADVANCE_ID binding).
- Exact limits example/working filenames.
- Full NDJSON field schemas (logical kinds locked; fields at implement/stories).

## Link matrix

| From | To |
|------|----|
| REQ | arch [`../architecture/02-activity-payout-advance/00-overview.md`](../architecture/02-activity-payout-advance/00-overview.md); this report |
| Arch root | REQ; this report; siblings 01–03 |
| This report | REQ; arch root |

## Packaging

**N/A** — local Node CLI; no image packaging seam for this focus.

## Method notes

- Inputs (REQ and/or stories) ≠ target tech arch ≠ new work items.
- Packaging N/A (Git ownership ≠ image packaging not applied).
- Recommendation advisory; operator decides (all six decisions: **accepted**).
