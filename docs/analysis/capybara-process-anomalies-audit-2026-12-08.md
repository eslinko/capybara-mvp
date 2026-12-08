# Capybara — deep process anomalies audit (2026-12-08)

**Mode:** analysis.mdc — facts from disk / CLI only.  
**Scope:** process SSOT under `capybara/docs/tasks/**` (+ key pointers into `capybara/docs/{requirements,architecture,analysis}`). Not product Vue/Node quality.  
**BQ baseline:** registry profile `capybara` — `--verify` OK (methodology audit r2).  
**Trigger:** operator ask for deeper anomalies (example: `Soft Soft Soft…` in process files).

## Method

1. Enumerate `capybara/docs/tasks/**/*.{md,yaml,yml}`.
2. Count token spam: `\bSoft\b`, `Soft Soft`, runs of `Soft Soft Soft…`.
3. Cross-check status surfaces: `bullrun-launch-index.md`, `backlog-stories/INDEX.md`, epic `EPIC-SCR-CAPY-JNORM`, tip pkg, dashboard.
4. Resolve markdown links from key indexes against real paths.
5. CLI: `builder_resolve_queue.py --project capybara --verify` and `--check-dates`.

## Executive verdict

`--verify` / `--check-dates` are **green**, but process prose under JNORM (and some MHARD/waves) is **heavily corrupted** by interstitial `Soft` tokens. Several **status SSOT splits** and **broken relative links** in the main backlog INDEX are Present on disk. Dashboard claims Soft spam cleaned for itself; INDEX / epic task READMEs / waves still carry the spam.

## A1 — Interstitial `Soft` spam (primary anomaly)

### Pattern (verified)

Legitimate methodology tokens (`Soft≠Live`, «Soft unit», Soft vs Live Pass) were **expanded** so that many sentences became word salad:

```text
Soft Soft honesty Soft Soft: Soft Soft full Soft Soft blob Soft Soft is Soft Soft not Soft Soft the Soft Soft only Soft Soft SoT …
```

Sample source (worst density file found):

[`../tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire/task-scr-capybara-t04-soft-honesty-blob-not-only-sot/README.md`](../tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-04-legacy-payload-dual-read-retire/task-scr-capybara-t04-soft-honesty-blob-not-only-sot/README.md)

Also: status lines like `🟢 Done Soft Soft≠Live Soft Soft · Soft Soft P8 Soft Soft Soft≠Live Soft Soft · Soft Soft feat Soft Soft …`.

### Counts (scan 2026-12-08)

| Metric | Value |
|--------|------:|
| Files with ≥1 `Soft Soft Soft` run | **68** |
| Files with high Soft density (`Soft Soft`≥5 or `Soft`≥20) | **166** |
| Sum of `Soft Soft Soft…` run matches | **631** |
| Sum of `Soft Soft` matches | **4183** |
| `Soft Soft` inside `epics/EPIC-SCR-CAPY-JNORM/**/README.md` alone | **2091** |
| Lines in `backlog-stories/INDEX.md` with Soft ≥35% of tokens | **11** |
| `OP-capybara.session.yaml` line Soft ratio | up to **79%** of tokens |

Top density files (by `Soft Soft Soft` runs): mostly `EPIC-SCR-CAPY-JNORM` task READMEs + story gates; also `wave-20261207-capy-jnorm07.md` (`Soft Soft` = **240**), JNORM epic/INDEX, main `backlog-stories/INDEX.md`, older run-summaries.

### Spill beyond JNORM

`Soft Soft` ≥10 also Present under:

- `run-reports/operator-waves/wave-2026120{6,7}-*.md`
- multiple `run-summary-20261205-*jnorm*`
- several `EPIC-SCR-CAPY-MHARD/**/README.md` (lower than JNORM, still elevated)

### Counter-example (clean-ish)

[`../tasks/capybara-backlog-dashboard.md`](../tasks/capybara-backlog-dashboard.md) header notes `cleaned Soft spam` and scan finds **`Soft Soft` = 0** in that file — cleanup was **partial / surface-local**, not tree-wide.

**Hypothesis (not proven as single commit):** tip-honesty / Soft≠Live fixup that inserted `Soft` around tokens instead of editing status fields. This audit does **not** attribute an author without git blame (out of scope unless operator asks).

---

## A2 — Status SSOT split: JNORM-05

