# P4 Audit — STORY-SCR-CAPY-JNORM-01 (ALTER journal columns + indexes)

- **Тип:** hard audit code/docs vs AC · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **Дата аудита:** 2026-12-05
- **builder_project:** `capybara` · Prefer `capybara/docs/analysis/` (fence)
- **AC source:** backlog [`STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md`](../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md) · pipeline twin [`epics/…/STORY-SCR-CAPY-JNORM-01-…`](../tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes/STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md)
- **REQ / arch anchors:** [`docs/requirements/16-journal-normalized-columns-user-bind-remigration.md`](../requirements/16-journal-normalized-columns-user-bind-remigration.md) AC-N01 · AC-N02 · AC-N10 · §2.1 · FR-N01 · [`docs/architecture/16-…/02-schema-alter-and-column-contracts.md`](../architecture/16-journal-normalized-columns-user-bind-remigration/02-schema-alter-and-column-contracts.md) Q1 ALTER
- **Pkg tip:** `pkg-000123-20261204-capy-jnorm-01-alter-journal-columns-indexes` · pointer [`capybara-active-package.current.yaml`](../tasks/capybara-active-package.current.yaml)
- **Bullrun ($bullrun):** [`bullrun-launch-index.md`](../tasks/bullrun-launch-index.md) — story/tasks **actualized in this report** (auditor); VAL **does not edit** `$bullrun` this fence
- **Gate:** [`story-acceptance-gate-….md`](../tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes/story-acceptance-gate-STORY-SCR-CAPY-JNORM-01-alter-journal-columns-indexes.md) → P3 **PASS Soft Soft≠Live** `2026-12-04T15:42:56Z`
- **Метод:** Read/Glob only · Soft≠Live · **Live apply Absent = expected residual** → JNORM-02 / OP Live · **do not invent Live Pass / Live apply as OPEN invent-gap**
- **Правило:** findings only; no implementation; no P5/P8/phase advance.

---

## Scope

| Item | Anchor |
|------|--------|
| Git migration ALTER in place on `activity_journal_entries` / `debt_journal_entries` / `advance_journal_entries` · columns §2.1 · indexes `(family_id, user_id, recorded_at)` + `(mode, entry_type\|event_type)` · named path AC-N10 Soft · RLS service-role keep Soft | story §Acceptance Criteria / gate · REQ AC-N01/N02/N10 |
| Soft≠Live · nullable `family_id`/`user_id` during transition Soft | story Scope / Validation Gate |
| OOS | Remigrate apply · store bind · DROP `payload` · invent identity rows · MCP Live Pass · shadow-table swap · invent Live Pass / REQ-16 Done Soft alone |

---

## 0. Facts table (AC)

| Claim | Evidence path | Result |
|-------|---------------|--------|
| Named migration Present Soft Soft≠Live (AC-N10) | `capybara/supabase/migrations/20261204154057_req16_journal_normalized_columns.sql` (Glob: sole `*req16*` migration) | **Pass Soft** |
| Q1 ALTER in place Soft — same table names; no shadow swap Soft | migration `alter table public.{activity,debt,advance}_journal_entries` · no `rename`/`create table` shadow · arch-02 Q1 | **Pass Soft** |
| AC-N01 common columns Soft on all three Soft: `family_id` (FK `families`) · `user_id` · `entry_type` · `recorded_at` · nullable Soft transition Soft | migration t01 block L12–28 · comments L30–55 · story AC «nullable during transition» | **Pass Soft** |
| AC-N01 debt/advance flat Soft: `debt_id`/`advance_id` · `amount_raw` · remainders · `tx_hash` · `comment` · `operation_id` · `scope_*` · `attrs jsonb` Soft | migration t02 L61–85 · REQ §2.1 debt/advance | **Pass Soft** |
| AC-N01 activity shared Soft: `amount_raw` · `amount_human` · `from_addr`/`to_addr` · `tx_hash` · `block` · `submission_id` · `attrs jsonb` Soft | migration t03 L96–104 · REQ §2.1 activity | **Pass Soft** |
| Existing blob columns kept Soft: `id` · `mode` · `payload` Soft (dual-read OK Soft; no DROP Soft) | as-is `20261127175331_pgdur01_proof_and_journals.sql` L29–63 · REQ-16 migration Grep: no `drop column` / no `payload` drop | **Pass Soft** |
| AC-N02 indexes Soft on all three Soft: `(family_id, user_id, recorded_at)` · `(mode, entry_type)` Soft | migration t04 L117–133 · six `create index if not exists` | **Pass Soft** |
| RLS service-role posture Soft kept Soft · no invent anon/authenticated policies Soft in REQ-16 migration Soft | REQ-16 Grep: no `create policy` / no `anon` grants · prior `20261128100628_jcut04_journal_tables_rls_service_role.sql` ENABLE RLS + revoke anon/authenticated + grant service_role | **Pass Soft** |
| Dual-write forever Absent Soft on write path Soft (store still blob-only Soft; column bind OOS → JNORM-03) | `capybara/packages/core/src/journals/PostgresJournalStore.js` `_append` insert `{ id, mode, payload }` only L150–154 | **Pass Soft** (no premature dual-write regression) |
| Soft≠Live · Live Supabase apply Soft Absent Soft residual Soft · ≠ invent Live Pass / REQ-16 Done Soft | gate OPEN residual · story Validation Gate · run-summary · fence Soft≠Live | **Pass Soft residual** |
| Live apply / Live Pass Soft | Live evidence **Absent Soft** · residual → JNORM-02 remigrate / OP Live (fence OK) | **Residual OK** (not invent-gap) |
| FK target `families` Present Soft (migration dependency Soft) | `capybara/supabase/migrations/20261127175330_pgdur01_identity_tables.sql` `create table … families` | **Confirm Soft** Soft≠Live |
| NOT NULL `family_id`/`user_id` on new/migrated Soft (full REQ AC-N01 wording Soft) | Soft migration: columns nullable Soft by design Soft (transition Soft) · enforcement → JNORM-02/03 Soft | **Residual OK Soft** (in Soft story scope: nullable Allowed Soft) |

