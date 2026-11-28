# Target tech-arch interview — REQ-14 Live journals Supabase cutover

**UTC:** `2026-11-28T08:58:34Z`  
**Profile:** `capybara` · slug `14-live-journals-supabase-cutover`  
**Mode:** Architect Studio · analysis.mdc · auto-accept recommendations (operator UX/elegance/consistency) then Unknowns resolved · materialize on «запиши»

## Inputs + use-case

| Input | Path |
|-------|------|
| REQ | [`../requirements/14-live-journals-supabase-cutover.md`](../requirements/14-live-journals-supabase-cutover.md) |
| Story scope | **none** (0 STORY files) |
| Arch root | [`../architecture/14-live-journals-supabase-cutover/00-overview.md`](../architecture/14-live-journals-supabase-cutover/00-overview.md) |
| Parent arch-12 | [`../architecture/12-postgres-family-identity-and-journals/00-overview.md`](../architecture/12-postgres-family-identity-and-journals/00-overview.md) |

**Use case:** Target technical architecture so Live host/CLI/MCP stop diverging from local NDJSON — import + inject + store-first read; no file SoT; no volume.

## Level classify

| Level | Evidence | Implication |
|-------|----------|-------------|
| Mixed functional+tech (+ deployability-gap) | REQ-14 FR/AC + Docker/volume/NDJSON §0 | Architect Studio primary; packaging pack mandatory |

## Decision log

### Q1 Read path
- **Question:** After cutover, where do summary/reconcile reads load events?
- **Options:** A Store-first readers · B PG→temp NDJSON · C separate projection service
- **Analytics summary:** A fits Soft list* + AC-J03; B conflicts no-file-SoT; C invents service
- **Agent recommendation:** A
- **Operator decision:** **accepted** (auto UX/consistency policy)
- **Answer:** Store-first readers

### Q2 Import surface
- **Question:** How does operator run dry-run/apply?
- **Options:** A local CLI/script · B MCP tool · C ad-hoc SQL
- **Recommendation:** A → refined to scripts path in U3
- **Operator decision:** **accepted**
- **Answer:** Local operator import tool (not MCP)

### Q3 Idempotency keys
- **Question:** Stable id without always-present event_id?
- **Options:** A event_id / hash · B random UUID each run · C file:line
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** event_id or stable hash (detail U1)

### Q4 Compose inject
- **Question:** Where is journalStore created?
- **Options:** A one host compose with Auth client · B parallel journalRuntime · C lazy only in MCP
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** One compose with createClient

### Q5 Wallet NDJSON scope
- **Question:** Which wallet lines → activity table?
- **Options:** A full typed ledger · B day+payment only · C skip wallet
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** Full typed wallet ledger

### Q6 FailClosed
- **Question:** Behavior without store on prod journal path?
- **Options:** A deny · B silent NDJSON · C warn+NDJSON
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** FailClosed deny

### Q7 RLS
- **Question:** Anon exposure posture?
- **Options:** A RLS on + service_role host · B leave off · C per-family JWT
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** RLS on; service_role host; no invent JWT claims in this arch

### Q8 Import location / packaging
- **Question:** Where does import run?
- **Options:** A operator workstation → Live PG · B volume on host · C bake into image
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** Workstation import; no volume

### Q9 Verify
- **Question:** What proves Done?
- **Options:** A Soft unit + Live evidence · B npm test only
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** Live evidence required

### Q10 Archive NDJSON
- **Question:** After cutover, local files?
- **Options:** A archive residual · B mandatory delete · C dual-write forever
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** Archive residual; no dual-write

### Q11 MCP confirm
- **Skip:** OOS → REQ-15 · **accepted**

### Unknown U1 Hash formula
- **Options:** A full JSON hash · B key fields by type · C file:line
- **Recommendation:** B (+ A fallback)
- **Operator decision:** **accepted** («принимаю рекомендации»)
- **Answer:** B key fields by type + wallet + mode; A fallback

### Unknown U2 List filter
- **Options:** A in-process filter MVP · B filtered store/Postgres API · C new child column DDL
- **Recommendation:** B
- **Operator decision:** **accepted**
- **Answer:** B filtered list in store/Postgres

### Unknown U3 Import path name
- **Options:** A cli action · B `scripts/import-journals.js` · C ad-hoc only
- **Recommendation:** B
- **Operator decision:** **accepted**
- **Answer:** `capybara/scripts/import-journals.js` (Absent until implement)

### Unknown U4 Evidence filename
- **Options:** A stable `live-journals-supabase-cutover-result.md` · B dated only · C checklist only
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** `docs/manuals/evidence/live-journals-supabase-cutover-result.md`

## Open Unknowns after interview

**None blocking.** Residual implement details (exact per-type key field table rows) stay for implement wave — not arch blockers.

## Link matrix

| From | To |
|------|-----|
| REQ-14 | Arch `00-overview` + this report |
| Arch 00 | REQ-14 · siblings 01–03 · this report · arch-12 |
| This report | REQ-14 · arch root |

## Method notes

- Inputs (REQ) ≠ target tech arch ≠ new work items.  
- Git ownership ≠ image packaging (packaging pack applied).  
- Recommendation advisory; operator decides — here: auto-accept policy then explicit «принимаю рекомендации» on Unknowns + «запиши».
