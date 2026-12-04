# Dialog restore — Bastian controlnaya 540 — questions Soft≠Live

**UTC:** `2026-12-03T12:06:06Z` (`builder_resolve_queue.py --print-utc-now`)  
**Profile:** `builder_project: capybara` · focus `capybara/`  
**Role:** validator / analysis (`analysis.mdc`) — restore stitch after broken mega-chat  
**Source:** operator paste (prior Capybara dialog) + disk verify this UTC  
**Soft≠Live:** this file ≠ invent Live Pass / Phase Done / second payout

---

## 1. Identity

| Field | Value |
|-------|-------|
| Mission | Restore operator context for Bastian controlnaya payout + pin narrow seams for stitch answers |
| Dialog class | VAL / analysis restore (not BLD Execute in this wave) |
| Tip lock | `capybara-active-package.current.yaml` → `pkg-000122` JCUT-06 — **do not rewrite tip** |
| Prior chat failure mode | Context compaction / confused seams — Execute unreliable there |

---

## 2. Mission lock (accepted from operator paste)

| Item | Lock |
|------|------|
| Work | Контрольная 4 (математика, RU, grade-6, control/controlnaya) |
| Score rule | 100% = 600 CAPY → **90% = 540 CAPY** |
| Work date | **29.11** (= `2026-11-29`) — **not** payout calendar day |
| Money | Parent → Bastian **540 CAPY** already on-chain — **no second payout** |
| Accounting | Mark «работа от 29.11» (interim via `period` / ops_note; no activity `comment` field) |

---

## 3. Verified on disk (this UTC)

| Claim | Evidence | State |
|-------|----------|-------|
| Fix commit on `dev` | `git log` `f6b9819` — `fix(mcp): inject journalStore into activity payout Soft≠Live` · touches `host/mcp/actionInvoker.js`, `packages/core/src/actions/ActivityPayoutAction.js`, JCUT-02 unit | **Confirm Soft** · `f6b9819` ancestor of HEAD Soft |
| Action 4 accepts `journalStore` | `ActivityPayoutAction.js` options/`journalStore`; `actionInvoker.js` passes `journalStore` for action 4 · `skipPayout` / `period` Present Soft | **Confirm Soft** |
| Arch draft ACT-05 | [`../architecture/02-activity-payout-advance/04-optional-activity-work-date.md`](../architecture/02-activity-payout-advance/04-optional-activity-work-date.md) | **Present Soft** |
| STORY ACT-05 file | `docs/tasks/backlog-stories/capybara-act/STORY-SCR-CAPY-ACT-05-optional-activity-work-date.md` | **Absent Soft** (package has ACT-01…04 only) |
| `pkg-000123` | `docs/tasks/capybara-active-packages/pkg-000123*` | **Absent Soft** |
| Ops report | `docs/analysis/ops-bastian-controlnaya-540-2026-11-29.md` | **Absent Soft** |
| Bridge file | methodology `dialog-bridges/*capybara*` · local `docs/analysis/*bridge*` | **Absent Soft** |
| Active tip | [`../tasks/capybara-active-package.current.yaml`](../tasks/capybara-active-package.current.yaml) → pkg-000122 JCUT-06 | **Present Soft** |
| Local limits working files | `config/debt-limits.json` · `config/advance-limits.json` | **Present Soft** (local; gitignored pattern) |
| Dirty deploy trap | Unstaged `.dockerignore` line `config` (excludes config from image); dirty `Dockerfile` vs HEAD | **Confirm Soft dirty** — **do not** `railway up` from this worktree without check |

---

## 4. Session-claimed (paste) — need stitch answers

Not re-verified Live in this restore wave. Treat as **Unknown Soft≠Live** until operator answers Q-bank.

| Topic | Paste claim |
|-------|-------------|
| On-chain tx | `0x2873073e8dac9178ad4d7c5e4c663a10f5b9b7e61ce71b120b2619c282a531c6` |
| Incident | MCP action 4 paid on-chain then failed journal (`EACCES` `/app/logs`); money moved; journal rolled back |
| Manual PG rows | `activity_validated` id `act:bastian:d20ac1fe-80be-4ac7-a00a-63394df3b2e7` · `payout` id `pay:bastian:0x2873073e…` amount `540` · `period=2026-11-29` + ops_note «работа от 29.11» |
| Live redeploy + smoke | After `f6b9819`: smoke **without** second payout (`skipPayout`) → `committed=1` · submission `cf8eef65-8039-44c3-a646-1be7cfa114e3` |
| Balances ~02.12 | parent ≈ 888 926 704.6 · bastian ≈ 16 036.5 · tristan ≈ 35 034.9 CAPY |
| Advance | Tristan `adv-001-261111` rem **6333** · Bastian advance **0** |
| Tristan debts rem ~**7619** | 001 rem 1439 (drone-repair); 002/003 closed; 004=1800; 005=2280; 006=2100 (omnipood) |
| PG history note | daily = type `payment`; works = `payout` / `activity_validated`; Bastian payout×3 sum 1440 incl. these 540 |
| Live `debt.summary` | Fails: no `debt-limits.json` **in image** — residual **out of Bastian plan** |

