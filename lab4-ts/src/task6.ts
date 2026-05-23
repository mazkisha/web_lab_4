// Задание 6: Паттерны Adapter, Strategy, Observer на TypeScript

// =============================================================
// ПАТТЕРН 1: ADAPTER (Адаптер)
// Задача: у нас есть старый класс для работы с температурой в Фаренгейтах,
// но новый код ожидает интерфейс с Цельсием.
// =============================================================

// Целевой интерфейс (что ожидает новый код)
interface ICelsiusThermometer {
  getTemperatureCelsius(): number;
  setTemperatureCelsius(value: number): void;
}

// Существующий класс (адаптируемый — Adaptee)
class FahrenheitThermometer {
  private tempF: number;

  constructor(tempF: number) {
    this.tempF = tempF;
  }

  getTemperatureFahrenheit(): number {
    return this.tempF;
  }

  setTemperatureFahrenheit(value: number): void {
    this.tempF = value;
  }
}

// Адаптер: оборачивает FahrenheitThermometer, реализует ICelsiusThermometer
class ThermometerAdapter implements ICelsiusThermometer {
  private adaptee: FahrenheitThermometer;

  constructor(adaptee: FahrenheitThermometer) {
    this.adaptee = adaptee;
  }

  getTemperatureCelsius(): number {
    return (this.adaptee.getTemperatureFahrenheit() - 32) * (5 / 9);
  }

  setTemperatureCelsius(value: number): void {
    this.adaptee.setTemperatureFahrenheit(value * (9 / 5) + 32);
  }
}

// Пример использования Adapter
console.log("=== ADAPTER ===");
const oldThermometer = new FahrenheitThermometer(98.6);
const adapter: ICelsiusThermometer = new ThermometerAdapter(oldThermometer);

console.log(`Температура: ${adapter.getTemperatureCelsius().toFixed(1)}°C`); // 37.0°C
adapter.setTemperatureCelsius(0);
console.log(`После сброса: ${oldThermometer.getTemperatureFahrenheit()}°F`); // 32°F


// =============================================================
// ПАТТЕРН 2: STRATEGY (Стратегия)
// Задача: сортировка массива разными алгоритмами,
// алгоритм выбирается во время выполнения.
// =============================================================

// Интерфейс стратегии
interface ISortStrategy {
  sort(data: number[]): number[];
}

// Конкретная стратегия 1: пузырьковая сортировка
class BubbleSort implements ISortStrategy {
  sort(data: number[]): number[] {
    const arr = [...data];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          const temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
        }
      }
    }
    return arr;
  }
}

// Конкретная стратегия 2: встроенная сортировка JS
class NativeSort implements ISortStrategy {
  sort(data: number[]): number[] {
    return [...data].sort((a, b) => a - b);
  }
}

// Контекст — использует стратегию
class Sorter {
  private strategy: ISortStrategy;

  constructor(strategy: ISortStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: ISortStrategy): void {
    this.strategy = strategy;
  }

  sort(data: number[]): number[] {
    return this.strategy.sort(data);
  }
}

// Пример использования Strategy
console.log("\n=== STRATEGY ===");
const data = [5, 3, 8, 1, 9, 2];

const sorter = new Sorter(new BubbleSort());
console.log("BubbleSort:", sorter.sort(data)); // [1, 2, 3, 5, 8, 9]

sorter.setStrategy(new NativeSort());
console.log("NativeSort:", sorter.sort(data)); // [1, 2, 3, 5, 8, 9]


// =============================================================
// ПАТТЕРН 3: OBSERVER (Наблюдатель)
// Задача: система уведомлений — пользователи подписываются на
// события магазина (появление товара, изменение цены).
// =============================================================

// Интерфейс наблюдателя
interface IObserver {
  update(event: string, data: string): void;
}

// Интерфейс субъекта (издателя)
interface ISubject {
  subscribe(observer: IObserver): void;
  unsubscribe(observer: IObserver): void;
  notify(event: string, data: string): void;
}

// Конкретный субъект — интернет-магазин
class Shop implements ISubject {
  private observers: IObserver[] = [];
  private productName: string;
  private price: number;

  constructor(productName: string, price: number) {
    this.productName = productName;
    this.price = price;
  }

  subscribe(observer: IObserver): void {
    this.observers.push(observer);
  }

  unsubscribe(observer: IObserver): void {
    this.observers = this.observers.filter((o) => o !== observer);
  }

  notify(event: string, data: string): void {
    for (const observer of this.observers) {
      observer.update(event, data);
    }
  }

  setPrice(newPrice: number): void {
    const old = this.price;
    this.price = newPrice;
    this.notify("PRICE_CHANGE", `${this.productName}: ${old}₽ → ${newPrice}₽`);
  }

  restock(): void {
    this.notify("IN_STOCK", `${this.productName} снова в наличии!`);
  }
}

// Конкретный наблюдатель — покупатель
class Customer implements IObserver {
  private name: string;

  constructor(name: string) {
    this.name = name;
  }

  update(event: string, data: string): void {
    console.log(`[${this.name}] Событие "${event}": ${data}`);
  }
}

// Пример использования Observer
console.log("\n=== OBSERVER ===");
const shop = new Shop("Ноутбук Pro", 80000);

const customer1 = new Customer("Алексей");
const customer2 = new Customer("Мария");
const customer3 = new Customer("Иван");

shop.subscribe(customer1);
shop.subscribe(customer2);
shop.subscribe(customer3);

shop.setPrice(75000); // Все трое получат уведомление

shop.unsubscribe(customer3); // Иван отписался

shop.restock(); // Только Алексей и Мария получат уведомление
