# Лабораторная работа 4 — TypeScript

## Структура проекта

```
lab4-ts/
├── src/
│   ├── task2.ts   — класс User с интерфейсом
│   ├── task3.ts   — класс User с псевдонимом типа (type alias)
│   ├── task4.ts   — перегруженная функция distance
│   ├── task5.ts   — бинарное дерево поиска
│   └── task6.ts   — паттерны Adapter, Strategy, Observer
├── dist/          — скомпилированные JS файлы (генерируются автоматически)
├── tsconfig.json
└── README.md
```

---

## Задание 1 — Установка TypeScript и компиляция в реальном времени

### Установка

```bash
npm install -g typescript
```

Проверить установку:
```bash
tsc --version
```

### Компиляция одного файла в реальном времени (--watch)

```bash
tsc --watch src/task2.ts --outDir dist
```

### Компиляция всего проекта через tsconfig.json в реальном времени

```bash
tsc --watch
```

Флаг `--watch` означает, что при каждом изменении `.ts` файла
автоматически выполняется перекомпиляция в `.js` файл в папку `dist/`.

### Запуск скомпилированного файла

```bash
node dist/task2.js
node dist/task5.js
# и т.д.
```

---

## Задание 2 — Класс User с интерфейсом

Создан интерфейс `IUser` с полями `name`, `age` и методом `hello()`.
Класс `User implements IUser` — реализует контракт интерфейса.
Переменные явно типизированы как `IUser`.

```ts
interface IUser {
  name: string;
  age: number;
  hello(): void;
}

class User implements IUser { ... }
const user: IUser = new User("Alice", 21);
```

---

## Задание 3 — Класс User с псевдонимом типа

Вместо `interface` используется `type`:

```ts
type UserType = {
  name: string;
  age: number;
  hello(): void;
};
```

Разница между `interface` и `type`:
- `interface` можно расширить через `extends` или дополнить повторным объявлением
- `type` более универсален: можно использовать union/intersection типы

---

## Задание 4 — Перегруженная функция distance

Объявлены две сигнатуры перегрузки:

```ts
function distance(x1: number, y1: number, x2: number, y2: number): number;
function distance(p1: Point, p2: Point): number;
```

Реализация определяет тип аргументов через `typeof` и обрабатывает оба случая.
Тип `any` не используется нигде.

---

## Задание 5 — Бинарное дерево поиска

Реализован обобщённый класс `BinarySearchTree<T>` с методами:

| Метод          | Описание                                  |
|----------------|-------------------------------------------|
| `insert(v)`    | Вставка элемента                          |
| `search(v)`    | Поиск (возвращает `boolean`)              |
| `delete(v)`    | Удаление (с корректной обработкой 2 детей)|
| `update(o, n)` | Замена старого значения новым             |
| `height()`     | Высота дерева                             |
| `inOrder()`    | Обход дерева (возвращает отсортированный массив) |

Используются `strict: true` и `noImplicitAny: true` в tsconfig.json.
Операторы `as` и `!` (non-null assertion) не используются.

---

## Задание 6 — Паттерны проектирования

### Adapter
- **Задача**: старый класс `FahrenheitThermometer` не подходит новому коду
- **Решение**: `ThermometerAdapter` реализует `ICelsiusThermometer`, делегируя вызовы адаптируемому классу
- Позволяет использовать несовместимые интерфейсы вместе

### Strategy
- **Задача**: сортировка разными алгоритмами без изменения клиентского кода
- **Решение**: интерфейс `ISortStrategy`, классы `BubbleSort` и `NativeSort`, контекст `Sorter`
- Алгоритм меняется в runtime через `setStrategy()`

### Observer
- **Задача**: уведомления покупателей об изменении цены / появлении товара
- **Решение**: `Shop` (субъект) хранит список `IObserver[]`, вызывает `update()` при событии
- Покупатели `Customer` подписываются/отписываются в runtime