---

## 5. Question bank (узкие места) — answer in this dialog

Answer format: `Q-ID: yes|no|…` + optional id/path. Partial OK.

### Money / no double pay

| ID | Question | Expected short answer |
|----|----------|------------------------|
| **Q-PAY-1** | Confirm on-chain transfer Bastian **540** is still the canonical tx `0x2873073e8dac9178ad4d7c5e4c663a10f5b9b7e61ce71b120b2619c282a531c6`? | yes / no + correct tx |
| **Q-PAY-2** | Lock: **forbid** any second payout for this controlnaya? | yes / no |
| **Q-PAY-3** | Work date for accounting remains **2026-11-29** (не дата выплаты)? | yes / no + date |

### Postgres journal rows

| ID | Question | Expected short answer |
|----|----------|------------------------|
| **Q-PG-1** | Confirm Supabase row `activity_validated` id `act:bastian:d20ac1fe-80be-4ac7-a00a-63394df3b2e7` still Present? | yes / no / Unknown |
| **Q-PG-2** | Confirm `payout` id `pay:bastian:0x2873073e…` amount `540` linked to same tx? | yes / no / Unknown |
| **Q-PG-3** | Confirm marker `period=2026-11-29` (+ ops_note «работа от 29.11») still Present? | yes / no / wording |
| **Q-PG-4** | Any duplicate payout / activity rows for this 540 that should be marked superseded? | no / list ids |

### Fix + Live smoke

| ID | Question | Expected short answer |
|----|----------|------------------------|
| **Q-FIX-1** | Canonical fix for journalStore inject = commit **`f6b9819`**? | yes / other SHA |
| **Q-SMOKE-1** | Confirm Live smoke after redeploy: `skipPayout`, `committed=1`, submission `cf8eef65-8039-44c3-a646-1be7cfa114e3`? | yes / no + correct ids |
| **Q-SMOKE-2** | That smoke did **not** move a second 540 on-chain? | yes / no |

### Deploy / packaging trap

| ID | Question | Expected short answer |
|----|----------|------------------------|
| **Q-DEPLOY-1** | Is **Live** image currently from clean HEAD (catalog Present), not dirty worktree with `.dockerignore` `config` exclude? | yes / no / Unknown |
| **Q-DEPLOY-2** | May this chat run `railway up` only after dirty `.dockerignore`/`Dockerfile` restored to HEAD? | yes (required) / other rule |
| **Q-DEPLOY-3** | Keep local dirty `config` exclude as **do-not-deploy** warning until explicitly cleaned? | yes / no |

### Snapshot numbers (report context)

| ID | Question | Expected short answer |
|----|----------|------------------------|
| **Q-BAL-1** | Balances snapshot ~02.12 (parent/bastian/tristan above) still OK to cite in ops report? | reuse / resnap / Unknown |
| **Q-ADV-1** | Bastian advance **0** and Tristan `adv-001-261111` rem **6333** still OK? | reuse / resnap |
| **Q-DEBT-1** | Tristan debt remainder table (~7619 / ids 001–006) still OK for ops report? | reuse / resnap |
| **Q-HIST-1** | Keep claim «Bastian payout×3 sum 1440 incl. these 540»? | yes / no + correct |

### Residual debt-limits (out of Bastian money plan)

| ID | Question | Expected short answer |
|----|----------|------------------------|
| **Q-DEBT-LIMITS-1** | Live `debt.summary` still fails because `debt-limits.json` Absent **in image**? | yes / no / Unknown Soft≠Live |
| **Q-DEBT-LIMITS-2** | Keep this as **labeled residual** — not fixed inside Bastian 540 plan? | yes / no |
| **Q-DEBT-LIMITS-3** | Local working `config/debt-limits.json` Present Soft — may cite as local≠Live? | yes / no |

### Next artifacts (labels only until ordered)

