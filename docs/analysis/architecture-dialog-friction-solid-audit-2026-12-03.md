# Architecture + dialog-friction audit — capybara

- **Тип:** VAL hard audit · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **UTC:** `2026-12-03T15:03:38Z` (`builder_resolve_queue.py --print-utc-now`)
- **builder_project:** `capybara` · focus `capybara/`
- **Fence:** findings only · no implementation · no pkg activate · no P3 · ≠ invent Live Pass
- **Ask:** глубокий аудит SOLID/архитектуры + причины «стопора» AI/OP-диалогов

---

## Scope

| Layer | Anchors |
|-------|---------|
| Runtime | `packages/core/` (~114 `*.js`) · `host/` · `host/mcp/` · `cli/capybara.js` |
| Docs SSOT | `docs/tasks/bullrun-launch-index.md` · `capybara-active-package.current.yaml` · `docs/analysis/` · `docs/manuals/` · `docs/ARCHITECTURE.md` |
| Methodology restore | `docs/methodology/Zeya888-builder-queue/analysis/dialog-restore-extracts/capybara-v-extract.md` |
| AC / tip honesty | pointer **pkg-000122** · P7 JCUT-06 reaudit WAVE COMPLETE · Live residual → JCUT-05 / MHARD-04 |

**«Диалог стопорится»** в этом отчёте = AI/OP/VAL/BLD сессии по профилю (context / tip / Soft≠Live), не Vue product UI.

---

## Executive verdict

1. **Главный стопор диалогов — не «весь код спагетти», а meta-architecture SSOT:** ~2350 md под `capybara/docs/`, tip-блок bullrun перегружен Soft≠Live/post-audit цепочками, конфликтующие tip-источники (pointer **122** vs stale MHARD-04 **121** vs extract ADV 2026-11-18), плюс eternal gate Soft Done ≠ Live Pass.
2. **Runtime — компактный Node monolith** с **локализованными god-модулями** и **twin CLI↔MCP bootstrap**, structural twin `debt/`↔`advance/`, store triad Memory/Postgres/FailClosed — это реальный SOLID debt, но объём кода ≪ объёма task/docs.
3. **Vue UI Absent** в `capybara/` (0 `*.vue`); profile stack «Vue 3» ≠ product SPA на диске. `docs/ARCHITECTURE.md` §12 **устарела** относительно `host/` / MCP / auth / journals.

---

## 0. Baseline facts (disk)

| Claim | Evidence | Result |
|-------|----------|--------|
| Active tip pkg-000122 | `docs/tasks/capybara-active-package.current.yaml` L2–3 | **Confirm** |
| Bullrun §Актуальная точка still says Await OP P7 | `docs/tasks/bullrun-launch-index.md` L7–8, L41 | **Confirm (stale vs P7 file)** |
| P7 JCUT-06 WAVE COMPLETE | `docs/analysis/reaudit-STORY-SCR-CAPY-JCUT-06-…-2026-12-01.md` L58–66 | **Confirm Soft** Soft≠Live |
| Docs md count ~2350 | `find capybara/docs -name '*.md' \| wc -l` → 2350 | **Confirm** |
| Core js ~114 | `find packages/core -name '*.js' \| wc -l` → 114 | **Confirm** |
| Epics 20 / epic STORY dirs 119 / backlog STORY md 159 / active pkgs 119 | `docs/tasks/epics` · `backlog-stories` · `capybara-active-packages` | **Confirm** |
| Bullrun Soft≠Live count 145 | `rg -c Soft≠Live bullrun-launch-index.md` → 145 | **Confirm** |
| Soft≠Live hits across docs md ~1760 | sum of `rg -c Soft≠Live capybara/docs --glob '*.md'` | **Confirm (order-of-magnitude)** |
| Audit / reaudit files | 43 `audit-*.md` · 4 `reaudit-*.md` under `docs/analysis/` | **Confirm** |
| `.env.example` KEY= lines | 21 | **Confirm** |
| `*.vue` under capybara | `find … -name '*.vue'` empty | **Absent** |
| ARCHITECTURE §12 omits host/MCP/auth/journals | `docs/ARCHITECTURE.md` L220–239 | **Fail (doc drift)** |

---

## Track A — SOLID / coupling (runtime)

### A1. Facts table (SOLID axes)

