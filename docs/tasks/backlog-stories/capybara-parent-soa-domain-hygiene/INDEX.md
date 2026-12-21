# Package INDEX — capybara-parent-soa-domain-hygiene

**Epic:** [EPIC-SCR-CAPY-HYGN.md](EPIC-SCR-CAPY-HYGN.md)  
**Parent REQ:** [`../../requirements/21-parent-soa-domain-hygiene.md`](../../requirements/21-parent-soa-domain-hygiene.md)  
**Architecture:** [`../../architecture/21-parent-soa-domain-hygiene/00-overview.md`](../../architecture/21-parent-soa-domain-hygiene/00-overview.md)  
**Interview:** [`../../analysis/zeya888.target-tech-arch-interview-21-parent-soa-domain-hygiene-2026-12-14.md`](../../analysis/zeya888.target-tech-arch-interview-21-parent-soa-domain-hygiene-2026-12-14.md)  
**Materialized:** `2026-12-14T12:25:18Z`  
**Deepened:** `2026-12-14T12:36:57Z` — Technical subtasks Present on SOA-15…21 · Soft≠Live · wire Absent  
**Gap Soft recount:** [`../../../analysis/gap-req-21-soa-domain-hygiene-vs-target-2026-12-18.md`](../../../analysis/gap-req-21-soa-domain-hygiene-vs-target-2026-12-18.md) Soft≠Live · Soft H1–H7 closed · ≠ Accept/Live · `2026-12-18T11:43:46Z`  
**Locks:** arch-21 DP-1…DP-11 · Soft≠Live · ≠ invent Live Pass / REQ-21 Accept · packaging N/A · U-fmt/U-mod/U-emb/U-ndjson-readers at impl

| Key | Title | Status | Depends |
|-----|-------|--------|---------|
| SOA-15 | Layer invert: formatAmountHuman in soa (H7) · +debtAmount Soft | 🟢 Product Done Soft≠Live | soft SOA-14 Product Done Soft≠Live |
| SOA-16 | F-ARCH-02 retire: activity → advance orch (H4) | 🟢 Product Done Soft≠Live | P8 `098b907` `51e7b23` `3167d84` · ≠ lifecycle DONE |
| SOA-17 | Env-shim retire: command-first (H1) | 🟢 Product Done Soft≠Live | P8 `4c9676a` `c44c53b` `9dcdcbd` · **6** grep · ≠ lifecycle DONE |
| SOA-18 | Single SoT; demote NDJSON (H3) | 🟢 Product Done Soft≠Live | P8 `a685d1f` `ab2e54a` `9d228cd` · **11** grep · ≠ lifecycle DONE |
| SOA-19 | Dual-plane confirm + reality (H2) | 🟢 Product Done Soft≠Live | P8 `0594f34` `5c81edb` `f51cec4` · ≠ lifecycle DONE |
| SOA-20 | Gated entry Soft guard (H6) | 🟢 Product Done Soft≠Live | P8 `0b61c26` `cba922f` `0197a7f` · **10** grep · ≠ lifecycle DONE |
| SOA-21 | God-class split debt/advance (H5) | 🟢 Product Done Soft≠Live | P8 `8a44d32` `86f655e` `3b31d63` · **8** grep · ≠ lifecycle DONE |
| SOA-22 | FromEnv maps CAPYBARA_DEBT_* sanction/fine/operation keys | 🟢 Product Done Soft≠Live (unit) · P7 PASS OPEN **0** · [STORY](STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys.md) · [pipeline](../epics/EPIC-SCR-CAPY-HYGN/stories/STORY-SCR-CAPY-SOA-22-fromenv-debt-sanction-fine-operation-keys/) · **pkg-000218** · ≠ lifecycle DONE | SOA-17 Product Done Soft≠Live |

**Порядок:** `15 → 16 → 17 → 18 → 19 → 20 → 21` · follow-on `22` Soft≠Live (gap matrix current-code)

**Gap current-code materialize Soft≠Live `2026-12-21T12:53:00Z`:** SOA-22 Draft · source [`../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md`](../../../analysis/gap-local-mock-mcp-matrix-current-code-2026-12-21.md) · REQ journal not written · tip no flip · §Now stays REQ-08.

**P8 SOA-22 `2026-12-21T13:12:00Z`:** Product Done Soft≠Live (unit) · P7 reaudit PASS · OPEN gaps **0** · wire Present (unit) · §Now REQ-08 · MHARD-12/13 **BLOCKED**.

**Journal**
- F-REPAY E10/E11/E31/E38 pass Soft≠Live · `EDEBT_CORRUPT` residual none
- F-METER current-code matrix honest Soft≠Live · 34 pass · 6 fail · 1 documented_fail · 2 skip
- F-PROBE standalone `debt.summary` FAIL `unknown` при E10/E11 pass · корень Unknown
- F-SSOT Live Pass / REQ Accept / §Now / MHARD-12/13 flip — out of this cycle

**Residual:** REQ-21 Draft · Live Pass Absent · MHARD-16 matrix after DEBT-10

**Operator lock:** §Now stays REQ-08 until OP shifts · Soft≠Live · ≠ invent Phase 4 Done from alone · name≠create pipeline tree until P1.3
