# Proposal — SSOT remediation for dialog friction (capybara)

- **Тип:** analysis proposal · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **UTC:** `2026-12-03T15:07:16Z` (`builder_resolve_queue.py --print-utc-now`)
- **builder_project:** `capybara`
- **Parent audit:** [`architecture-dialog-friction-solid-audit-2026-12-03.md`](./architecture-dialog-friction-solid-audit-2026-12-03.md)
- **Fence:** proposal + closure AC only · **name ≠ create** STORY/pkg · ≠ invent Live Pass · no product code in this wave
- **Wave class:** **lightweight / OP docs hygiene** (post-Done tip honesty) — **not** P4 substitute · **not** P3

---

## 1. Problem (from audit)

Audit executive verdict: диалоги стопорятся из‑за **конфликтного и раздутого SSOT tip**, не из‑за «всего монолита-спагетти».

Source findings (Track B + SSOT-facing Track A Low):

| Audit ID | Failure (SSOT) | Audit § |
|----------|----------------|---------|
| B-H5 / B-H5b | Tip conflict: pointer **122** vs MHARD-04 tip **121** vs bullrun «Await P7» vs P7 WAVE COMPLETE | Track B · baseline L36–38 |
| B-H2 | §«Актуальная точка» anti-dashboard (Post-audit + closed safe-overrides in tip) | B2 High |
| B-H3 / B-H4 | Dual/triple Live residual tracks without single Next owner | B-H3 · B-H4 |
| B-H5 extract | Stale `capybara-v-extract.md` ADV overlay | B2 Med |
| B-H5 MHARD | Stale audit header tip=121 | B2 Med |
| B-H1 / B-H8 | Tip Soft≠Live volume / context bloat (tip slice, not delete Soft≠Live discipline) | B-H1 · B-H8 |
| A-ARCH (A2 Low) | `docs/ARCHITECTURE.md` §12 omits host/MCP/auth/journals | A2 Low |
| A-ISP-02 | Empty Soft twin `mcpToolRegistry.js` confuses restore | A2 Low |
| profile Vue | Bullrun title / profile «Vue» vs `*.vue` Absent | baseline L46 · B2 Low |

**Out of this SSOT wave (explicit defer):** A-SRP-01…04, A-DRY-01…03, A-CFG-01, A-CPL-01, A-HUB-01 — require optional future P1 backlog **only if OP opens**; closing them is **not** required to close dialog-friction SSOT failures.

---

## 2. Solution shape (SSOT-only)

```text
Wave S0 — Tip SSOT lock (bullrun §Актуальная точка + pointer honesty)
Wave S1 — Supersede conflicting tip claims (MHARD-04 audit header · MCP residual pointer)
Wave S2 — Restore extract refresh / fence
Wave S3 — ARCHITECTURE §12 honesty + Vue Absent note + mcpToolRegistry pointer
Wave S4 — VAL reaudit checklist (this file §4) → all SSOT rows Pass
```

**Default OP locks (proposal defaults — OP may override in tip before apply):**

| Lock | Default |
|------|---------|
| Soft tip pkg | Keep **pkg-000122** (do not rewrite pointer unless OP activates new pkg) |
| Soft wave JCUT-06 | **P7 WAVE COMPLETE** (cite reaudit) — remove «Await OP P7» |
| Live residual **journals** owner | **JCUT-05** (`live-journals-supabase-cutover` residual) |
| Live residual **MCP tools** owner | **MHARD-04** — supersedes MCP-07 residual as current MCP Live track |
| Soft≠Live | Keep honesty language · **slim tip**, do not delete discipline from product docs |

---

## 3. Proposed edits (paths only — execute on OP «apply»)

### S0 — Tip slim template for `bullrun-launch-index.md` §«Актуальная точка»

Replace the tip **block** (currently L3–~54 noise) with a short fixed schema:

```markdown
## Актуальная точка (Builder Queue)

- **Last closed story:** STORY-SCR-CAPY-JCUT-06 … 🟢 Done Soft Soft≠Live
- **Last closed wave:** P7 Soft WAVE COMPLETE Soft — [reaudit-JCUT-06-2026-12-01](../analysis/reaudit-STORY-SCR-CAPY-JCUT-06-postgres-list-pagination-2026-12-01.md)
- **Active pkg / pointer:** pkg-000122 · `capybara-active-package.current.yaml`
- **Verify:** `… --project capybara --verify` → tip pkg-000122
- **Next (one line):** Await OP Soft — Live residual owner **MHARD-04** (MCP) · journals residual **JCUT-05** · ≠ invent Live Pass Soft
- **Post-audit (current tip only):** JCUT-06 P4+P7 · MHARD-04 Soft Residual (link)
- **Archive:** closed Post-audit / safe-override lists → move under `## History / closed overrides` (below tip, not in tip)