| ID | Claim | Evidence path | SOLID | Result |
|----|-------|---------------|-------|--------|
| A-SRP-01 | DebtLedgerAction is a god action: 12 ops + single if-chain | `packages/core/src/actions/DebtLedgerAction.js` L17–30 (`LEDGER_OPS`) · L386–416 (`if (op === …)`) · **1373** LOC | **S** | **Fail** |
| A-SRP-02 | AdvanceLedgerAction twin god + cross-import debtAmount | `AdvanceLedgerAction.js` L4–13 · L13 (`LEDGER_OPS` 5 ops) · **965** LOC · `require('../debt/debtAmount')` L11 | **S** / coupling | **Fail** |
| A-SRP-03 | authHttp composition root mixes auth+membership+invite+journals | `host/authHttp.js` L40–76 barrel requires · `createAuthRuntime` L526 · **1102** LOC | **S** / **D** | **Fail** |
| A-SRP-04 | signHttp large host edge | `host/signHttp.js` **915** LOC (`wc -l`) | **S** | **Fail** (size) |
| A-DRY-01 | MCP bootstrap duplicates Router init (Provider/Wallet/Token/Actions) | `host/mcp/actionInvoker.js` L41–75 `bootstrapCapybaraRouter` vs `packages/core/src/CapybaraRouter.js` L25–50 `initialize` | **O** / **DRY** | **Fail** |
| A-DRY-02 | MCP re-instantiates Actions by tool.action switch (not only ActionsManager.route) | `actionInvoker.js` L231–311 (`if (tool.action === 0..7)`) · Actions map `actions/index.js` L32–42 | **O** / twin path | **Fail** |
| A-ISP-01 | FAMILY_MCP_TOOLS catalogs ~22 tools incl. full debt/advance surface | `host/mcp/toolRegistry.js` L78–282 (`family.check` … `advance.settle`) · **486** LOC | **I** (wide surface) | **Fail** (fat catalog) |
| A-ISP-02 | Twin Soft stub registry retained | `host/mcp/mcpToolRegistry.js` L1–16 · `PARENT_ONLY_MCP_TOOLS = []` · comment «Distinct from MCP-02» in `toolRegistry.js` L5 | twin Soft | **Confirm** (intentional Soft retire; residual confusion) |
| A-DRY-03 | debt/ ↔ advance/ structural twin (Path/Lock/Writer/Projection/Limits/Availability/StatusHuman) | `packages/core/src/debt/*.js` (13) · `advance/*.js` (8) | **DRY** | **Fail** |
| A-DRY-04 | Writers both lazy-require journalMode | `debt/debtWriter.js` L62–63 · `advance/advanceWriter.js` L78–79 | shared seam OK / copy pattern | **Confirm** twin seam |
| A-DIP-01 | Store triad Memory/Postgres/FailClosed for journals | `journals/index.js` L10–23 · `composeJournalStore.js` L31–72 | **D** (ports present) · matrix cost | **Mixed** — ports OK; env matrix High friction |
| A-CFG-01 | Config: REQUIRED_KEYS + money classes + modes in one build module | `config/build.js` L3–39 · L34 `EMCP_CONFIG_MONEY` · **544** LOC | **S** | **Fail** (config god) |
| A-CFG-02 | Separate limits JSON SSOT debt + advance | `config/debt-limits.json` · `advance-limits.json` (+ `.example`) | multi-channel config | **Confirm** |
| A-CPL-01 | ActivityPayout → Advance + daily-payments + family-catalog + membership | `actions/ActivityPayoutAction.js` L3–16 | cross-domain | **Fail** (high fan-in hub) |
| A-HUB-01 | CapybaraActionsManager is numbered mega-router; reads process.env in action methods | `actions/index.js` L25–42 · L69–108 | **S** / env coupling | **Fail** |
| A-CIRC-01 | Hard circular require A↔B | this fence Read/Grep sample | — | **Unknown** (lazy journalMode reduce risk; no proven cycle) |

### A2. Severity ranked (code)

| Sev | Finding | Paths | Next label (VAL only) |
|-----|---------|-------|------------------------|
| **High** | God ledger actions (Debt 1373 / Advance 965) | `DebtLedgerAction.js` · `AdvanceLedgerAction.js` | optional P1 backlog «split ops / extract use-cases» — **do not** invent STORY here |
| **High** | Twin CLI↔MCP bootstrap + action factory | `CapybaraRouter.js` · `actionInvoker.js` | OP/architect: single composition root |
| **High** | Host god edges authHttp/signHttp | `host/authHttp.js` · `host/signHttp.js` | split route modules / runtime factory |
| **Med** | debt↔advance structural twin without shared ledger core | `debt/` · `advance/` | P1 design «shared ledger primitives» |
| **Med** | ActivityPayout hub coupling | `ActivityPayoutAction.js` | keep pin; avoid new cross-wires |
| **Med** | Config sprawl (env + build + dual limits JSON) | `config/build.js` · `config/*-limits.json` · `.env.example` | docs honesty + optional slim |
| **Low** | mcpToolRegistry Soft empty twin | `mcpToolRegistry.js` | lightweight: pointer-only / archive note |
| **Low** | ARCHITECTURE §12 stale | `docs/ARCHITECTURE.md` L220–239 | lightweight docs sync |

**Verdict Track A:** localized spaghetti / god modules — **yes**. Whole-tree spaghetti — **no** (domain folders exist; Router thin; journals ports explicit).

---

## Track B — dialog friction (meta-architecture)

### B1. Facts table

