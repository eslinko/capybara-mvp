# Story acceptance gate — STORY-SCR-CAPY-MINT-05-matrix-terminal-brief

- **Story:** Matrix debug terminal: постановка (brief)
- **Package:** `pkg-000016-20261012-capy-mint-05-brief.yaml`
- **Result:** PASS
- **Date:** 2026-10-12T11:04:32Z

## AC checklist (verbatim from backlog / pipeline story)

| AC | Status | Evidence |
|----|--------|----------|
| Документирован сценарий «нулевой MATIC / RPC fail → оператор видит причину в терминале (и краткий status)» | PASS | TECH §6 |
| Зафиксирован UX: терминал под кнопками; mono green-on-black; scroll; не перекрывает форму | PASS | TECH §2–§3 |
| Каталог обязательных log-событий согласован | PASS | TECH §5 |
| Запрет логировать сырой private key | PASS | TECH §4 |
| Ссылки: VALIDATION §5, TECH, MINT-06 | PASS | brief Refs + TECH header + MINT-06 Depends |
| Эта story не меняет runtime-файлы | PASS | HTML/JS not edited |

## Commands (live verification 2026-10-12T11:04:32Z)

```bash
python3 docs/methodology/Zeya888-builder-queue/cli/builder_resolve_queue.py --project capybara --verify --check-dates
```

Docs-only. `npm test` not required.

SSOT дат: [`guides/builder-artifact-dates.md`](../../../../../../docs/methodology/Zeya888-builder-queue/guides/builder-artifact-dates.md)
