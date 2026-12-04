**Project:** Capybara Family Wallet
**Artboard:** `mockup-01-capybara-ui-logo-lockup`
**File pair:**

* `mockup-01-capybara-ui-logo-lockup.png`
* `mockup-01-capybara-ui-logo-lockup.md`

**Version:** v1
**Date:** 2026-07-02
**Story:** STORY-SCR-CAPYUI-00
**Depends on:** `mockup-00-capybara-ui-design-system-spec.md`

---

# 1. Задача / экран

Артборд фиксирует логотип-маскот Capybara UI и правила его использования в интерфейсе.

Логотип должен работать как:

* основной брендовый знак приложения;
* favicon;
* знак в header;
* иллюстративная основа для будущего маскота.

---

# 2. Ссылка на стори

Покрывает:

`STORY-SCR-CAPYUI-00`

Связано с:

* дизайн-системой;
* app-shell;
* header;
* favicon;
* mascot usage.

---

# 3. Концепция логотипа

Базовый образ:

> спокойная взрослая сидящая капибара как семейный хранитель финансового порядка.

Характер:

* спокойная;
* дружелюбная;
* взрослая;
* надёжная;
* не детская;
* не банковская;
* не крипто-агрессивная.

Дополнительный символ:

* маленькая монета `$CAPY`;
* монета не доминирует;
* монета работает как мягкий намёк на семейный токен.

---

# 4. Viewport + Grid

Артборд:

* Desktop board: `1440×1600 px`
* Background: светлый тёплый фон из дизайн-системы
* Grid: 12 columns
* Max content width: 1280 px
* Section spacing: `--capy-space-8`

---

# 5. Состав артборда

Артборд должен показать следующие блоки:

## 5.1 Hero Logo

Большая основная версия:

* знак капибары;
* wordmark `Capybara`;
* маленькая монета `$CAPY`.

Подпись:

`Основной логотип`

---

## 5.2 Logo Variants

Показать варианты:

1. Full color
2. Mono dark
3. Mono light
4. Symbol only
5. Symbol + wordmark
6. Compact horizontal lockup
7. Vertical lockup

---

## 5.3 Favicon Test

Показать читаемость знака в размерах:

* `16×16`
* `32×32`
* `48×48`

Подпись:

`Favicon / small size test`

В favicon используется только голова капибары или максимально упрощённый знак.

---

## 5.4 Header Usage

Показать пример использования в app header:

* слева знак + `Capybara`;
* рядом статусный бейдж `local · mock`;
* справа навигация `Журнал / Действия`.

Подпись:

`Header usage`

---

## 5.5 Safe Area

Показать логотип с защитным полем.

Safe area:

* минимум равен высоте уха капибары;
* никакие элементы не входят в эту область.

Подпись:

`Safe area`

---

## 5.6 Minimum Size

Показать минимальные допустимые размеры:

* Symbol only: `24 px`
* Header logo: `32 px`
* Full lockup: `120 px`

---

## 5.7 Incorrect Usage

Показать 3 запрещённых примера:

* растягивание по ширине;
* использование кислотного цвета;
* размещение на шумном фоне.

Подпись:

`Не использовать так`

---

# 6. Компоненты на экране

Используются компоненты из дизайн-системы:

* `CapyLogo`
* `CapyMascot`
* `CapyBadge`
* `CapyHeader`
* `CapyCard`
* `CapySection`
* `CapyIcon`

---

# 7. Состояния

Для логотипа применимы не интерактивные состояния, а визуальные варианты:

| State / Variant  | Описание                             |
| ---------------- | ------------------------------------ |
| `full-color`     | основной брендовый вариант           |
| `mono-dark`      | одноцветный тёмный                   |
| `mono-light`     | одноцветный светлый                  |
| `symbol-only`    | только знак                          |
| `wordmark-only`  | только текст                         |
| `compact`        | компактный header вариант            |
| `favicon`        | малый размер                         |
| `disabled-brand` | запрещённое искажённое использование |

---

# 8. Токены

Новые токены не вводятся.

Используются существующие токены:

* `--capy-color-brand`
* `--capy-color-brand-light`
* `--capy-color-brand-dark`
* `--capy-color-bg`
* `--capy-color-surface`
* `--capy-color-text`
* `--capy-color-text-secondary`
* `--capy-color-border`
* `--capy-font-heading-l`
* `--capy-font-body-m`
* `--capy-radius-lg`
* `--capy-space-4`
* `--capy-space-6`
* `--capy-space-8`

---

# 9. Типографика

Wordmark:

* Text: `Capybara`
* Font: Montserrat
* Weight: SemiBold / Bold
* Case: Title Case
* Letter spacing: normal

Не использовать:

* CAPS LOCK;
* декоративные шрифты;
* слишком тонкое начертание.

---

# 10. Тексты на артборде

Использовать реальные подписи:

* `Основной логотип`
* `Полноцветная версия`
* `Моно тёмная`
* `Моно светлая`
* `Только знак`
* `Знак + название`
* `Favicon 16 / 32 / 48 px`
* `Использование в Header`
* `Safe area`
* `Минимальный размер`
* `Не использовать так`

---

# 11. Взаимодействия / motion

Логотип сам по себе не анимируется в базовом состоянии.

Допустимая будущая микродинамика:

* лёгкое моргание маскота в Empty State;
* мягкое появление при загрузке приложения;
* без прыжков, вращений и игровой анимации.

---

# 12. Accessibility

Проверки:

* логотип читается на светлом фоне;
* моно-версия читается на тёмном фоне;
* favicon узнаваем на `16×16`;
* wordmark имеет достаточный контраст;
* если логотип является ссылкой на главную, он получает aria-label:

`aria-label="Capybara home"`

---

# 13. Selector namespace

Рекомендуемые имена:

* `capy-logo`
* `capy-logo-symbol`
* `capy-logo-wordmark`
* `capy-logo-lockup`
* `capy-logo-favicon`
* `capy-mascot`
* `capy-header-logo`

Vue components:

* `CapyLogo`
* `CapyLogoSymbol`
* `CapyMascot`

---

# 14. Файлы

Основной артборд:

`mockup-01-capybara-ui-logo-lockup.png`

Спецификация:

`mockup-01-capybara-ui-logo-lockup.md`

---

# 15. Definition of Done

Готово, если:

* есть `.png` и `.md` с одинаковым базовым именем;
* показаны все обязательные варианты логотипа;
* есть favicon test;
* есть header usage;
* есть safe area;
* есть minimum size;
* есть incorrect usage;
* все цвета ссылаются на дизайн-систему;
* указан Story ID;
* указан changelog.

---

# 16. Changelog

## v1 · 2026-07-02

* Создана спецификация логотипа-маскота Capybara.
* Зафиксированы варианты lockup.
* Описаны safe area, favicon, header usage и ограничения.
