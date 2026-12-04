# Story acceptance gate — STORY-SCR-CAPY-MINT-06-matrix-terminal-impl

- **Story:** Matrix debug terminal: реализация
- **Package:** `pkg-000017-20261012-capy-mint-06-impl.yaml`
- **Result:** PASS
- **Date:** 2026-10-12T11:16:13Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| Терминал виден под `.button-group`; mono green-on-black; scroll при переполнении | PASS | HTML `#mintDebugTerminal`; computed `#0a0a0a` / `#00ff41` / max-height 220px / overflow auto |
| Каждый Mint submit пишет ≥ стартовую строку в терминал; ошибки catch/validation тоже | PASS | browser validation + RPC catch lines |
| При симуляции/реальном `insufficient funds` (или RPC fail) оператор видит `err` в терминале и видимый `#status` error | PASS | node mock insufficient funds; browser RPC 404; `display:block` |
| `.status.info\|error\|success` имеют `display: block` | PASS | CSS + computed `.status.error` |
| Private key не появляется в тексте терминала | PASS | redacted in node mock and browser RPC smoke |
| `deploy.js` / `delpoy-family-token.js` без diff | PASS | files not edited |
| README-mint упоминает debug terminal | PASS | `capybara/scripts/README-mint.md` § Debug terminal |

## Commands (live verification 2026-10-12T11:16:13Z)

```bash
cd capybara && npm test
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```

`npm test`: 147 passing.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
