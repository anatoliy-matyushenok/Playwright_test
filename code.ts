export {};

let userName: string = 'Иван';
let age: number = 25;

console.log(`Привет, ${userName}!`);
console.log(`Возраст: ${age}`);

// 1. Описываем объект пользователя через interface
interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  isActive: boolean;
  role?: 'admin' | 'user' | 'guest'; // необязательное поле
}

// 2. Создаём массив объектов User
const users: User[] = [
  { id: 1, name: 'Анна', email: 'anna@example.com', age: 28, isActive: true, role: 'admin' },
  { id: 2, name: 'Иван', email: 'ivan@example.com', age: 34, isActive: false, role: 'user' },
  { id: 3, name: 'Мария', email: 'maria@example.com', age: 22, isActive: true },
  { id: 4, name: 'Пётр', email: 'petr@example.com', age: 41, isActive: true, role: 'user' },
];

// 3. Функции с типизированными параметрами и возвращаемым значением
function getActiveUsers(list: User[]): User[] {
  return list.filter((user) => user.isActive);
}

function getUserNames(list: User[]): string[] {
  return list.map((user) => user.name);
}

function findUserById(list: User[], id: number): User | undefined {
  return list.find((user) => user.id === id);
}

function getAverageAge(list: User[]): number {
  if (list.length === 0) return 0;
  const total = list.reduce((sum, user) => sum + user.age, 0);
  return total / list.length;
}

// 4. Получаем данные из массива
console.log('Все имена:', getUserNames(users));
// ["Анна", "Иван", "Мария", "Пётр"]

console.log(
  'Активные пользователи:',
  getActiveUsers(users).map((u) => u.name),
);
// ["Анна", "Мария", "Пётр"]

const found = findUserById(users, 3);
console.log('Пользователь с id=3:', found?.name ?? 'не найден');
// "Мария"

console.log('Средний возраст:', getAverageAge(users));
// 31.25