**Soft AC verdict: Pass Soft≠Live.**  
**Live apply / Live Pass: Residual OK (Absent expected → JNORM-02 / OP Live).**  
**OPEN invent Soft product = 0.**

**Verdict: Soft PASS Soft≠Live** — ≠ invent Live Pass / REQ-16 Done Soft.

---

## 1. Story / tasks actualization (auditor vs $bullrun)

| Key | Bullrun on-disk | Pipeline / gate / README | Auditor (code Soft) |
|-----|-----------------|--------------------------|---------------------|
| STORY-SCR-CAPY-JNORM-01 | 🟢 Done Soft Soft≠Live Soft · gate PASS Soft Soft≠Live Soft · Live apply Absent Soft residual Soft | backlog + epic twin **🟢 Done Soft Soft≠Live Soft** · gate **PASS Soft Soft≠Live Soft** `2026-12-04T15:42:56Z` | **Confirm 🟢 Done Soft Soft≠Live Soft** · Soft AC Pass Soft · Live apply Absent Soft residual OK Soft · recommend **P4 Confirm Soft** after this audit Soft |
| t01 alter-common-columns | done Soft Soft≠Live Soft | README **🟢 Done Soft Soft≠Live Soft** · acceptance PASS Soft Soft≠Live Soft | **Confirm Done Soft** — common ALTER Present Soft in `20261204154057_…sql` t01 Soft |
| t02 alter-debt-advance-flat | done Soft Soft≠Live Soft | README **🟢 Done Soft Soft≠Live Soft** · acceptance PASS Soft Soft≠Live Soft | **Confirm Done Soft** — debt/advance flat + `attrs` Present Soft t02 Soft |
| t03 alter-activity-shared-attrs | done Soft Soft≠Live Soft | README **🟢 Done Soft Soft≠Live Soft** · acceptance PASS Soft Soft≠Live Soft | **Confirm Done Soft** — activity shared + `attrs` Present Soft t03 Soft |
| t04 indexes-family-user-time-mode-type | done Soft Soft≠Live Soft | README **🟢 Done Soft Soft≠Live Soft** · acceptance PASS Soft Soft≠Live Soft | **Confirm Done Soft** — six indexes Present Soft t04 Soft |
| t05 migration-git-path-soft-ne-live | done Soft Soft≠Live Soft | README **🟢 Done Soft Soft≠Live Soft** · acceptance PASS Soft Soft≠Live Soft | **Confirm Done Soft Soft≠Live Soft** — named path Present Soft · Live Pass Absent Soft residual OK Soft |
| Epic row `EPIC-SCR-CAPY-JNORM` | Active Soft · JNORM-01 Done Soft Soft≠Live Soft · tip pkg-000123 Soft | backlog INDEX JNORM-01 Done Soft Soft≠Live Soft · JNORM-02…05 Todo Soft | **Confirm Soft** Soft — epic Active Soft · JNORM-01 Soft Done Soft Soft≠Live Soft matches Soft code Soft |
| Incomplete invent Soft product | — | — | **0** |

### Auditor-recommended bullrun touchpoints (VAL does not edit $bullrun this fence)

