"use strict";
// Задание 2: Класс User с интерфейсом
// Класс User реализует интерфейс IUser
class User {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    hello() {
        console.log(`Hi! My name is ${this.name}. And I am ${this.age} years old.`);
    }
}
// Пример использования
const user1 = new User("Alice", 21);
const user2 = new User("Bob", 19);
user1.hello(); // Hi! My name is Alice. And I am 21 years old.
user2.hello(); // Hi! My name is Bob. And I am 19 years old.
