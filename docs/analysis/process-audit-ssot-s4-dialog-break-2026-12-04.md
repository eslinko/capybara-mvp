# Process audit — why SSOT remediation dialogs break at S4

- **Тип:** external process audit · Soft≠Live · **Правила:** `@.cursor/rules/analysis.mdc`
- **UTC:** `2026-12-04T09:54:46Z` (`builder_resolve_queue.py --print-utc-now`)
- **builder_project:** `capybara` · fence: process / SSOT status — **no** product code · **no** S4 apply in this file
- **Parent audit:** [`architecture-dialog-friction-solid-audit-2026-12-03.md`](./architecture-dialog-friction-solid-audit-2026-12-03.md)
- **Proposal + §4 matrix:** [`proposal-ssot-dialog-friction-remediation-2026-12-03.md`](./proposal-ssot-dialog-friction-remediation-2026-12-03.md)
- **Apply plan:** [`.cursor/plans/ssot_dialog_friction_fix_829a3478.plan.md`](../../../.cursor/plans/ssot_dialog_friction_fix_829a3478.plan.md)

---

## Executive verdict

S0–S3 **уже Present Soft на диске**. Волна не закрыта, потому что **S4 bookkeeping Absent** (нет closure-файла; proposal §8 всё ещё «await OP apply»). Диалог «ломается на финише» не из‑за незавершённого tip slim, а из‑за **status SSOT deadlock** + **тяжёлой §4-матрицы с path sprawl**, из‑за которой агент перезапускает apply вместо двух коротких Write.

---

## 1. Operator mirror vs disk (facts)

| Wave | Operator claim | Disk this UTC | Result |
|------|----------------|---------------|--------|
| S0 tip slim + History | Present Soft | `bullrun-launch-index.md` L3–14 tip · L16 `## History / closed overrides` · Post-audit in tip = 2 · Safe-override in tip = 0 · Next MHARD-04/JCUT-05 · **no** «Await P7» | **Confirm Soft** |
| S1 supersede | Present Soft | MHARD-04 audit L3 `SUPERSEDED tip claim` · MCP-07 residual superseded→MHARD-04 · MHARD-04 residual «Current MCP Live residual owner» | **Confirm Soft** |
| S2 extract Tip honesty | Present Soft | `capybara-v-extract.md` L4 Refreshed 2026-12-03 · L7 Tip honesty · Overlay Tip preferred | **Confirm Soft** |
| S3 ARCH + mcpToolRegistry | Present Soft | `ARCHITECTURE.md` L222 Vue Absent · §12 host/mcp Present Soft · `mcpToolRegistry.js` L5 Callable SSOT | **Confirm Soft** |
| verify pkg-000122 | ok Soft | `--verify` → pkg-000122 | **Confirm Soft** |
| S4 closure file | Absent Soft | `ssot-dialog-friction-closure*.md` **Absent** | **Confirm Soft** |
| Proposal §8 | Absent Soft / await apply | §8 L206–209 still `S0–S4 applied = Absent` | **Confirm Soft (stale)** |
| Plan todo s4 | in_progress | plan frontmatter `s4-closure: in_progress` · S0–S3 `completed` | **Confirm Soft** |

**Spot-check:** measurable §4 gates for tip (C-TIP-01…07 proxies) look **Pass Soft** on disk without writing closure. Missing = **artifacts**, not content.

---

## 2. Narrow spots (process)

