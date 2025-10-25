---
title: "ES6+ Features trong JavaScript - Cú pháp hiện đại"
slug: "javascript-es6-features"
date: "2025-01-01"
tags: ["JavaScript", "ES6", "Modern JavaScript", "Arrow Functions"]
excerpt: "Tìm hiểu về các tính năng mới trong ES6+ và cách sử dụng chúng hiệu quả"
author: "Trần Hữu Nhật"
---

# ES6+ Features trong JavaScript - Cú pháp hiện đại

ES6 (ECMAScript 2015) đã mang đến nhiều tính năng mới làm thay đổi cách chúng ta viết JavaScript. Trong bài viết này, chúng ta sẽ tìm hiểu về các tính năng quan trọng nhất của ES6+ và cách sử dụng chúng hiệu quả.

## Arrow Functions

Arrow functions cung cấp cú pháp ngắn gọn hơn cho việc viết functions:

### Cú pháp cơ bản:

```javascript
// Function truyền thống
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;

// Với một tham số
const square = (x) => x * x;

// Không có tham số
const greet = () => "Hello World";

// Với nhiều dòng
const processData = (data) => {
  const result = data.map((item) => item * 2);
  return result.filter((item) => item > 10);
};
```

### Sự khác biệt về `this`:

```javascript
class Timer {
  constructor() {
    this.seconds = 0;
  }

  start() {
    // Function truyền thống - this thay đổi
    setInterval(function () {
      this.seconds++; // this là undefined
      console.log(this.seconds);
    }, 1000);

    // Arrow function - this giữ nguyên
    setInterval(() => {
      this.seconds++; // this trỏ đến Timer instance
      console.log(this.seconds);
    }, 1000);
  }
}
```

## Destructuring Assignment

Destructuring cho phép trích xuất dữ liệu từ arrays hoặc objects:

### Array Destructuring:

```javascript
// Cơ bản
const colors = ["red", "green", "blue"];
const [first, second, third] = colors;
console.log(first); // 'red'

// Bỏ qua phần tử
const [primary, , tertiary] = colors;
console.log(primary, tertiary); // 'red', 'blue'

// Với giá trị mặc định
const [a, b, c, d = "default"] = colors;
console.log(d); // 'default'

// Rest operator
const [head, ...tail] = colors;
console.log(head); // 'red'
console.log(tail); // ['green', 'blue']
```

### Object Destructuring:

```javascript
const person = {
  name: "John",
  age: 30,
  city: "New York",
  country: "USA",
};

// Cơ bản
const { name, age } = person;
console.log(name, age); // 'John', 30

// Với tên biến khác
const { name: fullName, age: years } = person;
console.log(fullName, years); // 'John', 30

// Với giá trị mặc định
const { name, age, occupation = "Developer" } = person;
console.log(occupation); // 'Developer'

// Nested destructuring
const user = {
  id: 1,
  profile: {
    firstName: "John",
    lastName: "Doe",
    address: {
      street: "123 Main St",
      city: "New York",
    },
  },
};

const {
  profile: {
    firstName,
    address: { city },
  },
} = user;
console.log(firstName, city); // 'John', 'New York'
```

## Template Literals

Template literals cung cấp cách viết string linh hoạt hơn:

```javascript
const name = "John";
const age = 30;

// String concatenation cũ
const message1 =
  "Hello, my name is " + name + " and I am " + age + " years old";

// Template literals
const message2 = `Hello, my name is ${name} and I am ${age} years old`;

// Multi-line strings
const html = `
    <div class="user">
        <h1>${name}</h1>
        <p>Age: ${age}</p>
    </div>
`;

// Với expressions
const price = 19.99;
const tax = 0.08;
const total = `Total: $${(price * (1 + tax)).toFixed(2)}`;

// Với functions
const formatCurrency = (amount) => `$${amount.toFixed(2)}`;
const priceDisplay = `Price: ${formatCurrency(price)}`;
```