| ID | Question | Expected short answer |
|----|----------|------------------------|
| **Q-OPS-1** | After stitch answers, write [`ops-bastian-controlnaya-540-2026-11-29.md`](./ops-bastian-controlnaya-540-2026-11-29.md) next? | yes / later / never |
| **Q-ACT05-1** | Create Soft Todo only: `STORY-SCR-CAPY-ACT-05-optional-activity-work-date` + nested T/Code Facts + link arch `04-…` — **no Execute**, **no tip switch**, target pkg **`pkg-000123`**? | yes / no / defer |
| **Q-ACT05-2** | Confirm story-wave method: **no** new REQ, **no** new epic tree, tip stays pkg-000122? | yes / no |
| **Q-ACT05-3** | Backfill / parsing of interim `period` markers = operator-owned later (OOS invent in ACT-05)? | yes / no |
| **Q-BRIDGE-1** | Need bridge file this session? | yes / no / later |
| **Q-BRIDGE-2** | If yes, path: methodology `docs/methodology/Zeya888-builder-queue/analysis/dialog-bridges/` **or** stay under `capybara/docs/analysis/`? | methodology / capybara-analysis / other |
| **Q-ROLE-1** | This chat stays VAL docs/questions until OP routes BLD? | VAL-only / allow BLD when ordered |

---

## 6. Open next (labels only — not executed in this wave)

| Label | Artifact | State |
|-------|----------|-------|
| **A** | Ops report `ops-bastian-controlnaya-540-2026-11-29.md` | Absent Soft — await **Q-OPS-1** + stitch |
| **B** | STORY ACT-05 Soft Todo + `pkg-000123` (tip untouched) | Absent Soft — await **Q-ACT05-*** |
| **C** | Bridge on disk | Absent Soft — await **Q-BRIDGE-*** |
| **D** | Deploy hygiene | Dirty `.dockerignore` `config` Confirm Soft — do not deploy until clean |

One-line mission residual: **540 paid + journal marked 29.11 (session); fix Soft in `f6b9819`; paper ops + ACT-05 Soft Todo + bridge still Absent.**

---

## 7. Hard bans

- No second on-chain payout for this controlnaya.  
- No tip rewrite / no activate pkg-000123 as active tip unless OP explicitly orders tip move.  
- No invent Live Pass / REQ Done from Soft alone.  
- Name ≠ create: listing ACT-05 / ops / bridge paths ≠ creating them until ordered.  
- No `railway up` from dirty worktree that excludes `config` / drops family-catalog copy.  
- Claims without path/commit/operator answer → **Unknown**.

---

## 8. Answers Soft — Q-bank (operator Soft≠Live)

**Stamped UTC:** `2026-12-03T12:22:40Z` Soft

```text
Q-PAY-1: yes — канонический tx 0x2873073e8dac9178ad4d7c5e4c663a10f5b9b7e61ce71b120b2619c282a531c6 (связан с payout-строкой PG Soft)
Q-PAY-2: yes — второй payout за эту контрольную запрещён
Q-PAY-3: yes — дата работы 2026-11-29 (не день выплаты)

Q-PG-1: yes — act:bastian:d20ac1fe-80be-4ac7-a00a-63394df3b2e7 Present Soft (SQL 2026-12-03)
Q-PG-2: yes — pay:bastian:0x2873073e… amount 540 · tx совпадает Soft
Q-PG-3: yes — period=2026-11-29 + ops_note «работа от 29.11» Soft Present Soft
Q-PG-4: no — дубликата payout 540 нет Soft; отдельно Present smoke metrics-only cf8eef65-…:activity_validated (period=smoke-journalstore-2026-12-02, без 540) Soft — не supersede 540 Soft

Q-FIX-1: yes — f6b9819 (ancestor of HEAD Soft · journalStore inject Soft)
Q-SMOKE-1: yes — session Soft: skipPayout · committed=1 · submission cf8eef65-8039-44c3-a646-1be7cfa114e3 Soft; PG smoke row Present Soft
Q-SMOKE-2: yes — smoke не двигал вторые 540 Soft

Q-DEPLOY-1: Unknown Soft≠Live этой UTC (Live tip не пробивали заново Soft); last ops Soft: после HEAD packaging Soft catalog снова Present Soft и smoke Pass Soft
Q-DEPLOY-2: yes (required) — railway up только после restore .dockerignore/Dockerfile к HEAD Soft
Q-DEPLOY-3: yes — dirty exclude `config` = do-not-deploy Soft до явной чистки Soft

Q-BAL-1: reuse — снимок ~02.12 Soft для ops Soft; при желании resnap Soft перед публикацией Soft
Q-ADV-1: reuse — Tristan adv-001-261111 rem 6333 Soft · Bastian advance 0 Soft (session Soft)
Q-DEBT-1: reuse — Tristan rem ~7619 Soft / ids 001–006 Soft (local NDJSON Soft)
Q-HIST-1: yes — Bastian payout×3 sum 1440 Soft включая эти 540 Soft (PG Soft session Soft)

Q-DEBT-LIMITS-1: yes (session Soft) Soft≠Live — Live debt.summary → EDEBT_LIMITS Soft; image Absent Soft limits Soft
Q-DEBT-LIMITS-2: yes — labeled residual Soft · не чинить внутри плана 540 Soft
Q-DEBT-LIMITS-3: yes — local config/debt-limits.json Present Soft · local≠Live Soft

Q-OPS-1: yes — следующий артефакт Soft ops-bastian-controlnaya-540-2026-11-29.md Soft
Q-ACT05-1: yes — Soft Todo only Soft + Nested T/Code Facts Soft + arch 04 Soft · pkg-000123 Soft · no Execute Soft · no tip Soft
Q-ACT05-2: yes — no new REQ Soft · no epic tree Soft · tip stays pkg-000122 Soft
Q-ACT05-3: yes — backfill period Soft = operator later Soft · OOS invent Soft в ACT-05 Soft
Q-BRIDGE-1: later Soft (контент уже в чате Soft; файл на диске не обязателен Soft сейчас Soft)
Q-BRIDGE-2: capybara-analysis Soft (если писать Soft — capybara/docs/analysis/ Soft)
Q-ROLE-1: VAL-only Soft until OP routes BLD Soft
```

