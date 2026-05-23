"use strict";
// Задание 3: Класс User с псевдонимами типов (type alias)
// Класс реализует тот же контракт, но через type alias
class User {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    hello() {
        console.log(`Hi! My name is ${this.name}. And I am ${this.age} years old.`);
    }
}
// Переменная явно типизирована через type alias
const user1 = new User("Charlie", 22);
const user2 = new User("Diana", 20);
user1.hello(); // Hi! My name is Charlie. And I am 22 years old.
user2.hello(); // Hi! My name is Diana. And I am 20 years old.