## Spread Operator và Rest Parameters

### Spread Operator:

```javascript
// Arrays
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log(combined); // [1, 2, 3, 4, 5, 6]

// Objects
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const merged = { ...obj1, ...obj2 };
console.log(merged); // { a: 1, b: 2, c: 3, d: 4 }

// Function calls
const numbers = [1, 2, 3, 4, 5];
const max = Math.max(...numbers);
console.log(max); // 5

// Copy arrays và objects
const originalArray = [1, 2, 3];
const copyArray = [...originalArray];

const originalObject = { x: 1, y: 2 };
const copyObject = { ...originalObject };
```

### Rest Parameters:

```javascript
// Rest parameters
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3, 4, 5)); // 15

// Với destructuring
function processUser({ name, age, ...otherInfo }) {
  console.log(`Name: ${name}, Age: ${age}`);
  console.log("Other info:", otherInfo);
}

const user = {
  name: "John",
  age: 30,
  city: "New York",
  occupation: "Developer",
};

processUser(user);
```

## Default Parameters

```javascript
// ES5 way
function greet(name, greeting) {
  name = name || "Guest";
  greeting = greeting || "Hello";
  return `${greeting}, ${name}!`;
}

// ES6 way
function greet(name = "Guest", greeting = "Hello") {
  return `${greeting}, ${name}!`;
}

// Với expressions
function createUser(name, createdAt = new Date()) {
  return {
    name,
    createdAt,
    id: Math.random().toString(36).substr(2, 9),
  };
}

// Với function calls
function getDefaultConfig() {
  return { theme: "dark", language: "en" };
}

function createApp(config = getDefaultConfig()) {
  return { ...config };
}
```

## Classes

ES6 classes cung cấp cú pháp rõ ràng hơn cho OOP:

```javascript
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // Method
  greet() {
    return `Hello, I'm ${this.name}`;
  }

  // Getter
  get info() {
    return `${this.name} is ${this.age} years old`;
  }

  // Setter
  set age(newAge) {
    if (newAge < 0) {
      throw new Error("Age cannot be negative");
    }
    this._age = newAge;
  }

  get age() {
    return this._age;
  }

  // Static method
  static createAdult(name) {
    return new Person(name, 18);
  }
}

// Inheritance
class Student extends Person {
  constructor(name, age, studentId) {
    super(name, age);
    this.studentId = studentId;
  }

  greet() {
    return `${super.greet()} and I'm a student`;
  }

  study() {
    return `${this.name} is studying`;
  }
}

// Sử dụng
const student = new Student("Alice", 20, "12345");
console.log(student.greet()); // "Hello, I'm Alice and I'm a student"
console.log(student.study()); // "Alice is studying"

const adult = Person.createAdult("Bob");
console.log(adult.info); // "Bob is 18 years old"
```

## Modules

ES6 modules cho phép import/export code:

```javascript
// math.js
export const PI = 3.14159;

export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}

// Default export
export default class Calculator {
  static divide(a, b) {
    if (b === 0) throw new Error("Division by zero");
    return a / b;
  }
}

// main.js
import Calculator, { PI, add, multiply } from "./math.js";

console.log(PI); // 3.14159
console.log(add(2, 3)); // 5
console.log(Calculator.divide(10, 2)); // 5

// Import tất cả
import * as MathUtils from "./math.js";
console.log(MathUtils.PI);
```

## Promises và Async/Await

```javascript
// Promise
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Data received");
    }, 1000);
  });
}

// Async/Await
async function processData() {
  try {
    const data = await fetchData();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error:", error);
  }
}