```

Do **not** list ADV-03…MINT / every closed `run_mode=` inside tip.

### S1 — Supersede stale tip claims

| File | Edit |
|------|------|
| `docs/analysis/audit-STORY-SCR-CAPY-MHARD-04-live-pass-evidence-soft-ne-live-2026-12-01.md` | Header banner: **SUPERSEDED tip claim** — as-of 2026-12-03 pointer = **pkg-000122**; historical tip at audit time = pkg-000121 |
| `docs/manuals/evidence/mcp-live-tool-pass-residual.md` | Add: **Superseded as current MCP Live residual by** MHARD-04 evidence `live-mcp-hardening-pass-residual.md` (MCP-07 remains historical Soft residual) |
| `docs/manuals/evidence/live-mcp-hardening-pass-residual.md` | Add: **Current MCP Live residual owner Soft** (tip Next) Soft≠Live |

### S2 — Restore extract

| File | Edit |
|------|------|
| `docs/methodology/Zeya888-builder-queue/analysis/dialog-restore-extracts/capybara-v-extract.md` | Refresh **Overlay OPEN/NEXT** to tip pkg-000122 · P7 JCUT-06 complete · Live→MHARD-04/JCUT-05; mark ADV arc **Closed historical**; prefer Tip honesty over ADV smoke as default next |

### S3 — Doc honesty

| File | Edit |
|------|------|
| `docs/ARCHITECTURE.md` §12 | Add `host/`, `host/mcp/`, `auth/`, `debt/`, `advance/`, `journals/`, `membership/`, `invite/`, `roleGate/` (tree honesty) |
| `docs/ARCHITECTURE.md` or bullrun H1 | Note: **Vue UI sources Absent** in `capybara/` (mockups-only) Soft |
| `host/mcp/mcpToolRegistry.js` header **or** `MCP-TOOLS-REFERENCE.md` | One-line: Soft empty twin; **callable SSOT** = `toolRegistry.js` `FAMILY_MCP_TOOLS` |

### S4 — VAL closure

Run §4 checklist; write short `ssot-dialog-friction-closure-YYYY-MM-DD.md` (or append §5 status table here) with Pass/Fail per row.

---

## 4. Closure validation matrix (SSOT) — exact AC

Каждый audit-сбой SSOT закрывается **только** если все checks Pass. Метод: Read/Glob/`rg` · Soft≠Live · ≠ invent Live.

### 4.1 Tip / pointer honesty (B-H5, B-H5b, B-H2)

| Close ID | Audit IDs | Validation (exact) | Pass iff |
|----------|-----------|--------------------|----------|
| C-TIP-01 | B-H5b | `bullrun-launch-index.md` §Актуальная точка **does not** contain `Await OP` + `P7` as Next for JCUT-06 | string Absent in tip Next · **and** tip cites P7 WAVE COMPLETE / reaudit path Present |
| C-TIP-02 | B-H5 | `capybara-active-package.current.yaml` `package_file` contains `pkg-000122` | Confirm |
| C-TIP-03 | B-H5 | `--project capybara --verify` stdout mentions tip/pkg-000122 | exit 0 + tip 122 |
| C-TIP-04 | B-H5 | MHARD-04 audit `…-2026-12-01.md` header contains **SUPERSEDED** (or equivalent) re tip 121 **and** current tip 122 | Present |
| C-TIP-05 | B-H2 | Count of `- **Post-audit` lines **inside** §Актуальная точка ≤ **3** (current tip only) | `rg` count ≤ 3 in tip section |
| C-TIP-06 | B-H2 | Count of `- **Safe-override` lines **inside** tip section = **0** (moved to History) | = 0 in tip |
| C-TIP-07 | B-H2 | Tip section line count ≤ **40** (from `## Актуальная точка` until next `##`) | ≤ 40 |

### 4.2 Live residual single-owner honesty (B-H3, B-H4)

| Close ID | Audit IDs | Validation (exact) | Pass iff |
|----------|-----------|--------------------|----------|
| C-LIVE-01 | B-H3 | Tip **Next** names **at most two** Live residual owners: MHARD-04 (MCP) and/or JCUT-05 (journals) — no MCP-07 as current | MCP-07 not in tip Next as active owner |
| C-LIVE-02 | B-H4 | `mcp-live-tool-pass-residual.md` has superseded→MHARD-04 pointer | Present |
| C-LIVE-03 | B-H4 | `live-mcp-hardening-pass-residual.md` marked current MCP Live residual Soft | Present |
| C-LIVE-04 | B-H3 | No tip claim «Live Pass» / REQ Accept as Done Soft alone | invent strings Absent in tip |

### 4.3 Restore extract (B-H5 extract, B-H6 related)