| Surface | On-disk status |
|---------|----------------|
| [`backlog-stories/.../STORY-SCR-CAPY-JNORM-05-….md`](../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/STORY-SCR-CAPY-JNORM-05-soft-ne-live-evidence-honesty.md) | **🔵 Todo** |
| [`backlog-stories/.../INDEX.md`](../tasks/backlog-stories/capybara-journal-normalize-user-bind-remigration/INDEX.md) row | **🔵 Todo** + Soft Soft spam · tip pkg-000127 wording |
| Main [`backlog-stories/INDEX.md`](../tasks/backlog-stories/INDEX.md) JNORM-05 row | **🔵 Todo** |
| Epic pipeline story [`epics/.../STORY-SCR-CAPY-JNORM-05-….md`](../tasks/epics/EPIC-SCR-CAPY-JNORM/stories/STORY-SCR-CAPY-JNORM-05-soft-ne-live-evidence-honesty/STORY-SCR-CAPY-JNORM-05-soft-ne-live-evidence-honesty.md) | **🟢 Done Soft≠Live** · Done stamp `2026-12-05T10:00:43Z` · tasks t01–t0x marked Done |
| [`run-summary-20261205-1000-capy-jnorm-05-….md`](../tasks/run-reports/run-summary-20261205-1000-capy-jnorm-05-soft-ne-live-evidence-honesty.md) | Present (P3-era summary) |
| [`bullrun-launch-index.md`](../tasks/bullrun-launch-index.md) §Актуальная точка | **Next = JNORM-08**; JNORM-05 mentioned as honesty **residual**, not as open next story |

**Fact:** backlog vs epic disagree on whether JNORM-05 is closed. Operator «Next» is JNORM-08 while backlog still shows JNORM-05 Todo.

---

## A3 — Dashboard progress vs tip / bullrun

From [`capybara-backlog-dashboard.md`](../tasks/capybara-backlog-dashboard.md) (Updated `2026-12-08T11:34:36Z`):

- Overall progress text: **«JNORM 6 Done / 7 Todo»**.

From disk tip / bullrun:

- Pointer: `pkg-000129` = **JNORM-07** ([`capybara-active-package.current.yaml`](../tasks/capybara-active-package.current.yaml)).
- Bullrun: last closed **JNORM-07** Done Soft≠Live; next **JNORM-08**.

**Anomaly:** dashboard Phase-3 progress line is **stale relative to tip pkg-000129 / bullrun** (undercounts closed JNORM stories).

---

## A4 — Broken relative links in main backlog INDEX

File: [`backlog-stories/INDEX.md`](../tasks/backlog-stories/INDEX.md).

| Link form in INDEX | Resolves to | Exists? | Correct form |
|--------------------|-------------|---------|--------------|
| `../requirements/…` | `capybara/docs/tasks/requirements/…` | **No** (`tasks/requirements` Absent) | `../../requirements/…` → `capybara/docs/requirements/…` **Yes** |
| `../architecture/…` | `capybara/docs/tasks/architecture/…` | **No** | `../../architecture/…` |
| `../analysis/…` (many) | under `tasks/` | often **No** | `../../analysis/…` |

Counts in that INDEX: `../requirements/` **30** vs `../../requirements/` **2**; `../architecture/` **32** vs `../../architecture/` **2**.

Footer/epic links that already use `../../requirements/16-…` work. Older REQ/arch rows using one `../` are **false Present** in markdown UI.

---

## A5 — Dual story trees (expected pattern + drift risk)

- Backlog `STORY-SCR-CAPY*.md`: present under `backlog-stories/`.
- Epic materialized copies: **126** stems exist in **both** backlog and `epics/` (by design for P1.3 → epic_story_tree).

**Risk (realized in A2):** status edited on one side only → operator INDEX lies relative to pipeline tree.

JNORM task README scan under epic tree: **26** files with 🟢 Done markers vs **4** still showing Todo markers (including Soft-corrupted Todo on completed-looking tasks such as t04 honesty README above).

---

## A6 — Operator session residual Soft / stale residual text

[`run-reports/operator-sessions/OP-capybara.session.yaml`](../tasks/run-reports/operator-sessions/OP-capybara.session.yaml):

- Soft Soft spam in recent lines.
- Mentions **JNORM-06 residual uncommitted** while tip is **pkg-000129 / JNORM-07 Done** — session note looks **stale** vs pointer (uncommitted claim not re-verified in this audit beyond text conflict).

[`OP-capybara.process.md`](../tasks/run-reports/operator-sessions/OP-capybara.process.md): `Soft Soft` = **0** (cleaner sibling).

---

## A7 — What is *not* anomalous (verified OK)