// Multiple async operations
async function fetchMultipleData() {
  try {
    const [user, posts, comments] = await Promise.all([
      fetch("/api/user"),
      fetch("/api/posts"),
      fetch("/api/comments"),
    ]);

    return { user, posts, comments };
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}
```

## Ví dụ thực tế: Hệ thống quản lý sản phẩm

```javascript
// product.js
export class Product {
  constructor({ id, name, price, category, inStock = true }) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
    this.inStock = inStock;
  }

  get formattedPrice() {
    return `$${this.price.toFixed(2)}`;
  }

  updatePrice(newPrice) {
    if (newPrice < 0) {
      throw new Error("Price cannot be negative");
    }
    this.price = newPrice;
  }

  static createFromAPI(data) {
    return new Product({
      id: data.id,
      name: data.title,
      price: data.price,
      category: data.category,
      inStock: data.stock > 0,
    });
  }
}

// productManager.js
export class ProductManager {
  constructor() {
    this.products = new Map();
  }

  addProduct(product) {
    if (this.products.has(product.id)) {
      throw new Error(`Product with ID ${product.id} already exists`);
    }
    this.products.set(product.id, product);
  }

  getProduct(id) {
    const product = this.products.get(id);
    if (!product) {
      throw new Error(`Product with ID ${id} not found`);
    }
    return product;
  }

  getAllProducts() {
    return Array.from(this.products.values());
  }

  getProductsByCategory(category) {
    return this.getAllProducts().filter(
      (product) => product.category === category
    );
  }

  async loadProductsFromAPI(apiUrl) {
    try {
      const response = await fetch(apiUrl);
      const data = await response.json();

      const products = data.map((item) => Product.createFromAPI(item));
      products.forEach((product) => this.addProduct(product));

      return products;
    } catch (error) {
      console.error("Error loading products:", error);
      throw error;
    }
  }

  // Search với destructuring và arrow functions
  searchProducts({ name, category, minPrice, maxPrice }) {
    return this.getAllProducts().filter((product) => {
      const matchesName =
        !name || product.name.toLowerCase().includes(name.toLowerCase());
      const matchesCategory = !category || product.category === category;
      const matchesPrice =
        (!minPrice || product.price >= minPrice) &&
        (!maxPrice || product.price <= maxPrice);

      return matchesName && matchesCategory && matchesPrice;
    });
  }
}

// main.js
import { Product, ProductManager } from "./product.js";

async function main() {
  const manager = new ProductManager();

  try {
    // Load products from API
    await manager.loadProductsFromAPI("https://fakestoreapi.com/products");

    // Get all products
    const allProducts = manager.getAllProducts();
    console.log(`Loaded ${allProducts.length} products`);

    // Search products
    const electronics = manager.searchProducts({
      category: "electronics",
    });
    console.log(`Found ${electronics.length} electronics`);

    // Get specific product
    const firstProduct = manager.getProduct(1);
    console.log(
      `First product: ${firstProduct.name} - ${firstProduct.formattedPrice}`
    );
  } catch (error) {
    console.error("Error:", error.message);
  }
}

main();
```

## Best Practices

1. **Sử dụng const và let thay vì var**:

```javascript
// Tốt
const name = "John";
let age = 30;

// Tránh
var name = "John";
```

2. **Sử dụng arrow functions cho callbacks**:

```javascript
// Tốt
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map((n) => n * 2);

// Tránh
const doubled = numbers.map(function (n) {
  return n * 2;
});
```

3. **Sử dụng template literals cho strings**:

```javascript
// Tốt
const message = `Hello ${name}, you are ${age} years old`;

// Tránh
const message = "Hello " + name + ", you are " + age + " years old";
```

4. **Sử dụng destructuring để làm code rõ ràng hơn**:

```javascript
// Tốt
const { name, age } = user;
console.log(name, age);

// Tránh
console.log(user.name, user.age);
```

## Kết luận

ES6+ đã mang đến nhiều tính năng mạnh mẽ giúp JavaScript trở nên hiện đại và dễ sử dụng hơn. Việc nắm vững các tính năng này sẽ giúp bạn viết code JavaScript hiệu quả và dễ bảo trì hơn!
