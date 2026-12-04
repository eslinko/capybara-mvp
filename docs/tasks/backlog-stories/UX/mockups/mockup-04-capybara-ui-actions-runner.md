**Project:** Capybara Family Wallet  
**Artboard:** `mockup-04-capybara-ui-actions-runner`  
**Image:** `mockup-04-capybara-ui-actions-runner.png`  
**Spec:** `mockup-04-capybara-ui-actions-runner.md`

**Version:** v1  
**Date:** 2026-07-04  
**Story:** `STORY-SCR-CAPYUI-02`

**Depends on**

- `mockup-00-capybara-ui-design-system-spec.md`
- `mockup-01-capybara-ui-logo-lockup.md`
- `mockup-02-capybara-ui-app-shell.md`
- `mockup-03-capybara-ui-log-viewer.md`

---

# 1. Задача / экран

`mockup-04-capybara-ui-actions-runner` — экран запуска семейных `$CAPY`-операций.

Экран нужен оператору-родителю, чтобы выполнить одно из пяти действий:

1. `Exchange to Fiat`
2. `Payment`
3. `Daily Payment`
4. `Pay Entrega`
5. `Abstract Payment`

Все действия расположены на одной странице в виде expandable cards.

По умолчанию все карточки collapsed.

---

# 2. Product Decision

## 2.1 Layout

Используется один экран `Actions`.

Все формы находятся на одной странице.

Каждая форма является expandable card.

## 2.2 Default State

При открытии страницы:

- все actions collapsed;
- видны названия действий;
- видны короткие описания;
- видны chevron icons;
- активный раздел header: `Actions`.

## 2.3 Help

У каждой раскрытой формы есть компактная help-карточка справа.

## 2.4 Success Behaviour

После успешного выполнения действия пользователь остаётся на форме.

Показать:

- success message;
- TX link;
- button `Repeat`.

---

# 3. Viewport + Grid

Viewport:

```text
Desktop 1440×1400 px
````

Layout:

* общий App Shell из `mockup-02`;
* active nav item: `Actions`;
* content max-width: `1280 px`;
* grid: 12 columns;
* background: `--capy-color-bg`;
* cards: `--capy-color-surface`.

---

# 4. Header

Header наследуется из `mockup-02`.

Показать:

* Capybara logo;
* navigation;
* connection status;
* language switcher;
* profile icon.

Navigation:

```text
Dashboard
Journal
Actions
```

Active:

```text
Actions
```

Не показывать:

* Local;
* Mock;
* Production;
* Mode.

---

# 5. Page Header

Title:

```text
Actions
```

Subtitle:

```text
Run family $CAPY operations
```

Info note:

```text
All comments are saved to Journal.
```

---

# 6. Action Cards Overview

Список collapsed cards:

```text
Exchange to Fiat
Withdraw $CAPY and record a family exchange

Payment
Spend $CAPY for a shared purchase

Daily Payment
Pay daily $CAPY for reading and dictations

Pay Entrega
Pay $CAPY for CIDEAD

Abstract Payment
Manual operation with a required comment
```

Each collapsed card contains:

* icon;
* title;
* description;
* chevron;
* optional mini meta;
* focus state.

---

# 7. Common Expanded Form Layout

When card is expanded:

```text
Left side: form fields

Right side: Help card

Bottom: Transaction Preview

