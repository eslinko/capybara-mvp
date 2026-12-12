# Target tech-arch interview — REQ-18 parent SOA statement wave

**UTC:** `2026-12-12T15:46:26Z`  
**Profile:** `capybara` · slug `18-parent-soa-statement-wave`  
**Mode:** Architect Studio · analysis.mdc · auto-accept recommendations (operator: UX / elegance / architectural consistency) · materialize on «запиши»

## Inputs + use-case

| Input | Path |
|-------|------|
| REQ | [`../requirements/18-parent-soa-statement-wave.md`](../requirements/18-parent-soa-statement-wave.md) |
| Story scope | **none** (0 STORY files) |
| Arch root | [`../architecture/18-parent-soa-statement-wave/00-overview.md`](../architecture/18-parent-soa-statement-wave/00-overview.md) |
| Sibling arch | [`../architecture/13-mcp-family-tools-and-skill/00-overview.md`](../architecture/13-mcp-family-tools-and-skill/00-overview.md) · [`../architecture/15-mcp-live-hardening/00-overview.md`](../architecture/15-mcp-live-hardening/00-overview.md) · [`../architecture/17-ledger-postings-and-documents/00-overview.md`](../architecture/17-ledger-postings-and-documents/00-overview.md) |
| Mapping | [`statement-views-mapping-2026-12-11.md`](statement-views-mapping-2026-12-11.md) |

**Use case:** Target technical architecture for parent wave — shared SOA services, statement MCP data tool, journal/NDJSON tail removal, CLI/MCP facades on one Supabase compose — without NEW STORY/pkg/code.

## Level classify

| Level | Evidence | Implication |
|-------|----------|-------------|
| Mixed functional+tech | REQ-18 §1–2 · AC-S01…S08 · SOA/DI named · views Present · services Absent | Architect Studio primary; packaging pack **N/A** |

## Decision log

### DP1 Depth of SOA extraction
- **Question:** How deep is the shared layer in this wave?
- **Options analytics summary:** A Strangler (statement+compose first; money/journal as tails need) · B Big-bang all money ops · C Statement-only services
- **Agent recommendation:** A (UX early statement; AC-S03 direction without blocking)
- **Operator decision:** **accepted** (auto UX/consistency)
- **Answer:** Strangler SOA

### DP2 Home of the layer
- **Question:** Where do shared services live?
- **Options analytics summary:** A `@capybara/core` · B new top-level package · C host-only
- **Agent recommendation:** A (fits arch-13 prefer core; CLI+MCP already import core)
- **Operator decision:** **accepted**
- **Answer:** Services in `@capybara/core`

### DP3 Statement MCP shape
- **Question:** One tool vs three vs markdown?
- **Options analytics summary:** A one tool `{movement,debt,advance}` + filters · B three tools · C markdown in tool
- **Agent recommendation:** A (one UX call = reference report; REQ forbids markdown render)
- **Operator decision:** **accepted**
- **Answer:** One parent tool; three sections; filters; data only

### DP4 Role of actionInvoker
- **Question:** Keep invoker as what?
- **Options analytics summary:** A thin MCP adapter → services · B delete invoker now · C business logic stays in invoker
- **Agent recommendation:** A (preserve arch-15 confirm wire)
- **Operator decision:** **accepted**
- **Answer:** Thin adapter

### DP5 Coexistence order
- **Question:** Order of statement vs tail strip?
- **Options analytics summary:** A compose+statement → redirect SoT → strip tails · B tails first · C unordered parallel
- **Agent recommendation:** A (parent UX first; honest dual-path)
- **Operator decision:** **accepted**
- **Answer:** Order A

### DP6 Packaging
- **Question:** New packaging seam?
- **Options analytics summary:** A N/A reuse host image · B new packaging theme
- **Agent recommendation:** A (like arch-15)
- **Operator decision:** **accepted**
- **Answer:** Packaging N/A

### DP7 Env / fail-closed
- **Question:** Which SUPABASE keys / fail posture?
- **Options analytics summary:** A URL + SECRET_KEY (+ SERVICE_ROLE alias) shared compose; fail-closed no silent NDJSON SoT
- **Agent recommendation:** A (as-is authHttp / composeJournalStore)
- **Operator decision:** **accepted**
- **Answer:** Shared SUPABASE compose; fail-closed

### DP8 Verify surfaces
- **Question:** What proves the layer?
- **Options analytics summary:** A Soft unit mapping/service + production MCP/CLI same service; Soft ≠ Live Pass
- **Agent recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** Soft unit + production entry; Soft≠Live

### DP9 Archive migrate
- **Question:** Fate of ndjson migrate reader?
- **Options analytics summary:** A archive carve-out outside runtime · B delete entirely
- **Agent recommendation:** A (REQ §2 carve-out)
- **Operator decision:** **accepted**
- **Answer:** Archive carve-out

### DP10 Success / OOS
- **Question:** Bound success to REQ AC/OOS?
- **Options analytics summary:** A AC-S01…S07 success; §4 OOS unchanged
- **Agent recommendation:** A
- **Operator decision:** **accepted**
- **Answer:** REQ AC/OOS as written

## Open Unknowns

| ID | Unknown | Note |
|----|---------|------|
| U1 | Exact MCP tool name | Product phrase locked; code slug later |
| U2 | Dedicated CLI statement command | Same service required; CLI facade optional if thin |
| U3 | JSON beyond mapping columns | No invent |

## Link matrix

| From | To |
|------|----|
| REQ-18 | Arch [`../architecture/18-parent-soa-statement-wave/00-overview.md`](../architecture/18-parent-soa-statement-wave/00-overview.md) · this report |
| Arch 00 | REQ-18 · this report · siblings 01–04 |
| This report | REQ-18 · arch 00 |

## Method notes

- inputs (REQ and/or stories) ≠ target tech arch ≠ new work items  
- packaging N/A (Git ownership ≠ image packaging — no new seam this wave)  
- recommendation advisory; operator decides — here operator ordered **auto-accept** recommendations for UX/elegance/consistency