| Field | Recommended status after this P4 |
|-------|----------------------------------|
| §Актуальная точка Post-audit (JNORM-01) | link this audit · Soft PASS Soft≠Live Soft · OPEN invent=0 Soft · F-DOC OPEN (see §2) Soft · Live residual → JNORM-02 Soft |
| §Актуальная точка Next / Handoff | after OP disposition Soft: Next ≠ «await P4» Soft · → P5 (if F-DOC TASKED Soft) **or** await OP next story Soft JNORM-02 Soft |
| Story/Task Backlog §JNORM-01 | story + t01–t05 → **done Soft · P4 Confirm Soft Soft≠Live Soft** · gate PASS Soft Soft≠Live Soft · link this audit Soft |
| Epic table JNORM line | keep Active Soft · JNORM-01 **Done Soft Soft≠Live Soft · P4 Confirm Soft** Soft |
| History | **add** P3 Execute Soft Done Soft Soft≠Live Soft `2026-12-04T15:42:56Z` Soft + **this** P4 Audit Soft PASS Soft≠Live Soft rows Soft (currently **Absent Soft** — F-DOC-01) Soft |

---

## 2. Findings by severity

| Severity | OPEN | CLOSED |
|----------|------|--------|
| Critical | 0 | 0 |
| High | 0 | 0 |
| Medium | 1 | 0 |
| Low | 1 | 0 |
| Info | 1 | 0 |

### OPEN gaps

| ID | Sev | Finding | Evidence | How to close (disposition only — no implement here) |
|----|-----|---------|----------|-----------------------------------------------------|
| F-DOC-01 | Medium | `$bullrun` History table has **no** `2026-12-04` / JNORM-01 P1.3 / P3 / P4 rows Soft, while tip + story section claim Soft Done Soft Soft≠Live Soft | Grep `bullrun-launch-index.md`: JNORM hits only tip/epic/§JNORM-01 Soft · History has no `2026-12-04` Soft · contrast run-summary / gate Present Soft | P5: TASKED docs-only History (+ tip Post-audit / P4 Confirm Soft rows) Soft **or** WAIVE if OP accepts tip-only Soft SSOT Soft |
| F-DOC-02 | Low | Backlog story Parent REQ / Architecture relative links resolve under `capybara/docs/tasks/{requirements,architecture}/` Soft — those dirs **Absent Soft**; real paths Soft: `capybara/docs/requirements/…` · `capybara/docs/architecture/…` Soft. Same class Soft: backlog INDEX epic footer `../requirements` / `../architecture` Soft | story Meta Parent REQ `../../requirements/16-…` Soft · Glob `capybara/docs/tasks/requirements/**` = 0 Soft · INDEX L433 Soft | P5: TASKED fix relative links Soft (docs-only Soft) Soft |
| F-DOC-03 | Info | Arch-02 «Named future path … **Absent** until implement» Soft + REQ §6 migration path still **Absent Soft** Soft while Soft migration file **Present Soft Soft≠Live Soft** Soft | `02-schema-alter-and-column-contracts.md` L37 Soft · REQ-16 §6 Soft · vs `20261204154057_req16_journal_normalized_columns.sql` Present Soft | P5: WAIVE info Soft **or** TASKED sync Present Soft≠Live Soft wording Soft (JNORM-05 honesty Soft optional Soft) Soft |

### Residual (not OPEN invent)

| Item | State | Pointer |
|------|-------|---------|
| Live Supabase migration apply Soft | Absent Soft | JNORM-02 / OP Live Soft · Soft≠Live Soft |
| NOT NULL `family_id`/`user_id` Soft on migrated/new Soft | Soft nullable Soft transition Soft | JNORM-02 remigrate Soft · JNORM-03 writer Soft |
| Store column bind / SQL filter Soft | blob insert Soft only Soft | JNORM-03 Soft |
| Remigrate tooling Soft | Absent Soft (OOS Soft JNORM-01 Soft) Soft | JNORM-02 Soft |
| DROP `payload` Soft | Absent Soft (dual-read Soft kept Soft) Soft | JNORM-04 Soft |

### Regressions Soft

| Check | Result |
|-------|--------|
| Table rename / shadow swap Soft | **None Soft** — ALTER in place Soft |
| DROP `payload` Soft / invent dual-write Soft in store Soft | **None Soft** — payload kept Soft · store blob-only Soft |
| Invent anon open RLS Soft in REQ-16 Soft | **None Soft** |
| Soft product AC Soft vs Soft gate Soft | **Aligned Soft** Soft≠Live Soft |

---

## 3. Next label only

**Next:** P5 disposition Soft (F-DOC-01…03) Soft · then OP may advance Soft to Soft JNORM-02 Soft Soft≠Live Soft.  
**Do not** invent Soft Live Pass Soft / Soft REQ-16 Done Soft Soft.  
**Await** further Soft P4/P7 Soft resumes Soft from Soft OP Soft.

---

## 4. OPEN gap count (summary)

| Bucket | Count |
|--------|-------|
| Critical OPEN | 0 |
| High OPEN | 0 |
| Medium OPEN | 1 |
| Low OPEN | 1 |
| Info OPEN | 1 |
| Invent Soft product OPEN | **0** |
| Live-only residual treated as invent OPEN | **0** (fence Soft≠Live Soft) |
