---
title: "DOM và Event Handling trong JavaScript"
slug: "javascript-dom-events"
date: "2025-01-12"
tags: ["JavaScript", "DOM", "Event Handling"]
excerpt: "Cách làm việc với DOM và xử lý sự kiện trong JavaScript một cách hiệu quả"
author: "Trần Hữu Nhật"
---

# DOM và Event Handling trong JavaScript

DOM (Document Object Model) là một giao diện lập trình cho phép JavaScript tương tác với các phần tử HTML. Trong bài viết này, chúng ta sẽ tìm hiểu cách làm việc với DOM và xử lý sự kiện trong JavaScript.

## DOM là gì?

DOM là một cây cấu trúc đại diện cho tài liệu HTML, cho phép JavaScript truy cập và thao tác với các phần tử HTML.

### Cấu trúc DOM:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
  </head>
  <body>
    <div id="container">
      <h1>Hello World</h1>
      <button id="myButton">Click me</button>
    </div>
  </body>
</html>
```

## Truy cập các phần tử DOM

### 1. getElementById()

Truy cập phần tử theo ID:

```javascript
const button = document.getElementById("myButton");
const container = document.getElementById("container");
```

### 2. querySelector()

Truy cập phần tử bằng CSS selector:

```javascript
const button = document.querySelector("#myButton");
const firstDiv = document.querySelector("div");
const allButtons = document.querySelectorAll("button");
```

### 3. getElementsByClassName()

Truy cập các phần tử theo class:

```javascript
const elements = document.getElementsByClassName("my-class");
```

## Thao tác với DOM

### Thay đổi nội dung:

```javascript
// Thay đổi text content
element.textContent = "New text";

// Thay đổi HTML content
element.innerHTML = "<strong>Bold text</strong>";

// Thay đổi thuộc tính
element.setAttribute("class", "new-class");
element.style.color = "red";
```

### Tạo và thêm phần tử:

```javascript
// Tạo phần tử mới
const newDiv = document.createElement("div");
newDiv.textContent = "New element";

// Thêm vào DOM
container.appendChild(newDiv);

// Thêm vào vị trí cụ thể
container.insertBefore(newDiv, existingElement);
```

## Event Handling

Event là các hành động xảy ra trên trang web như click, hover, submit form...

### 1. Event Listeners cơ bản:

```javascript
const button = document.getElementById("myButton");

// Cách 1: Sử dụng addEventListener
button.addEventListener("click", function () {
  alert("Button clicked!");
});

// Cách 2: Sử dụng arrow function
button.addEventListener("click", () => {
  console.log("Button clicked with arrow function");
});
```

### 2. Các loại sự kiện phổ biến:

```javascript
// Click event
element.addEventListener("click", handleClick);

// Mouse events
element.addEventListener("mouseover", handleMouseOver);
element.addEventListener("mouseout", handleMouseOut);

// Keyboard events
document.addEventListener("keydown", handleKeyDown);

// Form events
form.addEventListener("submit", handleSubmit);
input.addEventListener("change", handleChange);
```

### 3. Event Object:

```javascript
button.addEventListener("click", function (event) {
  console.log("Event type:", event.type);
  console.log("Target element:", event.target);
  console.log("Mouse position:", event.clientX, event.clientY);

  // Ngăn chặn hành vi mặc định
  event.preventDefault();

  // Ngăn chặn event bubbling
  event.stopPropagation();
});
```

## Ví dụ thực tế: Tạo Todo List

```javascript
// HTML
// <div id="todo-container">
//   <input type="text" id="todo-input" placeholder="Add new todo">
//   <button id="add-btn">Add</button>
//   <ul id="todo-list"></ul>
// </div>

const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

// Thêm todo mới
addBtn.addEventListener("click", function () {
  const todoText = todoInput.value.trim();

  if (todoText) {
    // Tạo phần tử li mới
    const li = document.createElement("li");
    li.textContent = todoText;

    // Thêm nút xóa
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      li.remove();
    });

    li.appendChild(deleteBtn);
    todoList.appendChild(li);

    // Xóa input
    todoInput.value = "";
  }
});

// Thêm todo bằng Enter
todoInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addBtn.click();
  }
});
```

## Event Delegation

Event delegation cho phép xử lý sự kiện cho các phần tử con thông qua phần tử cha:

```javascript
// Thay vì thêm event listener cho từng button
const todoList = document.getElementById("todo-list");

todoList.addEventListener("click", function (event) {
  if (event.target.tagName === "BUTTON") {
    event.target.parentElement.remove();
  }
});
```

## Best Practices

1. **Sử dụng addEventListener thay vì onclick**:

```javascript
// Tốt
element.addEventListener("click", handler);

// Tránh
element.onclick = handler;
```

2. **Clean up event listeners**:

```javascript
// Lưu reference để có thể remove sau
const handler = function () {
  /* ... */
};
element.addEventListener("click", handler);
element.removeEventListener("click", handler);
```

3. **Sử dụng event delegation** cho các phần tử động

## Kết luận

DOM và Event Handling là những khái niệm cơ bản nhưng rất quan trọng trong JavaScript. Việc hiểu rõ cách làm việc với DOM sẽ giúp bạn tạo ra các ứng dụng web tương tác và hấp dẫn.

Hãy thực hành nhiều để nắm vững các khái niệm này!
