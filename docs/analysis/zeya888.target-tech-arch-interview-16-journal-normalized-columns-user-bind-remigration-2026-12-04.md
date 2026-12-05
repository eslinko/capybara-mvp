# Target tech-arch interview — REQ-16 journal normalize + user_id remigration

**UTC:** `2026-12-04T15:22:45Z`  
**Profile:** `capybara` · slug `16-journal-normalized-columns-user-bind-remigration`  
**Mode:** Architect Studio · analysis.mdc · interactive interview · materialize on «запиши»

## Inputs + use-case

| Input | Path |
|-------|------|
| REQ | [`../requirements/16-journal-normalized-columns-user-bind-remigration.md`](../requirements/16-journal-normalized-columns-user-bind-remigration.md) |
| Story scope | **none** (0 STORY files) |
| Arch root | [`../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md`](../architecture/16-journal-normalized-columns-user-bind-remigration/00-overview.md) |
| Parent arch | [`../architecture/12-postgres-family-identity-and-journals/00-overview.md`](../architecture/12-postgres-family-identity-and-journals/00-overview.md) · [`../architecture/14-live-journals-supabase-cutover/00-overview.md`](../architecture/14-live-journals-supabase-cutover/00-overview.md) |

**Use case:** Target technical architecture to evolve blob journal tables into columnar rows bound to `memberships.user_id`, remigrate real `gfl_reality` Tristan/Bastian NDJSON with completeness before apply, and keep USER-MANUAL/MCP name selectors while writers bind internally.

## Level classify

| Level | Evidence | Implication |
|-------|----------|-------------|
| Mixed functional+tech | REQ-16 §1–2 locks + §2.1 columns + FR/AC; FR-N01 schema fork | Architect Studio primary; remigrate packaging pack (laptop, not image) |

## Decision log

### Q1 Schema evolve
- **Question:** ALTER in place vs shadow tables + swap vs Other?
- **Options analytics summary:** A ALTER fits same table names + phased store; B shadow tension with arch-14; C Other
- **Agent recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** A — ALTER in place

### Q2 Unmapped handling
- **Question:** Quarantine table vs hard fail vs Other?
- **Options analytics summary:** A quarantine operational; B hard fail cleaner SoT but friction
- **Agent recommendation:** A quarantine
- **Operator decision:** **overridden** — unmapped must not be normal; completeness checks belong in tech-arch stage so all data has a place; remigrate expects 0 unmapped
- **Answer:** Arch-stage mapping completeness + remigrate **hard fail** if unmapped > 0 (quarantine not happy path)

### Q3 Bind without payload child/wallet
- **Question:** Import/file context vs skip types as OOS vs Other?
- **Options analytics summary:** A file ctx fits `day`; B skip conflicts reports
- **Agent recommendation:** A
- **Operator decision:** **accepted** (with address map)
- **Answer:** A — per-wallet file ctx; Tristan `0x9dD219…DF34E3`, Bastian `0x749ebB…080867`

### Q4 Corpus
- **Question:** Child gfl_reality only vs + address-named vs Other?
- **Options analytics summary:** A fits reports; B tension parent bind; C scripts/logs Unknown
- **Agent recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** A — real Tristan/Bastian logs only in `gfl_reality`; no mock

### Q5 Backfill source
- **Question:** NDJSON primary vs PG blob primary vs dual reconcile?
- **Options analytics summary:** A fits file ctx; B tension day bind; C heavier
- **Agent recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** A — NDJSON `gfl_reality` corpus primary

### Q6 External child selector (after actions/MCP deep-dive)
- **Question:** Name vs address-only vs name-or-address for MCP/CLI?
- **Options analytics summary:** A preserves USER-MANUAL; B breaks as-is validation; C dual formats
- **Agent recommendation:** A (internal always address→membership→`user_id`)
- **Operator decision:** **accepted**
- **Answer:** A — external name; internal `user_id` bind

### Q7 Remigrate runtime
- **Question:** Laptop CLI vs Railway host job vs Other?
- **Options analytics summary:** A fits NDJSON-on-disk; B conflicts no logs in image
- **Agent recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** A — operator laptop CLI

## Open Unknowns

1. Bastian Soft `user_id` in Live memberships — Unknown until DB read.  
2. `recorded_at` for `day` date-only rows — implement detail.  
3. DROP/deprecate `payload` timing after dual-read.  
4. Fresh Soft per-type counts for dry-run matrix (not re-counted in interview).

## Link matrix

| From | To |
|------|----|
| REQ-16 | Arch `00-overview` · this report |
| Arch root | REQ-16 · siblings 01–04 · this report |
| This report | REQ-16 · arch root |

## Packaging

**Decided:** remigrate on laptop; **N/A for Railway image**. Method note: Git ownership ≠ image packaging (NDJSON not in Docker).

## Method notes

- Inputs (REQ) ≠ target tech arch ≠ new work items.  
- Recommendation advisory; operator decides (Q2 overridden).  
- No NEW STORY/pkg/DDL bodies in this materialize.
