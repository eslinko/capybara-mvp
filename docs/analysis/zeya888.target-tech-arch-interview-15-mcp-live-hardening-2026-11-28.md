# Target tech-arch interview — REQ-15 MCP Live hardening

**UTC:** `2026-11-28T09:16:42Z`  
**Profile:** `capybara` · slug `15-mcp-live-hardening`  
**Mode:** Architect Studio · analysis.mdc · auto-accept recommendations (operator UX/elegance/consistency) then Unknowns A/A/A · materialize on «запиши»

## Inputs + use-case

| Input | Path |
|-------|------|
| REQ | [`../requirements/15-mcp-live-hardening.md`](../requirements/15-mcp-live-hardening.md) |
| Story scope | **none** (0 STORY files; REQ-15 backlog Absent) |
| Arch root | [`../architecture/15-mcp-live-hardening/00-overview.md`](../architecture/15-mcp-live-hardening/00-overview.md) |
| Parent arch-13 | [`../architecture/13-mcp-family-tools-and-skill/00-overview.md`](../architecture/13-mcp-family-tools-and-skill/00-overview.md) · [`02-tools-router-wrap-and-confirm.md`](../architecture/13-mcp-family-tools-and-skill/02-tools-router-wrap-and-confirm.md) |
| Journals depend | [`../architecture/14-live-journals-supabase-cutover/00-overview.md`](../architecture/14-live-journals-supabase-cutover/00-overview.md) · REQ-14 / JCUT |

**Use case:** Target technical architecture so Live MCP parent DualAuth clients get Phase A/B confirm wire, read-only debt/advance without token, advance catalog map, Soft stub retire, distinct money-config error — journals AC via consume REQ-14/JCUT.

## Level classify

| Level | Evidence | Implication |
|-------|----------|-------------|
| Mixed functional+tech | REQ-15 H1–H8 · FR-H01…H06 · AC-H01…H09 · Soft `host/mcp/*` Present Soft≠Live | Architect Studio primary; **packaging pack N/A** (no new image deps) |

## Decision log

### Q1 Confirm need carve-out
- **Question:** How decide which MCP tools need confirm_token?
- **Options:** A by `debtOp`/`advanceOp` (`summary`\|`show` = no) · B blanket all `action` · C amount threshold
- **Analytics summary:** A matches FR-H01 / Live H3; B is as-is bug; C invents policy
- **Agent recommendation:** A
- **Operator decision:** **accepted** (auto UX/consistency)
- **Answer:** Confirm by `debtOp`/`advanceOp`; `summary`\|`show` = no token

### Q2 Phase A JSON shape
- **Question:** Where do clients see confirm fields after mint?
- **Options:** A top-level `needs_confirm` + `confirm_token` + `preview` · B only inside `result` string · C side-channel header
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** Top-level Phase A fields (fix mcpHttp drop)

### Q3 Phase B schema
- **Question:** Which tools declare `confirm_token` / `confirmToken`?
- **Options:** A mutating only · B all action tools · C none (header only)
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** Mutating tool schemas only

### Q4 Advance CatalogAlias
- **Question:** How close `unmapped_capability` for advance.*?
- **Options:** A map → coarse `family.journal`; drop blanket unmapped · B invent `CAPABILITIES.ADVANCE` · C leave deny
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** Seed → `family.journal`; narrow `isAdvanceUnmapped`

### Q5 Soft stubs
- **Question:** What happens to `PARENT_ONLY_MCP_TOOLS` probes on callable list?
- **Options:** A retire from callable list · B keep as Action tools · C rename only
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** Retire Soft stubs from callable list

### Q6 Money config error
- **Question:** Signal when CAPY money env incomplete?
- **Options:** A distinct code · B keep sole `EMCP_INVOKE` · C HTTP 503 only
- **Recommendation:** A → code string in U1
- **Operator decision:** **accepted**
- **Answer:** Distinct money-config error code

### Q7 Journals AC-H07
- **Question:** Who owns Live journal SoT for MCP Pass?
- **Options:** A consume REQ-14/JCUT · B re-implement inject in MCP stories · C NDJSON volume
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** Consume REQ-14/JCUT; MCP hardening does not re-implement inject

### Q8 Bearer wipe
- **Question:** Is redeploy `EAUTH_SESSION_INVALID` a packaging defect?
- **Options:** A residual honesty · B durable Bearer invent · C sticky cookie invent
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** Bearer wipe = residual honesty (not this REQ packaging defect)

### Q9 Evidence
- **Question:** Where is Live Pass evidence named?
- **Options:** A stable evidence path · B dated only · C checklist only
- **Recommendation:** A → filename in U3
- **Operator decision:** **accepted**
- **Answer:** Stable evidence path under manuals/evidence

### Q10 Packaging
- **Question:** New image / SDK dependency for hardening?
- **Options:** A N/A Soft ship + Live redeploy · B new MCP SDK image · C volume for confirm store
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** Packaging N/A

### Unknown U1 Money error code string
- **Options:** A `EMCP_CONFIG_MONEY` · B `EMCP_MONEY_ENV` · C reuse `EMCP_INVOKE` + message only
- **Recommendation:** A
- **Operator decision:** **accepted** («ok» / «запиши»)
- **Answer:** **`EMCP_CONFIG_MONEY`**

### Unknown U2 Preview payload shape
- **Options:** A `toolId` + `action` + `previewHash` (+ light args) · B full `isolatedEnv` dump · C hash-only opaque blob
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** `toolId`, `action`, `previewHash`, light args (wallet/op); not full isolatedEnv

### Unknown U3 Evidence filename
- **Options:** A `live-mcp-hardening-pass-result.md` · B dated-only · C checklist-only
- **Recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** `docs/manuals/evidence/live-mcp-hardening-pass-result.md` (Absent until Pass)

## Open Unknowns after interview

**None blocking.** Residual implement details (exact mcpHttp serialize fields, seed row list) stay for implement / backlog wave — not arch blockers.

## Link matrix

| From | To |
|------|-----|
| REQ-15 | Arch `00-overview` + this report |
| Arch 00 | REQ-15 · siblings 01–03 · this report · arch-13 · arch-14 |
| This report | REQ-15 · arch root |

## Method notes

- Inputs (REQ) ≠ target tech arch ≠ new work items.  
- Git ownership ≠ image packaging (packaging N/A here).  
- Recommendation advisory; operator decides — here: auto-accept policy then explicit «ok» / «запиши» on Unknowns A/A/A.
