## Task workspace — `task-scr-capybara-t09-story-acceptance-verification`

- Story: [`../STORY-SCR-CAPY-02-daily-payments-reconcile.md`](../STORY-SCR-CAPY-02-daily-payments-reconcile.md)
- Prerequisite: t01–t08 done

---
**Приоритет:** P0  
**Сложность:** S  
**Статус:** done (P3 2026-07-01T07:27:55Z)  
**Wave:** `pkg-000004-20260701-capy-02-daily`  
**Skill declared:** javascript-pro  
**Decision Ref:** Story AC #1–#13 (verbatim gate checklist)  
**Gate template:** [`docs/methodology/Zeya888-builder-queue/templates/story-acceptance-gate-template.md`](../../../../../../../../docs/methodology/Zeya888-builder-queue/templates/story-acceptance-gate-template.md)  
---

## Task: acceptance-verification — STORY-SCR-CAPY-02 gate

### Цель
Пройти story acceptance gate: все 13 AC verbatim checklist; зафиксировать PASS/FAIL и timestamp.

### Почему это важно
Единственный формальный критерий закрытия story в builder queue.

### AC/DoD (gate checklist — Story AC verbatim)
- [ ] `CAPYBARA_ACTION=2` + `wallet` (+ опц. `from`/`to`) → расчёт ожидаемого, сверка с on-chain, вычисление `owed_total`.
- [ ] `to` не задан → период до **сегодня** включительно; `from` не задан и лог не пуст → день после последней даты лога.
- [ ] `from` не задан и лог пуст → детерминированное поведение (зафиксировать + тест).
- [ ] Ставка из `capybara.env` (`CAPY_DAILY_<CHILD>`); отсутствие → понятная ошибка.
- [ ] `owed_total = Σ max(0, expected_day − actual_day)`; уже оплаченные дни не доплачиваются.
- [ ] Перед переводом — построчная разбивка и **точная сумма** в логах (русский + эмодзи).
- [ ] Подтверждение **только TTY**: вопрос «да/нет» с точной суммой; «нет» → ничего не отправляется; без TTY → ошибка + ненулевой exit.
- [ ] При «да» и `owed_total>0` → **один** `transfer('parent', childAddress, owedRaw)`, подпись **родителя**; txHash в логе; receipt дождан с retry.
- [ ] `owed_total === 0` → без вопроса и без транзакции; сообщение «всё выплачено».
- [ ] `PARENT_PRIVATE_KEY` отсутствует → понятная ошибка (ключ required).
- [ ] Отправка уважает `CAPY_MODE` (CAPY-03): в `mock` перевод не уходит, лог помечен `[MOCK]`.
- [ ] NDJSON per wallet: строки по дням (`date,expected,actual,match,owed`) + запись о выплате (`paid_total,txHash`); append, без перезаписи; папка создаётся.
- [ ] Покрыто offline-тестами (mock `queryTransfers`/`transfer`, mock дат/блоков, mock TTY-подтверждения «да» и «нет», mock-режим): без реальной сети и без `capybara.env`.

### Traceability
| AC | Tasks |
|----|-------|
| #1 | t02, t04 |
| #2, #3 | t03 |
| #4 | t01 |
| #5 | t04 |
| #6, #9 | t05 |
| #7 | t06 |
| #8, #11, #12 | t07 |
| #10 | t01 |
| #13 | t08 |
| All | t09 |

### Проверка
```bash
cd /Users/eslinko/Development/DOGEstonia
npm test -- scripts/tests/unit/capybara/daily-payments
npm test -- scripts/tests/unit/capybara/
```
