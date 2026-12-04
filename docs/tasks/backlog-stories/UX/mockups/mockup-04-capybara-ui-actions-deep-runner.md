**Project:** Capybara Family Wallet  
**Artboard:** `mockup-04-capybara-ui-actions-runner`  
**Image:** `mockup-04-capybara-ui-actions-runner.png`  
**Spec:** `mockup-04-capybara-ui-actions-runner.md`

**Version:** v1  
**Date:** 2026-07-03  
**Story:** `STORY-SCR-CAPYUI-02`

**Depends on**

- `mockup-00-capybara-ui-design-system-spec.md`
- `mockup-01-capybara-ui-logo-lockup.md`
- `mockup-02-capybara-ui-app-shell.md`

---

# 1. Purpose

Actions Runner — основной рабочий экран системы.

Все операции, изменяющие баланс семьи, выполняются здесь.

Dashboard является точкой входа, Journal — историей операций.

Actions Runner — место выполнения операций.

---

# 2. Scope

Экран поддерживает пять действий.

```
Exchange to Fiat

Payment

Daily Payment

Pay Entrega

Abstract Payment
```

Все действия используют единый шаблон интерфейса.

---

# 3. Viewport

Desktop

```
1440 × 1200
```

Используется общий App Shell.

Активный раздел навигации:

```
Actions
```

---

# 4. Page Header

Title

```
Actions
```

Subtitle

```
Run family $CAPY operations
```

Helper text

```
All submitted comments are permanently stored
in the Journal.
```

---

# 5. Overall Layout

Под Header располагается вертикальный accordion.

```
▼ Exchange to Fiat

▼ Payment

▼ Daily Payment

▼ Pay Entrega

▼ Abstract Payment
```

Все карточки:

- collapsed by default;
- раскрываются независимо;
- не закрывают остальные автоматически.

---

# 6. Expandable Card Layout

Каждая карточка использует одинаковую структуру.

```
Title

Description

──────────────────────────────

LEFT COLUMN

Form

RIGHT COLUMN

Help Card

Transaction Preview

──────────────────────────────

Primary Button
```

Ширина колонок:

```
65%

35%
```

---

# 7. Help Card

Help Card располагается справа.

Назначение:

кратко объяснить действие.

Карточка содержит:

- icon
- short description
- execution notes

Не содержит технической информации.

---

# 8. Transaction Preview

Transaction Preview находится под Help Card.

Preview обновляется мгновенно после изменения любого поля.

Preview показывает именно те транзакции, которые будут отправлены.

Пример

```
Tristan

−20.0 $CAPY

──────────────────

Bastian

−20.0 $CAPY
```

Для операций начисления:

```
Tristan

+15.0 $CAPY
```

---

# 9. Action 1

Exchange to Fiat

Description

```
Withdraw $CAPY and record
a family exchange.
```

Fields

## Child

Card selector.

Можно выбрать одного ребёнка.

Используются avatar cards.

Avatar paths не зашиваются в UI.

Источник:

```
.env
```

Пример

```
CAPY_CHILD_TRISTAN_AVATAR

CAPY_CHILD_BASTIAN_AVATAR
```

Architecture Note

Позже значения будут перенесены в базу данных для multi-family решения.

---

## Amount

Optional.

Placeholder

```
Leave empty to withdraw everything
```

Если поле пустое —

backend снимает весь баланс.

---

## Comment

Optional.

Textarea.

Placeholder

```
Reason for exchange
```

---

## Preview

Показывает:

```
Selected child

Amount

Remaining balance
```

---

Primary Button

```
Exchange to Fiat
```

---

# 10. Action 2

Payment

Description

```
Spend $CAPY
for a shared purchase.
```

Fields

## Amount

Required.

```
$CAPY
```

---

## Children

Card selector.

Можно выбрать одного или нескольких детей.

---

## Split Slider

Используется только если выбрано более одного ребёнка.

Default

```
50%

50%
```

UI

Один slider.

При движении автоматически пересчитываются проценты второго ребёнка.

Примеры

```
60 / 40

70 / 30

80 / 20
```

---

## Comment

Required.

Placeholder

```
Gift for mom
```

---

Preview

```
Tristan

−20 $CAPY

────────────

Bastian

−20 $CAPY
```

---

Primary Button

```
Submit Payment
```

---

# 11. Action 3

Daily Payment

Description

```
Pay daily $CAPY
for reading and dictations.
```

Fields

## Child

Card selector.

---

## From

Optional.

Если пусто —

backend определяет дату последней Daily Payment.

---

## To

Optional.

Если пусто —

используется текущая дата.

---

## Comment

Optional.

---

Calculation Note

Daily amount хранится в

```
.env
```

Backend рассчитывает итоговую сумму.

Frontend не считает выплаты.

---

Preview

