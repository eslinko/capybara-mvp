**Project:** Capybara Family Wallet  
**Artboard:** `mockup-05-capybara-ui-confirm-modal`  
**Image:** `mockup-05-capybara-ui-confirm-modal.png`  
**Spec:** `mockup-05-capybara-ui-confirm-modal.md`

**Version:** v1  
**Date:** 2026-07-03  
**Story:** STORY-SCR-CAPYUI-02

**Depends on**

- mockup-00-capybara-ui-design-system-spec.md
- mockup-04-capybara-ui-actions-runner.md

---

# 1. Purpose

Confirmation Dialog — последнее действие пользователя перед отправкой финансовой операции.

Диалог существует для того, чтобы пользователь ещё раз проверил результат работы формы, а не вводил данные повторно.

Компонент используется всеми денежными действиями системы.

---

# 2. Design System Component

Confirmation Dialog является отдельным reusable-компонентом дизайн-системы.

Название:

```
CapyConfirmationDialog
```

Компонент не принадлежит конкретному экрану.

Используется всеми потенциально опасными действиями.

---

# 3. Supported Operations

Компонент используется для:

```
Exchange to Fiat

Payment

Daily Payment

Pay Entrega

Abstract Payment
```

В будущем:

- Delete Family
- Reset Wallet
- Import Backup
- Wallet Recovery
- любые необратимые действия

---

# 4. Viewport

Desktop

```
Centered Modal
```

Размер

```
640 px
```

Максимальная высота

```
80vh
```

При необходимости контент внутри прокручивается.

---

# 5. Modal Layout

```
Dynamic Title

Description

────────────────────────

Transaction Preview

────────────────────────

Warning Box

────────────────────────

Cancel

Confirm
```

Все элементы располагаются вертикально.

---

# 6. Dynamic Title

Заголовок зависит от действия.

Examples

```
Confirm Exchange to Fiat

Confirm Payment

Confirm Daily Payment

Confirm Pay Entrega

Confirm Manual Payment
```

---

# 7. Description

Общий текст

```
Please review the information
before submitting the transaction.
```

---

# 8. Transaction Preview

Preview отображает итог работы формы.

Preview является read-only.

Редактирование невозможно.

## Payment

```
Tristan

−20.0 $CAPY

──────────────────

Bastian

−20.0 $CAPY

──────────────────

Total

40.0 $CAPY
```

---

## Exchange to Fiat

```
Child

Amount

Remaining Balance
```

---

## Daily Payment

```
Child

Days

Daily Rate

Total
```

---

## Pay Entrega

```
Child

Assignment

Amount
```

---

## Manual Payment

```
Direction

Amount

Comment
```

---

# 9. Warning Box

Небольшая информационная карточка.

Текст

```
Blockchain transactions
cannot be modified
after submission.
```

Использовать warning style.

Не использовать alarming red.

---

# 10. Buttons

Secondary

```
Cancel
```

Primary

```
Confirm
```

Primary всегда справа.

---

# 11. Loading State

После Confirm

Контент модального окна заменяется.

```
Submitting...

spinner
```

Кнопки исчезают.

Закрытие модалки запрещено.

---

# 12. Success State

После успешной отправки.

Контент модального окна полностью заменяется.

```
✓ Payment completed

Blockchain transaction
submitted successfully.
```

Buttons

```
Open Transaction

Open Journal

Close
```

---

# 13. Error State

Если backend возвращает ошибку.

Модалка остаётся открытой.

Форма под модалкой сохраняется.

Верхняя часть модалки показывает Error Banner.

```
Operation failed.

Reason

Insufficient balance.
```

Buttons

```
Retry

Back to Form
```

Back to Form закрывает модалку.

Retry повторяет отправку.

---

# 14. Close Protection

Если пользователь нажимает:

- Escape
- X
- клик вне модалки

до подтверждения операции,

показывается дополнительный Confirm.

```
Discard changes?
```

Buttons

```
Cancel

Discard
```

Если изменений нет,

модалка закрывается сразу.

---

# 15. Animation

Opening

- fade overlay
- scale 96→100%

Duration

```
180 ms
```

Closing

```
150 ms
```

Loading

spinner

Success

soft fade

Error

banner slide-down

---

# 16. Components

Используются только компоненты дизайн-системы.

```
CapyConfirmationDialog

CapyDialogHeader

CapyDialogBody

CapyDialogFooter

CapyTransactionPreview

CapyWarningCard

CapySuccessCard

CapyErrorBanner

CapyButton

CapySpinner
```

---

# 17. Tokens

Используются только существующие токены.

Запрещается вводить новые.

Использовать:

- colors.md
- spacing.md
- typography.md
- motion.md
- components.md

---

# 18. Accessibility

Требования

- modal trap focus;
- Escape закрывает только если нет изменений;
- Enter активирует Confirm;
- Warning читается screen reader;
- Success автоматически получает focus;
- Error Banner объявляется через aria-live.

ARIA examples

```
aria-modal="true"

role="dialog"

aria-labelledby="dialog-title"

aria-describedby="dialog-description"
```

---

# 19. Selector Namespace

```
capy-confirm-dialog

capy-confirm-title

capy-confirm-description

capy-preview

capy-warning

capy-confirm-button

capy-cancel-button

capy-loading

capy-success

capy-error-banner
```

---

# 20. Files

Image

```
mockup-05-capybara-ui-confirm-modal.png
```

Specification

```
mockup-05-capybara-ui-confirm-modal.md
```

---

# 21. Definition of Done

- существует PNG и Markdown;
- используется CapyConfirmationDialog;
- заголовок динамический;
- Transaction Preview read-only;
- присутствует Warning Box;
- кнопки Cancel / Confirm;
- реализованы Loading, Success и Error состояния;
- предусмотрена защита от случайного закрытия;
- используются только токены дизайн-системы;
- компонент описан как reusable.

---

# 22. Architecture Notes

Confirmation Dialog является частью дизайн-системы, а не отдельного экрана.

Любая операция, которая необратимо изменяет состояние системы, должна использовать именно этот компонент.

Это гарантирует единое поведение всех критичных действий в приложении.

---

# 23. Changelog

## v1 · 2026-07-03

- Создан reusable-компонент CapyConfirmationDialog.
- Унифицирован UX подтверждения всех финансовых операций.
- Добавлены Loading, Success и Error сценарии.
- Добавлена защита от случайного закрытия.
- Компонент включён в дизайн-систему Capybara.