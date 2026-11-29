// 1. Переменные
const name = "Курал";
let age = 14;

age++;

console.log("Меня зовут " + name + ", через год мне будет " + age + " лет.");

// 2. Типы данных
let text = "Привет";
let number = 25;
let isStudent = true;
let empty;
let nothing = null;

console.log(typeof text);
console.log(typeof number);
console.log(typeof isStudent);
console.log(typeof empty);
console.log(typeof nothing);

// 3. Математические выражения
console.log((15 + 5) * 2 - 3);
console.log(20 % 6);
console.log(3 ** 4);
console.log(100 / 8);

// 4. Магазин
let price = 250;
let count = 3;
let discount = 100;

let total = price * count - discount;

console.log("Итого к оплате: " + total + " руб.");

// 5. Объяснение
// "5" + 5 даёт "55", потому что оператор +
// соединяет строку и число в одну строку.
// "5" - 2 даёт 3, потому что оператор -
// преобразует строку в число.

// 6. Меняем значения местами
let a = 3;
let b = 8;

a = a + b;
b = a - b;
a = a - b;

console.log("a =", a);
console.log("b =", b);