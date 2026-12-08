# JNORM-13 Live view apply + optional DROP operator checklist (AC-PROC-01)

**Story:** `STORY-SCR-CAPY-JNORM-13-child-ledger-view-and-payload-drop-gate` · **pkg:** `pkg-000135-20261208-capy-jnorm-13-child-ledger-view-and-payload-drop-gate`  
**Skill:** javascript-pro · **Soft≠Live** · this checklist ≠ invent Live Pass / REQ-16 Done / DROP Done alone  
**Arch:** [`architecture/16-journal-normalized-columns-user-bind-remigration/05-dual-read-retire-end-condition.md`](../architecture/16-journal-normalized-columns-user-bind-remigration/05-dual-read-retire-end-condition.md)  
**Honesty (JNORM-05):** [`manuals/evidence/jnorm-soft-ne-live-evidence-honesty-residual.md`](evidence/jnorm-soft-ne-live-evidence-honesty-residual.md)

## Purpose

Operator gate for **AC-PROC-01**: apply `v_child_ledger_columns` on Live **only after OP go**; optional `DROP`/`deprecate` `payload` and dual-read retire per arch-05. Repo migration Present Soft≠Live ≠ Live-applied.

## Depends Soft (Done Soft Soft≠Live)

| Story | Soft claim |
|-------|------------|
| JNORM-08…12 | mapper / attrs / columns-primary / residual bind Soft Done Soft≠Live |
| JNORM-05 | Soft≠Live honesty path Present Soft≠Live |

## Soft product Present (repo — ≠ Live Pass)

| Area | Path |
|------|------|
| View migration (Soft repo) | `supabase/migrations/20261208152533_jnorm13_v_child_ledger_columns.sql` |
| Soft fidelity unit | `tests/unit/jnorm13-child-ledger-view-soft-fidelity.test.js` |
| Soft projection helper | `packages/core/src/journals/childLedgerColumnsViewSoft.js` |
| Gap draft SSOT | `docs/analysis/jnorm-children-column-only-ledger-view-gaps-2026-12-08.md` §2 |

## Honesty locks

| Lock | Rule |
|------|------|
| Soft≠Live | Migration in repo + Soft unit green ≠ invent Live Pass / REQ-16 Done |
| Live view | `CREATE VIEW` on Live only after this checklist + OP sign-off |
| DROP payload | **Absent** until explicit OP go · ≠ invent DROP Done |
| Dual-read retire | Per arch-05 end condition · ≠ invent alone |

## Checklist (OP — Live)

- [ ] Soft≠Live: JNORM-13 P3 Done · gate PASS Soft≠Live · Live Pass **still Absent** until below
- [ ] Run Soft sanity SQL on **target** DB after JNORM-08/09 remapped corpus (expect debt/advance null counts 0 for children gfl)
- [ ] Apply migration `20261208152533_jnorm13_v_child_ledger_columns.sql` on Live (Supabase) · record evidence path (name≠create until Pass wave)
- [ ] Verify sample child address query (gap analysis §2 example filter)
- [ ] **Optional:** DROP/deprecate `payload` only if arch-05 dual-read retire gates satisfied · separate OP decision
- [ ] Update JNORM-05 evidence / residual note · ≠ invent REQ-16 Done without full REQ wave

## Soft SQL verify (copy — gap analysis §2)

```sql
select journal, entry_type,
       count(*) filter (where amount_raw is null) as amount_null,
       count(*) filter (where recorded_at is null) as recorded_null
from public.v_child_ledger_columns
where journal in ('debt', 'advance')
group by 1, 2;
```

**Expectation after JNORM-08 Soft mapper close:** `amount_null` / `recorded_null` = 0 for mapped children corpus Soft≠Live (verify on Soft store via unit; Live via OP SQL).