Footer: Submit button
```

Common states for every form:

* collapsed;
* expanded;
* filling;
* validation error;
* calculating;
* submitting;
* success;
* backend error;
* disabled.

---

# 8. Exchange to Fiat

## 8.1 Purpose

Withdraw `$CAPY` from selected child and record a family exchange to fiat.

## 8.2 Fields

### Child

Radio buttons:

```text
Tristan
Bastian
```

### Amount

Optional number input.

Label:

```text
Amount
```

Placeholder:

```text
Leave empty to exchange full balance
```

Unit:

```text
$CAPY
```

### Comment

Optional textarea.

Placeholder:

```text
Optional note
```

---

## 8.3 Transaction Preview

If amount is entered:

```text
Bastian
-120.0 $CAPY
Comment: Withdraw to fiat
```

If amount is empty:

```text
Bastian
Full balance will be exchanged
Comment: Withdraw to fiat
```

---

## 8.4 Help Card

Title:

```text
How it works
```

Text:

```text
Use this when the family exchanges a child's $CAPY balance to fiat.
If Amount is empty, the full available balance will be used.
```

---

## 8.5 Submit Button

```text
Exchange to Fiat
```

---

# 9. Payment

## 9.1 Purpose

Spend children’s `$CAPY` for a shared family purchase paid by parent in real life.

## 9.2 Fields

### Total Amount

Label:

```text
Total amount
```

Unit:

```text
$CAPY
```

### Children

Fixed family list:

```text
Tristan
Bastian
```

Both selected by default.

### Split Percent

Each child has own percent input:

```text
Tristan 50%
Bastian 50%
```

Rule:

```text
Tristan % + Bastian % = 100%
```

If not 100%, show validation error and disable submit.

### Comment

Required.

Placeholder:

```text
What was purchased?
```

---

## 9.3 Validation Error

If split sum is not 100:

```text
Split must equal 100%.
```

If comment empty:

```text
Comment is required.
```

---

## 9.4 Transaction Preview

Example:

```text
Tristan
-20.0 $CAPY
Gift for mom · 50%