| Close ID | Audit IDs | Validation (exact) | Pass iff |
|----------|-----------|--------------------|----------|
| C-EXT-01 | B-H5 | `capybara-v-extract.md` Overlay OPEN/NEXT mentions pkg-000122 **or** JCUT-06 P7 complete / Live MHARD-04\|JCUT-05 | Present |
| C-EXT-02 | B-H5 | Overlay does **not** list advance-limits smoke as sole primary NEXT without Tip honesty pref | Tip honesty preferred / ADV marked historical |
| C-EXT-03 | — | Extract UTC or «refreshed» note ≥ 2026-12-03 | Present |

### 4.4 Architecture / profile honesty (A2 Low, Vue)

| Close ID | Audit IDs | Validation (exact) | Pass iff |
|----------|-----------|--------------------|----------|
| C-ARCH-01 | A2 Low ARCH | `docs/ARCHITECTURE.md` §12 tree lists `host/` and `host/mcp/` | Present |
| C-ARCH-02 | A2 Low ARCH | §12 lists at least `auth/` **or** journals domain under core | Present |
| C-VUE-01 | B2 Low | ARCHITECTURE **or** bullrun H1 notes Vue UI sources Absent / mockups-only | Present |
| C-MCP-01 | A-ISP-02 | Manual or `mcpToolRegistry.js` header points callable SSOT → `toolRegistry.js` | Present |

### 4.5 Soft≠Live discipline (must stay)

| Close ID | Audit IDs | Validation (exact) | Pass iff |
|----------|-----------|--------------------|----------|
| C-SNL-01 | What-is-NOT | Soft≠Live still appears in tip Next / residual lines (honesty not deleted) | ≥ 1 Soft≠Live in tip |
| C-SNL-02 | — | No new claim Live Pass Absent → invent OPEN Soft product gap | Confirm residual language |

### 4.6 Explicit non-goals (always Pass for this wave if untouched)

| Close ID | Audit IDs | Note |
|----------|-----------|------|
| C-DEFER-CODE | A-SRP-* · A-DRY-01/02 · A-CFG-01 · A-CPL-01 · A-HUB-01 | **WAIVED this wave** `reason=ssot-only-remediation` · `follow_up=OP optional P1` — **not** Fail of S0–S4 |
| C-DEFER-TWIN | A-DRY-03 · B-H7 backlog/epic twin | **WAIVED this wave** · follow_up=OP archive policy later |
| C-DEFER-BLOAT | B-H1 full 2350 md / B-H8 corpus-wide Soft≠Live count | **WAIVED this wave** · tip slim (C-TIP-05…07) is the measurable proxy |

---

## 5. Definition of Done (SSOT remediation)

**SSOT dialog-friction wave CLOSED** iff:

1. All of **C-TIP-01…07**, **C-LIVE-01…04**, **C-EXT-01…03**, **C-ARCH-01…02**, **C-VUE-01**, **C-MCP-01**, **C-SNL-01…02** = **Pass**.
2. **C-DEFER-*** rows recorded as WAIVED with reason/follow_up (not silent skip).
3. Parent audit remains SSOT of findings; this proposal remains SSOT of closure AC.
4. Soft≠Live · ≠ invent Live Pass · pointer not rewritten without OP.

**Product Done ≠** this checklist alone if OP also required Live Pass — Live remains residual on MHARD-04 / JCUT-05.

---

## 6. Apply order (operator)

| Step | Who | Command / ask |
|------|-----|----------------|
| 0 | OP | Approve defaults §2 (or override Live owners) |
| 1 | BLD/docs | Apply S0 tip slim on `bullrun-launch-index.md` |
| 2 | BLD/docs | Apply S1 supersede banners |
| 3 | BLD/docs | Apply S2 extract refresh |
| 4 | BLD/docs | Apply S3 ARCHITECTURE + MCP pointer + Vue note |
| 5 | VAL | Run §4 matrix → write closure status (Pass/Fail table) |
| 6 | OP | If all Pass → treat dialog-friction SSOT as remediations Done Soft Soft≠Live |

---

## 7. Forbidden

- Invent new STORY/pkg/activate for SSOT tip hygiene (unless OP escalates to BQ).
- P3/P6 on god-module split inside this proposal.
- Claiming Live Pass / REQ Accept from Soft tip edits.
- Deleting Soft≠Live from product honesty locks.
- Editing parent audit findings (append-only link from here).

---

## 8. Status (this file)

| Wave | Status as-of UTC |
|------|------------------|
| Proposal authored | **Present** Soft |
| S0–S4 applied | **Present** Soft |
| §4 closure Pass | **Present** Soft — [ssot-dialog-friction-closure-2026-12-03.md](./ssot-dialog-friction-closure-2026-12-03.md) |

**Next label:** Await OP Soft — Live residual **MHARD-04** (MCP) · journals **JCUT-05** · ≠ invent Live Pass Soft.

**VAL §4 stamp Soft:** `2026-12-04T10:03:47Z` — matrix Pass Soft · see closure file Soft · apply plan UI not required Soft.