### Follow-up answers Soft (мелочи Soft)

```text
Q-NOTE-1: ключ внутри JSON payload (колонка payload); в коде action 4 Soft Absent — только manual SQL repair Soft
Q-NOTE-2: act ops_note длинный (interim period + EACCES residual); pay ops_note «работа от 29.11 · on-chain Present before journal Soft repair»; канон ops: period=2026-11-29 + «работа от 29.11»
Q-CAT-1: system=ru · level=grade-6 · subject=matematika · activityType=control · subtype=controlnaya · templateId=null · value=90 · metricDef percent 0–100 higher_better
Q-CAT-2: «Контрольная 4» — только человеческий контекст Soft; номера «4» в payload Soft нет Soft
Q-AMT-1: human CAPY Soft — в ops «540 CAPY Soft»
Q-TS-1: work-date 2026-11-29 Soft vs payout/ts Soft ≈ 2026-12-01T16:45:00Z Soft
Q-SMOKE-3: одна строка disclaimer Soft
Q-SNAP-1: Tristan debts Soft = local NDJSON Soft
Q-SNAP-2: advance Soft = MCP session Soft (+ local NDJSON Soft); Live PG Soft advance Soft не SoT Soft в ops Soft
Q-SNAP-3: reuse as-is Soft
Q-OPS-LIVE-1: yes Soft
Q-DIRTY-1: yes Soft — dirty Soft не чистить в VAL Soft
Q-WHO-OPS: yes Soft — VAL Soft пишет Soft ops Soft
Q-WHO-ACT05: VAL Soft Soft Todo Soft draft Soft OK Soft; P1.3 Soft только Soft по Soft OP Soft
Q-PKG-1: reserve Soft pkg-000123 Soft в Meta Soft; yaml Soft Absent Soft до Soft OP/P1.3 Soft
Q-EPIC-1: yes Soft — REUSE Soft EPIC-SCR-CAPY-ACT Soft
Q-FIELD-1: TBD Soft в Nested Soft tech Soft
Q-STAMP-1: yes Soft — Answers Soft stamped Soft this Soft section Soft
```

### Delivery note Soft (after answers Soft)

| Artifact | State Soft |
|----------|------------|
| submission_id verify Soft | [`ops-bastian-540-submission-id-verify-2026-12-03.md`](./ops-bastian-540-submission-id-verify-2026-12-03.md) Soft **Pass Soft** Soft (same `submission_id` Soft · no repair Soft) Soft |
| Ops full Soft | [`ops-bastian-controlnaya-540-2026-11-29.md`](./ops-bastian-controlnaya-540-2026-11-29.md) Soft **Absent Soft** Soft |
| ACT-05 Soft Todo Soft | [`../tasks/backlog-stories/capybara-act/STORY-SCR-CAPY-ACT-05-optional-activity-work-date.md`](../tasks/backlog-stories/capybara-act/STORY-SCR-CAPY-ACT-05-optional-activity-work-date.md) Soft **Absent Soft** Soft · pkg yaml Soft Absent Soft · tip Soft untouched Soft |
| Bridge Soft | later Soft (Q-BRIDGE-1) Soft |
| Dirty deploy Soft | do-not-deploy Soft · VAL Soft does Soft not Soft clean Soft |

## 9. Operator reply template (copy-paste) — superseded by §8 Answers Soft

Historical empty template retained only as form Soft; use §8 Soft.
