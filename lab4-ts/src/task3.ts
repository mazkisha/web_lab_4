// Задание 3: Класс User с псевдонимами типов (type alias)

// Псевдоним типа вместо интерфейса
type UserType = {
  name: string;
  age: number;
  hello(): void;
};

// Класс реализует тот же контракт, но через type alias
class User {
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

// Переменная явно типизирована через type alias
const user1: UserType = new User("Charlie", 22);
const user2: UserType = new User("Diana", 20);

user1.hello(); // Hi! My name is Charlie. And I am 22 years old.
user2.hello(); // Hi! My name is Diana. And I am 20 years old.
