"use strict";
// Задание 6: Паттерны Adapter, Strategy, Observer на TypeScript
// Существующий класс (адаптируемый — Adaptee)
class FahrenheitThermometer {
    constructor(tempF) {
        this.tempF = tempF;
    }
    getTemperatureFahrenheit() {
        return this.tempF;
    }
    setTemperatureFahrenheit(value) {
        this.tempF = value;
    }
}
// Адаптер: оборачивает FahrenheitThermometer, реализует ICelsiusThermometer
class ThermometerAdapter {
    constructor(adaptee) {
        this.adaptee = adaptee;
    }
    getTemperatureCelsius() {
        return (this.adaptee.getTemperatureFahrenheit() - 32) * (5 / 9);
    }
    setTemperatureCelsius(value) {
        this.adaptee.setTemperatureFahrenheit(value * (9 / 5) + 32);
    }
}
// Пример использования Adapter
console.log("=== ADAPTER ===");
const oldThermometer = new FahrenheitThermometer(98.6);
const adapter = new ThermometerAdapter(oldThermometer);
console.log(`Температура: ${adapter.getTemperatureCelsius().toFixed(1)}°C`); // 37.0°C
adapter.setTemperatureCelsius(0);
console.log(`После сброса: ${oldThermometer.getTemperatureFahrenheit()}°F`); // 32°F
// Конкретная стратегия 1: пузырьковая сортировка
class BubbleSort {
    sort(data) {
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
class NativeSort {
    sort(data) {
        return [...data].sort((a, b) => a - b);
    }
}
// Контекст — использует стратегию
class Sorter {
    constructor(strategy) {
        this.strategy = strategy;
    }
    setStrategy(strategy) {
        this.strategy = strategy;
    }
    sort(data) {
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
// Конкретный субъект — интернет-магазин
class Shop {
    constructor(productName, price) {
        this.observers = [];
        this.productName = productName;
        this.price = price;
    }
    subscribe(observer) {
        this.observers.push(observer);
    }
    unsubscribe(observer) {
        this.observers = this.observers.filter((o) => o !== observer);
    }
    notify(event, data) {
        for (const observer of this.observers) {
            observer.update(event, data);
        }
    }
    setPrice(newPrice) {
        const old = this.price;
        this.price = newPrice;
        this.notify("PRICE_CHANGE", `${this.productName}: ${old}₽ → ${newPrice}₽`);
    }
    restock() {
        this.notify("IN_STOCK", `${this.productName} снова в наличии!`);
    }
}
// Конкретный наблюдатель — покупатель
class Customer {
    constructor(name) {
        this.name = name;
    }
    update(event, data) {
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