| ID | Narrow spot | Why it burns / stalls | Evidence |
|----|-------------|----------------------|----------|
| P-N1 | **S4 = 23-row reaudit** | §4 lists ~20 Pass IDs + 3 WAIVED — finish step costlier than S0–S3 edits | proposal §4 |
| P-N2 | **Multi-root path sprawl** | Closure checks span methodology extract + capybara docs + host `.js` comment | extract under `docs/methodology/…` · `host/mcp/mcpToolRegistry.js` |
| P-N3 | **VAL RO habit vs Write DoD** | Capybara V / analysis.mdc psychology = re-Read matrix; DoD needs Write closure + §8 | VAL hard bans vs proposal §6 step 5 |
| P-N4 | **Plan immutability trap** | «Implement plan / do not edit plan» leaves `s4-closure: in_progress` forever | plan L17–19 |
| P-N5 | **C-TIP gates → fat bullrun body** | Tip is 12–13 lines; file still ~1820+ lines · History L16–60 dense · Soft≠Live still high in body | `bullrun-launch-index.md` |
| P-N6 | **Soft≠Live ritual on finish** | Safe agent move = restating Soft≠Live instead of writing 2 files | tip Next Soft≠Live · C-SNL-01/02 |
| P-N7 | **New S4 plan invent** | Operator says «пишу отдельный plan» → second plan restarts full matrix | process risk (OP message) |

---

## 3. Dangerous / confused seams

| ID | Seam | Conflict | Dialog effect |
|----|------|----------|---------------|
| P-D1 | **Status SSOT deadlock** | Disk S0–S3 Present Soft vs proposal §8 Absent vs plan s4 in_progress | Agent believes wave not applied → re-runs S0–S3 or waits OP |
| P-D2 | **Dual/triple tip after wipe** | Tip honesty extract OK, but Mission/ADV arc still in extract body | Stage-2 restore can revive ADV OPEN if Tip honesty skipped |
| P-D3 | **«Docs-only» vs host edit** | S3 touched `mcpToolRegistry.js` | Finish may reopen «code review» / role fence fight |
| P-D4 | **Methodology outside focus_folder** | Extract not under `capybara/` | Fence arguments mid-S4 |
| P-D5 | **History still anti-dashboard** | Tip slim fixed tip; History keeps full Post-audit/safe-override flood | Compaction when agent Reads past tip |
| P-D6 | **Closure filename date lock** | Plan names `…-2026-12-03.md` while today UTC 2026-12-04 | Agent hesitates / invents second name / re-plans |

---

## 4. Ranked failure modes — «ломается при завершении»

1. **Status SSOT deadlock (P-D1)** — highest: Absent §8 + Absent closure override disk truth.
2. **S4 matrix + path sprawl (P-N1/P-N2)** — finish step max tool/context cost.
3. **Bullrun body / History density (P-N5/P-D5)** — compaction mid-verify.
4. **VAL RO vs Write (P-N3)** — matrix re-run without Write.
5. **Plan todo stuck in_progress (P-N4)** — UI says unfinished forever.
6. **Extract ADV contamination on wipe (P-D2)** — wrong NEXT after restore.
7. **Invent second S4 plan (P-N7)** — resets progress narrative.

---

## 5. What this is NOT

- Not a claim that S0–S3 failed Soft.
- Not Live Pass / REQ Accept.
- Not authorization to re-edit tip/History/banners/extract/ARCH unless §4 Fail found.
- Not inventing a new STORY/pkg for bookkeeping.

---

## 6. Minimal safe finish (recommendation only — not applied here)

Touch **only**:

1. **CREATE** `capybara/docs/analysis/ssot-dialog-friction-closure-2026-12-03.md` (name locked by proposal/plan Soft) — Pass/Fail §4 + C-DEFER WAIVED.
2. **EDIT** proposal **§8 only** → S0–S4 Present Soft · §4 Present Soft + link closure · Next = Live residual MHARD-04 / JCUT-05 (not «await apply»).
3. Optional OP: mark plan `s4-closure` completed (or ignore plan UI; truth = §8 + closure).

**Do not** re-apply S0–S3 · do not Read full bullrun body · tip slice L3–14 + `--verify` enough for C-TIP.

---

## 7. Next label

- **OP / Agent (short fence):** execute minimal S4 recipe §6 — **or** stop inventing new plans.
- **VAL after Write:** confirm closure Present Soft · §8 flipped Soft.
- **Not next:** architecture re-audit · god-module P1 · Live Pass invent.