| ID | Hypothesis | Evidence | Result |
|----|------------|----------|--------|
| B-H1 | Context bloat: docs ≫ runtime | ~2350 md docs vs ~114 core js; tasks tree dominates | **Pass (supported)** |
| B-H2 | Tip block unreadable / anti-dashboard | `bullrun-launch-index.md` **1819** LOC · §Актуальная точка L3–54 stacks Soft≠Live + many Post-audit + closed safe-overrides | **Pass (supported)** |
| B-H3 | Soft≠Live eternal gate | Soft Done + Live Pass Absent as residual OK; Live → JCUT-05 / MHARD-04; ~145 Soft≠Live in bullrun alone | **Pass (supported)** |
| B-H4 | Dual MCP Live residual tracks | `manuals/evidence/mcp-live-tool-pass-residual.md` (MCP-07 / pkg-000112) · `live-mcp-hardening-pass-residual.md` (MHARD-04 / pkg-000121) | **Pass (supported)** |
| B-H5 | Conflicting tips after wipe/restore | Pointer **122** (`current.yaml`) · MHARD-04 audit claims tip **121** + pointer→121 (`audit-…MHARD-04-…-2026-12-01.md` L7, L12, L35) · extract ADV overlay (`capybara-v-extract.md` UTC 2026-11-18) | **Pass (supported)** |
| B-H5b | Bullrun tip vs P7 file conflict | bullrun L7 «Await OP Soft — P7» vs reaudit L58–66 **Wave complete: yes** | **Pass (supported)** — tip stale |
| B-H6 | Compaction / confused seams symptom | `dialog-restore-bastian-controlnaya-540-questions-2026-12-03.md` L17–18 | **Confirm** (artifact) |
| B-H7 | Backlog↔epic twin STORY surface | backlog STORY md **159** vs epic STORY dirs **119** | **Confirm** |
| B-H8 | Soft≠Live ritual volume | ~1760 Soft≠Live hits across `capybara/docs/**/*.md` | **Confirm** |

### B2. Severity ranked (dialog / process)

| Sev | Finding | Why dialogs stick | Next label |
|-----|---------|-------------------|------------|
| **High** | Tip SSOT conflict + stale «Await P7» | Agent re-reads bullrun/audits/extract and waits OP or invents wrong next | **OP** tip hygiene: sync §Актуальная точка to P7 WAVE COMPLETE; single next-action line |
| **High** | Soft≠Live + Live residual dual tracks (JCUT-05 / MHARD-04 / MCP-07) | Safe move = ask again / honesty loop | **OP** choose Live Pass owner story; mark superseded residuals |
| **High** | Docs/tasks volume (~22MB class / 2k+ md) | Compaction before useful execute | **lightweight** tip-slim / archive closed post-audit rows out of tip |
| **Med** | Stale restore extract ADV | Restore overlays wrong OPEN | refresh `capybara-v-extract.md` or stop stage-2 attach until refreshed |
| **Med** | Stale MHARD-04 tip=121 claims | Conflicts with pointer 122 | supersede note on audit header (docs-only) |
| **Low** | Profile Vue claim vs Absent UI | Agents search non-existent SPA | honesty in contract/ARCHITECTURE |

---

## Coupling sketch (verified)

```text
CLI (cli/capybara.js)
  → CapybaraRouter.initialize
  → CapybaraActionsManager.actionMap[0..7,51,52]
       → DebtLedgerAction / AdvanceLedgerAction / ActivityPayoutAction …

MCP (host/mcp)
  → toolRegistry.FAMILY_MCP_TOOLS
  → actionInvoker.bootstrapCapybaraRouter  ← twin of Router.initialize
  → if (tool.action === N) new *Action …

Host HTTP
  → authHttp.createAuthRuntime
       → auth + membership + invite + composeJournalStore
```

---

## What is NOT claimed

- Live Railway Pass / Phase Done / REQ Accept — **not** claimed (Soft≠Live).
- Vue product implementation quality — **N/A** (sources Absent).
- Proven circular `require` cycles — **Unknown**.
- That god-module split must happen before next Live ops — **OP decision**; VAL does not execute.
- That deleting Soft≠Live language is required — honesty lock stays; **tip slim** ≠ drop Soft≠Live discipline.

---

## Next label only (do not execute in VAL)

1. **OP — tip SSOT hygiene (first):** rewrite `bullrun-launch-index.md` §«Актуальная точка» to one tip (pkg-000122) · P7 JCUT-06 complete · **one** Next line (Live residual JCUT-05 **or** MHARD-04 — pick one owner) · move closed Post-audit/safe-override lists out of tip.
2. **lightweight — restore honesty:** refresh or fence `capybara-v-extract.md`; supersede MHARD-04 tip=121 header vs pointer 122.
3. **optional P1 (later, not this fence):** stories to split Debt/Advance actions · unify MCP/CLI composition root · slim authHttp — only if OP opens backlog wave.
4. **Do not:** activate pkg · P3 · invent Live Pass · rewrite immutable pkg YAML.

---

## Report contract check

| Item | Status |
|------|--------|
| Scope + AC/tip anchors | Present |
| Facts tables with paths | Present |
| No code patches | Honored |
| Next label only | Honored |
| Soft≠Live | Honored |
