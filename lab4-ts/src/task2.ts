// Задание 2: Класс User с интерфейсом

// Интерфейс для типизации экземпляров класса User
interface IUser {
  name: string;
  age: number;
  hello(): void;
}

// Класс User реализует интерфейс IUser
class User implements IUser {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  hello(): void {
    console.log(`Hi! My name is ${this.name}. And I am ${this.age} years old.`);
  }
}

// Пример использования
const user1: IUser = new User("Alice", 21);
const user2: IUser = new User("Bob", 19);

user1.hello(); // Hi! My name is Alice. And I am 21 years old.
user2.hello(); // Hi! My name is Bob. And I am 19 years old.
