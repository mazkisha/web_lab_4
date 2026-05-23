// Задание 4: Перегруженная функция distance

// Тип для точки
type Point = {
  x: number;
  y: number;
};

// Объявления перегрузок (сигнатуры без тела)
function distance(x1: number, y1: number, x2: number, y2: number): number;
function distance(p1: Point, p2: Point): number;

// Реализация функции, обрабатывающая оба варианта вызова
function distance(
  arg1: number | Point,
  arg2: number | Point,
  arg3?: number,
  arg4?: number
): number {
  // Если первый аргумент — число, значит вызов: distance(x1, y1, x2, y2)
  if (typeof arg1 === "number" && typeof arg2 === "number" &&
      typeof arg3 === "number" && typeof arg4 === "number") {
    const dx = arg3 - arg1;
    const dy = arg4 - arg2;
    return Math.sqrt(dx * dx + dy * dy);
  }

  // Иначе вызов: distance(p1, p2)
  if (typeof arg1 === "object" && typeof arg2 === "object") {
    const dx = arg2.x - arg1.x;
    const dy = arg2.y - arg1.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  // Эта ветка недостижима, но нужна для полноты
  throw new Error("Неверные аргументы функции distance");
}

// Примеры вызовов
const d1 = distance(0, 0, 3, 4);
console.log(`distance(0, 0, 3, 4) = ${d1}`); // 5

const pointA: Point = { x: 1, y: 2 };
const pointB: Point = { x: 4, y: 6 };
const d2 = distance(pointA, pointB);
console.log(`distance({x:1,y:2}, {x:4,y:6}) = ${d2}`); // 5