Bastian
-20.0 $CAPY
Gift for mom · 50%
```

Rows are separate future journal transactions.

---

## 9.5 Help Card

```text
Use Payment when children share the cost of something.
The split defines how much each child pays.
```

---

## 9.6 Submit Button

```text
Submit Payment
```

---

# 10. Daily Payment

## 10.1 Purpose

Pay daily `$CAPY` for reading and dictations.

Daily rate is configured in `.env`.

## 10.2 Fields

### Child

Radio buttons:

```text
Tristan
Bastian
```

### From

Optional date input.

If empty, backend finds last daily payment in logs.

### To

Optional date input.

If empty, backend calculates until today.

### Skipped Days

Number input.

Default:

```text
0
```

Meaning:

days to subtract from calculated period when child skipped reading/dictation.

### Comment

Optional textarea.

Default suggestion:

```text
Reading and dictations
```

---

## 10.3 Live Calculation Preview

Backend-calculated preview after child/date/skipped changes.

Example:

```text
Calculated period: 14 days
Skipped: 2 days
Payable days: 12 days
Daily rate: 15.0 $CAPY
Total: 180.0 $CAPY
```

If backend calculating:

```text
Calculating...
```

If dates invalid:

```text
Invalid period.
```

---

## 10.4 Help Card

```text
Use Daily Payment to reward reading and dictations.
If From is empty, the backend starts after the last daily payment.
If To is empty, the backend calculates until today.
Skipped days are subtracted from the payable period.
```

---

## 10.5 Submit Button

```text
Pay Daily
```

---

# 11. Pay Entrega

## 11.1 Purpose

Pay `$CAPY` for CIDEAD assignments / tests.

## 11.2 Fields

### Child

Radio buttons:

```text
Tristan
Bastian
```

### Entrega ID

Label:

```text
Entrega ID
```

Placeholder:

```text
CIDEAD · Entrega 4
```

### Amount

Label:

```text
Amount
```

Unit:

```text
$CAPY
```

### Comment

Optional textarea.

Placeholder:

```text
Optional note
```

---

## 11.3 Transaction Preview

Example:

```text
Tristan
+25.0 $CAPY
CIDEAD · Entrega 4
```

---

## 11.4 Help Card

```text
Use this action to pay $CAPY for CIDEAD tests or assignments.
The Entrega ID is saved to Journal as part of the comment.
```

---

## 11.5 Submit Button

```text
Pay Entrega
```

---

# 12. Abstract Payment

## 12.1 Purpose

Manual operation with required comment.

## 12.2 Fields

### Direction

Segmented control:

```text
Reward (+)
Charge (-)
```

### Child

Radio buttons:

```text
Tristan
Bastian
```

### Amount

Label:

```text
Amount
```

Unit:

```text
$CAPY
```

### Comment

Required textarea.

Placeholder:

```text
Explain this operation
```

---

## 12.3 Validation

If comment empty:

```text
Comment is required.
```

If amount empty or zero:

```text
Amount must be greater than 0.
```

---

## 12.4 Transaction Preview

Reward example:

```text
Bastian
+15.0 $CAPY
For helping with chores
```

Charge example:

```text
Bastian
-15.0 $CAPY
For breaking a mug
```

---

## 12.5 Help Card

```text
Use Abstract Payment for any manual family operation.
Comment is required because it will be saved to Journal.
```

---

## 12.6 Submit Button

```text
Submit Manual Payment
```

---

# 13. Common Success State

After successful submit:

```text
Operation completed
```

Show:

* success badge;
* transaction summary;
* TX icon/link;
* `Repeat` button;
* `Open Journal` secondary button.

Example:

```text
Operation completed
Tristan +25.0 $CAPY
Open blockchain transaction ↗
```

---

# 14. Common Error State

Backend error:

```text
Operation failed
Please check connection and try again.
```

Show button:

```text
Retry
```

Validation errors remain inline near fields.

---

# 15. Transaction Preview Rules

Every expanded form shows `Transaction Preview` before submit.

Preview must include:

* child;
* direction;
* amount;
* comment;
* split if applicable;
* calculated period if applicable.

Preview is not a confirmation modal.

Final confirmation is handled by:

```text
mockup-05-capybara-ui-confirm-modal
```

---

# 16. Components Used

```text
CapyAppShell
CapyHeader
CapyLogo
CapyNav
CapyLanguageSwitcher
CapyConnectionStatus
CapyPageHeader
CapyAccordion
CapyActionCard
CapyForm
CapyInput
CapyNumberInput
CapyDateInput
CapyRadioGroup
CapySegmentedControl
CapyTextarea
CapyHelpCard
CapyTransactionPreview
CapyButton
CapySuccessState
CapyErrorState
CapySkeleton
```

---

# 17. Tokens

No new tokens.

Use only:

* `colors.md`;
* `typography.md`;
* `spacing.md`;
* `components.md`;
* `motion.md`;
* `icons.md`.

---

# 18. Interaction / Motion

Accordion:

* expand/collapse: soft 180ms transition;
* chevron rotates 90 degrees;
* only clicked card changes state.

Forms:

* validation appears inline;
* calculation preview updates after debounce;
* submit button shows loading;
* success state appears inside expanded card.

No flashy animation.

---

# 19. Accessibility

Requirements:

* all accordion headers keyboard accessible;
* Enter / Space expands card;
* focus ring visible;
* radio groups have labels;
* form errors linked via `aria-describedby`;
* submit buttons minimum 40×40 px;
* calculation preview announced as status region;
* success/error states announced.

ARIA examples:

```text
aria-label="Expand Exchange to Fiat form"
aria-label="Select Tristan"
aria-label="Submit Daily Payment"
aria-live="polite"
```

---

# 20. Selector Namespace

```text
capy-actions-page
capy-actions-header
capy-action-accordion
capy-action-card
capy-action-exchange
capy-action-payment
capy-action-daily
capy-action-entrega
capy-action-abstract
capy-form-field
capy-form-error
capy-help-card
capy-transaction-preview
capy-action-submit
capy-action-success
capy-action-error
```

---

# 21. File Names

PNG:

```text
mockup-04-capybara-ui-actions-runner.png
```

Markdown:

```text
mockup-04-capybara-ui-actions-runner.md
```

---

# 22. Definition of Done

Готово, если:

* есть PNG и Markdown с одинаковым базовым именем;
* экран на английском;
* active nav item = `Actions`;
* все 5 действий показаны как expandable cards;
* default state collapsed;
* каждая раскрытая форма имеет help-card;
* каждая раскрытая форма имеет transaction preview;
* Exchange to Fiat поддерживает optional amount;
* Payment поддерживает split percent и validation 100%;
* Daily Payment поддерживает From / To / Skipped Days / live calculation;
* Pay Entrega использует `Pay $CAPY for CIDEAD`;
* Abstract Payment использует Reward / Charge;
* success state остаётся внутри формы;
* все комментарии логируются в Journal;
* используется Capybara design system.

---

# 23. Changelog

## v1 · 2026-07-04

* Создана спецификация Actions Runner.
* Зафиксирована архитектура: все формы на одной странице как expandable cards.
* Добавлены 5 действий и их бизнес-логика.
* Добавлен Transaction Preview для каждой формы.
* Добавлены Help Cards.
* Добавлены validation, success и backend error states.
* Добавлена логика Daily Payment со Skipped Days.