```
Days

Daily rate

Total

Generated transactions
```

---

Primary Button

```
Pay Daily
```

---

# 12. Action 4

Pay Entrega

Description

```
Pay $CAPY
for CIDEAD.
```

Fields

## Child

Card selector.

---

## Assignment

Text field.

Example

```
Lengua

Entrega 4
```

---

## Amount

Required.

---

## Comment

Optional.

---

Preview

```
Child

Assignment

Amount
```

---

Primary Button

```
Pay Entrega
```

---

# 13. Action 5

Abstract Payment

Description

```
Manual payment
with required comment.
```

Fields

## Child

Card selector.

---

## Direction

Segmented control.

```
Credit

Debit
```

---

## Amount

Required.

---

## Comment

Required.

Textarea.

---

Preview

```
Direction

Amount

Comment
```

---

Primary Button

```
Submit Manual Payment
```

---

# 14. Success State

После успешной операции форма не закрывается.

Поля очищаются.

Показывается Success Card.

```
✓ Operation completed
```

Buttons

```
Open Transaction

Repeat

Open Journal
```

---

# 15. Validation

Показывать inline validation.

Examples

```
Amount is required.

Assignment is required.

Comment is required.

Select at least one child.
```

Ошибки отображаются непосредственно возле поля.

---

# 16. Loading State

После Submit.

Primary Button

```
Loading...
```

Все поля становятся readonly.

Preview остаётся видимым.

---

# 17. Error State

Если backend вернул ошибку.

Показывается Error Card.

```
Operation failed.
```

Buttons

```
Retry

Cancel
```

Поля сохраняют введённые значения.

---

# 18. Components

Используются компоненты дизайн-системы.

```
CapyAccordion

CapyActionCard

CapyAvatarSelector

CapySlider

CapyInput

CapyTextarea

CapyDatePicker

CapyTransactionPreview

CapyHelpCard

CapySuccessCard

CapyErrorCard

CapyButton

CapySegmentedControl

CapySpinner
```

---

# 19. Tokens

Используются только существующие токены.

Новые токены не вводятся.

Использовать:

- colors.md
- spacing.md
- typography.md
- components.md
- motion.md

---

# 20. Accessibility

Все формы полностью доступны с клавиатуры.

Требования

- focus ring;
- labels для всех полей;
- minimum target size 40×40;
- ошибки читаются screen reader;
- slider доступен клавиатурой;
- preview обновляется без потери фокуса.

ARIA examples

```
aria-label="Exchange to Fiat"

aria-label="Payment Split"

aria-label="Open Transaction"

aria-label="Repeat Operation"
```

---

# 21. Selector Namespace

```
capy-actions-page

capy-action-card

capy-action-header

capy-action-form

capy-help-card

capy-preview

capy-avatar-selector

capy-split-slider

capy-submit-button

capy-success-card

capy-error-card
```

---

# 22. Files

Image

```
mockup-04-capybara-ui-actions-runner.png
```

Specification

```
mockup-04-capybara-ui-actions-runner.md
```

---

# 23. Definition of Done

- существует PNG и Markdown с одинаковым именем;
- показаны все пять действий;
- все карточки используют одинаковый layout;
- все карточки по умолчанию collapsed;
- Help Card расположен справа;
- Transaction Preview расположен под Help Card;
- используется avatar selector;
- пути к аватарам не захардкожены и описаны как конфигурация;
- Payment использует slider распределения;
- Daily Payment не вычисляется на фронтенде;
- после успеха показывается Success Card;
- есть Loading, Validation и Error состояния;
- используются только компоненты дизайн-системы;
- новые токены не вводятся.

---

# 24. Architecture Notes

## Avatar Configuration

Child avatar locations are configuration values.

Current implementation:

```
.env
```

Example

```
CAPY_CHILD_TRISTAN_AVATAR=/assets/avatars/tristan.png

CAPY_CHILD_BASTIAN_AVATAR=/assets/avatars/bastian.png
```

Future evolution:

```
Database

↓

Family

↓

Children[]

↓

Avatar URL
```

UI не должен зависеть от конкретной структуры семьи.

---

## Backend Responsibility

Frontend отвечает только за ввод параметров и отображение Preview.

Все расчёты выполняет backend:

- Daily period;
- Daily amount;
- Split transactions;
- Balance validation;
- Blockchain submission.

Frontend никогда не должен дублировать бизнес-логику backend.

---

# 25. Changelog

## v1 · 2026-07-03

- Создана спецификация Actions Runner.
- Зафиксирован единый шаблон для всех пяти операций.
- Утверждён accordion-layout.
- Добавлены Help Card и Transaction Preview.
- Зафиксирована конфигурация аватаров через `.env`.
- Добавлен slider распределения для Payment.
- Разделена ответственность frontend/backend.
```