# Лабораторная работа 4 — SCSS/SASS

## Структура проекта

```
lab4-scss/
├── task2/
│   ├── index.html       — страница с числами 1-100
│   ├── styles.scss      — SCSS-стили с циклом @for
│   └── styles.css       — скомпилированный CSS (генерируется автоматически)
├── task3/
│   ├── index.html       — страница с макетом
│   ├── styles.scss      — SCSS со вложенными правилами и миксинами
│   └── styles.css       — скомпилированный CSS
├── task4/
│   ├── task2.sass       — задание 2 на синтаксисе SASS (без {} и ;)
│   └── task3.sass       — задание 3 на синтаксисе SASS
├── task5/
│   ├── task2.less       — задание 2 на Less
│   └── task3.less       — задание 3 на Less
└── README.md
```

---

## Задание 1 — Установка SASS и компиляция в реальном времени

### Установка (Node.js должен быть установлен)

```bash
npm install -g sass
```

### Запуск компиляции в реальном времени (--watch)

Для задания 2:
```bash
sass --watch task2/styles.scss:task2/styles.css
```

Для задания 3:
```bash
sass --watch task3/styles.scss:task3/styles.css
```

Для SASS-файлов (задание 4):
```bash
sass --watch task4/task2.sass:task4/task2.css
sass --watch task4/task3.sass:task4/task3.css
```

Флаг `--watch` означает, что при каждом изменении `.scss`/`.sass` файла
автоматически выполняется перекомпиляция в `.css`.

---

## Задание 2 — Числа 1-100 с цветами

Каждое число покрашено в цвет `rgb(n, 256-n, 0)` с помощью цикла `@for` в SCSS:

```scss
@for $n from 1 through 100 {
  li:nth-child(#{$n}) {
    background-color: rgb($n, 256 - $n, 0);
  }
}
```

Открыть: `task2/index.html`

---

## Задание 3 — Макет страницы (вложенные правила + миксины)

Используются:
- **Вложенные правила** — `.navbar nav a { ... }` вложено через SCSS-синтаксис
- **Миксины** — `@mixin section-block`, `@mixin flex-row`, `@mixin centered-text`
- **Переменные** — `$color-bg`, `$color-link`, `$max-width` и др.

Открыть: `task3/index.html`

---

## Задание 4 — Синтаксис SASS

SASS отличается от SCSS:
- Нет фигурных скобок `{}`
- Нет точек с запятой `;`
- Используются отступы для вложенности
- Миксины объявляются через `=name` и вызываются через `+name`

```sass
// Объявление миксина в SASS
=section-block($padding: 20px)
  background-color: $color-block
  padding: $padding

// Применение миксина
.navbar
  +section-block(15px)
```

---

## Задание 5 — Синтаксис Less

Less отличается от SCSS:
- Переменные объявляются через `@` вместо `$`
- Миксины — это просто классы с `()`, которые вызываются как функции
- Вместо `@for` используются рекурсивные миксины с условием `when`
- Для разделения аргументов миксина используется `;` вместо `,`

```less
// Переменная
@color-link: #5a5acd;

// Миксин
.flex-row(@justify: center; @align: center) {
  display: flex;
  justify-content: @justify;
  align-items: @align;
}

// Применение
.navbar {
  .flex-row(center; center);
}
```

### Установка Less

```bash
npm install -g less
```

### Компиляция Less

```bash
lessc task5/task2.less task5/task2.css
lessc task5/task3.less task5/task3.css
```

Для автоматической перекомпиляции Less при изменениях:
```bash
npm install -g less-watch-compiler
less-watch-compiler task5/ task5/ task2.less
```