| Check | Result |
|-------|--------|
| `python3 …/builder_resolve_queue.py --project capybara --verify` | OK |
| same + `--check-dates` | rc 0; no FAIL/WARN lines in output |
| Tip pkg file for pointer `pkg-000129-…yaml` | Present; story_key JNORM-07; paths under epic tree |
| Duplicate backlog story **stems** (same filename twice under backlog) | **0** |
| BQ methodology O/V / contract / bw README for `capybara` | Present (r2 audit) |
| Legitimate `Soft≠Live` as honesty marker | Still used intentionally in bullrun / stories — **distinct** from interstitial Soft spam |

---

## Severity (process-only)

| Sev | Finding |
|-----|---------|
| **P0** | None for CLI verify / missing tasks_dir |
| **P1** | **A2** JNORM-05 backlog Todo vs epic Done — blocks honest «what is next» if operator trusts backlog INDEX alone |
| **P1** | **A4** mass broken `../requirements|architecture` links in main INDEX |
| **P2** | **A1** Soft Soft Soft spam — readability / tip honesty corrupted; high density in JNORM task READMEs + waves |
| **P2** | **A3** dashboard «JNORM 6 Done / 7 Todo» stale vs tip JNORM-07 / next 08 |
| **P3** | **A5/A6** dual-tree drift risk; OP session Soft + stale JNORM-06 residual wording |

## Likely fix classes (analysis only — no auto-fix)

1. **Detox Soft spam:** mechanical pass that removes interstitial ` Soft` / `Soft Soft` while preserving intentional `Soft≠Live` and «Soft unit» phrases — needs dry-run + human spot-check (name≠create / do not invent Live Pass).  
2. **Reconcile JNORM-05:** pick one SSOT (backlog vs epic) and sync INDEX + bullrun residual wording.  
3. **Fix INDEX link depth:** `../requirements|architecture|analysis` → `../../…` where target is under `capybara/docs/`.  
4. **Refresh dashboard** Phase-3 JNORM counts to match bullrun tip.  
5. **Refresh or clear** Soft-corrupted OP session bullets after confirm git dirty state.

## Remediation applied (2026-12-08T12:34:47Z)

| Anomaly | Action |
|---------|--------|
| **A1 Soft spam** | Detox under `docs/tasks/**` protecting `Soft≠Live` / Soft unit(s). Post-count: `Soft Soft Soft` = **0**, `Soft Soft` = **0**. YAML restored from git after first pass stripped indents; 33 md with severe indent loss restored + safe line-preserving detox. |
| **A2 JNORM-05** | Backlog story + both INDEX rows → **Done Soft≠Live** (`2026-12-05T10:00:43Z` · pkg-000127); Live Pass / evidence path remain Absent Soft≠Live. Bullrun Next stays JNORM-08 with residual note. |
| **A3 dashboard** | Phase-3 / Overall → JNORM 01–07 Done Soft≠Live · 08…13 Todo · tip pkg-000129 / Next JNORM-08. |
| **A4 INDEX links** | `../requirements\|architecture\|analysis` → `../../…` where targets exist under `capybara/docs/`. |
| **A5 dual-tree** | JNORM-04 epic/tasks synced Done Soft≠Live (gate PASS already Present); Done JNORM-01…07 task READMEs no longer Todo Soft≠Live. |
| **A6 OP session** | Soft spam cleared; status_note aligns tip pkg-000129 / Next JNORM-08 / JNORM-05 Done Soft≠Live residual. |

**Verify:** `builder_resolve_queue.py --project capybara --verify` → OK (pkg-000129).

## Smoke (this audit)

- [x] Soft Soft Soft density ranked  
- [x] JNORM-05 multi-surface status table  
- [x] Link resolve `../` vs `../../` for requirements  
- [x] tip pkg-000129 / bullrun Next read  
- [x] `--verify` + `--check-dates`  
- [x] No product code edits; report-only  
- [x] Remediation smoke: Soft Soft Soft=0 · verify OK · JNORM-05 Done · INDEX links  

## Related

- BQ profile audit: [`../../../docs/methodology/Zeya888-builder-queue/analysis/bq-profiles-methodology-audit-2026-12-08-r2.md`](../../../docs/methodology/Zeya888-builder-queue/analysis/bq-profiles-methodology-audit-2026-12-08-r2.md)  
- Operator contract: [`../../../docs/methodology/Zeya888-builder-queue/contracts/capybara-operator-contract.md`](../../../docs/methodology/Zeya888-builder-queue/contracts/capybara-operator-contract.md)  
