---
title: "Modern JavaScript Frameworks - React, Vue, Angular"
slug: "javascript-modern-frameworks"
date: "2024-12-25"
tags: ["JavaScript", "React", "Vue", "Angular", "Frontend"]
excerpt: "So sánh các framework JavaScript hiện đại và cách chọn framework phù hợp"
author: "Trần Hữu Nhật"
---

# Modern JavaScript Frameworks - React, Vue, Angular

Trong thế giới phát triển web hiện đại, việc chọn đúng JavaScript framework là rất quan trọng. Trong bài viết này, chúng ta sẽ tìm hiểu về ba framework phổ biến nhất: React, Vue.js và Angular.

## Tại sao cần JavaScript Frameworks?

JavaScript frameworks giúp:

- **Tăng tốc độ phát triển**: Cung cấp cấu trúc và patterns có sẵn
- **Quản lý state**: Xử lý dữ liệu ứng dụng một cách hiệu quả
- **Component-based architecture**: Tái sử dụng code dễ dàng
- **Performance optimization**: Tối ưu hóa rendering và updates
- **Developer experience**: Tools và ecosystem phong phú

## React - Thư viện UI của Facebook

### Đặc điểm chính:

- **Virtual DOM**: Cải thiện performance
- **JSX**: Viết HTML trong JavaScript
- **One-way data flow**: Dữ liệu chảy một chiều
- **Hooks**: Quản lý state và lifecycle trong functional components

### Ví dụ React cơ bản:

```jsx
import React, { useState, useEffect } from "react";

// Functional Component với Hooks
function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");

  // Effect hook - tương đương componentDidMount
  useEffect(() => {
    // Load todos from API
    fetchTodos();
  }, []);

  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text: inputValue,
          completed: false,
        },
      ]);
      setInputValue("");
    }
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="todo-app">
      <h1>Todo App</h1>
      <div className="input-section">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add new todo..."
        />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.completed ? "completed" : ""}>
            <span onClick={() => toggleTodo(todo.id)}>{todo.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
```

### React với Context API:

```jsx
import React, { createContext, useContext, useReducer } from "react";

// Context
const TodoContext = createContext();

// Reducer
const todoReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TODO":
      return [...state, action.payload];
    case "TOGGLE_TODO":
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    case "DELETE_TODO":
      return state.filter((todo) => todo.id !== action.payload);
    default:
      return state;
  }
};

// Provider Component
export const TodoProvider = ({ children }) => {
  const [todos, dispatch] = useReducer(todoReducer, []);

  const addTodo = (text) => {
    dispatch({
      type: "ADD_TODO",
      payload: { id: Date.now(), text, completed: false },
    });
  };

  const toggleTodo = (id) => {
    dispatch({ type: "TOGGLE_TODO", payload: id });
  };

  const deleteTodo = (id) => {
    dispatch({ type: "DELETE_TODO", payload: id });
  };

  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, deleteTodo }}>
      {children}
    </TodoContext.Provider>
  );
};

// Custom Hook
export const useTodos = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos must be used within TodoProvider");
  }
  return context;
};
```

## Vue.js - Progressive Framework

### Đặc điểm chính:

- **Template syntax**: HTML-based templates
- **Two-way data binding**: Dữ liệu đồng bộ tự động
- **Composition API**: Quản lý logic tái sử dụng
- **Single File Components**: Template, script, style trong một file

### Ví dụ Vue.js cơ bản:

```vue
<template>
  <div class="todo-app">
    <h1>Todo App</h1>
    <div class="input-section">
      <input
        v-model="newTodo"
        @keyup.enter="addTodo"
        placeholder="Add new todo..."
      />
      <button @click="addTodo">Add</button>
    </div>
    <ul class="todo-list">
      <li
        v-for="todo in todos"
        :key="todo.id"
        :class="{ completed: todo.completed }"
      >
        <span @click="toggleTodo(todo.id)">
          {{ todo.text }}
        </span>
        <button @click="deleteTodo(todo.id)">Delete</button>
      </li>
    </ul>
  </div>
</template>

<script>
import { ref, reactive, computed } from "vue";

export default {
  name: "TodoApp",
  setup() {
    const newTodo = ref("");
    const todos = reactive([]);

    const addTodo = () => {
      if (newTodo.value.trim()) {
        todos.push({
          id: Date.now(),
          text: newTodo.value,
          completed: false,
        });
        newTodo.value = "";
      }
    };

    const toggleTodo = (id) => {
      const todo = todos.find((t) => t.id === id);
      if (todo) {
        todo.completed = !todo.completed;
      }
    };

    const deleteTodo = (id) => {
      const index = todos.findIndex((t) => t.id === id);
      if (index > -1) {
        todos.splice(index, 1);
      }
    };

    const completedCount = computed(
      () => todos.filter((todo) => todo.completed).length
    );

    return {
      newTodo,
      todos,
      addTodo,
      toggleTodo,
      deleteTodo,
      completedCount,
    };
  },
};
</script>

<style scoped>
.todo-app {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.completed {
  text-decoration: line-through;
  opacity: 0.6;
}

.todo-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #eee;
}
</style>
```

## Angular - Full-featured Framework

### Đặc điểm chính:

- **TypeScript**: Type-safe development
- **Dependency Injection**: Quản lý dependencies
- **RxJS**: Reactive programming
- **CLI tools**: Scaffolding và build tools

### Ví dụ Angular cơ bản:

```typescript
// todo.component.ts
import { Component, OnInit } from "@angular/core";
import { TodoService } from "./todo.service";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

@Component({
  selector: "app-todo",
  template: `
    <div class="todo-app">
      <h1>Todo App</h1>
      <div class="input-section">
        <input
          [(ngModel)]="newTodo"
          (keyup.enter)="addTodo()"
          placeholder="Add new todo..."
        />
        <button (click)="addTodo()">Add</button>
      </div>
      <ul class="todo-list">
        <li *ngFor="let todo of todos" [class.completed]="todo.completed">
          <span (click)="toggleTodo(todo.id)">
            {{ todo.text }}
          </span>
          <button (click)="deleteTodo(todo.id)">Delete</button>
        </li>
      </ul>
    </div>
  `,
  styles: [
    `
      .completed {
        text-decoration: line-through;
        opacity: 0.6;
      }
      .todo-list li {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px;
        border-bottom: 1px solid #eee;
      }
    `,
  ],
})
export class TodoComponent implements OnInit {
  todos: Todo[] = [];
  newTodo: string = "";

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    this.todos = this.todoService.getTodos();
  }

  addTodo(): void {
    if (this.newTodo.trim()) {
      this.todoService.addTodo(this.newTodo);
      this.newTodo = "";
      this.todos = this.todoService.getTodos();
    }
  }

  toggleTodo(id: number): void {
    this.todoService.toggleTodo(id);
    this.todos = this.todoService.getTodos();
  }

  deleteTodo(id: number): void {
    this.todoService.deleteTodo(id);
    this.todos = this.todoService.getTodos();
  }
}
```

```typescript
// todo.service.ts
import { Injectable } from "@angular/core";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

@Injectable({
  providedIn: "root",
})
export class TodoService {
  private todos: Todo[] = [];

  getTodos(): Todo[] {
    return this.todos;
  }

  addTodo(text: string): void {
    this.todos.push({
      id: Date.now(),
      text,
      completed: false,
    });
  }

  toggleTodo(id: number): void {
    const todo = this.todos.find((t) => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
    }
  }

  deleteTodo(id: number): void {
    this.todos = this.todos.filter((t) => t.id !== id);
  }
}
```

## So sánh các Framework

| Tiêu chí           | React        | Vue.js              | Angular  |
| ------------------ | ------------ | ------------------- | -------- |
| **Learning Curve** | Trung bình   | Dễ                  | Khó      |
| **Performance**    | Tốt          | Tốt                 | Tốt      |
| **Bundle Size**    | Nhỏ          | Nhỏ                 | Lớn      |
| **TypeScript**     | Tùy chọn     | Tùy chọn            | Mặc định |
| **Ecosystem**      | Rất lớn      | Lớn                 | Lớn      |
| **Mobile**         | React Native | Quasar/NativeScript | Ionic    |

## Khi nào nên chọn Framework nào?

### Chọn React khi:

- Cần flexibility cao
- Team có kinh nghiệm JavaScript
- Muốn ecosystem phong phú
- Cần performance tối ưu

### Chọn Vue.js khi:

- Team mới bắt đầu
- Cần học nhanh
- Dự án nhỏ đến trung bình
- Muốn syntax đơn giản

### Chọn Angular khi:

- Dự án enterprise lớn
- Cần type safety
- Team có kinh nghiệm OOP
- Cần structure rõ ràng

## Ví dụ thực tế: Component Library

```jsx
// React Component Library
import React from "react";
import PropTypes from "prop-types";

const Button = ({
  variant = "primary",
  size = "medium",
  disabled = false,
  children,
  onClick,
}) => {
  const baseClasses = "btn";
  const variantClasses = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    danger: "btn-danger",
  };
  const sizeClasses = {
    small: "btn-sm",
    medium: "btn-md",
    large: "btn-lg",
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

Button.propTypes = {
  variant: PropTypes.oneOf(["primary", "secondary", "danger"]),
  size: PropTypes.oneOf(["small", "medium", "large"]),
  disabled: PropTypes.bool,
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
};

export default Button;
```

```vue
<!-- Vue Component Library -->
<template>
  <button :class="buttonClasses" :disabled="disabled" @click="handleClick">
    <slot></slot>
  </button>
</template>

<script>
export default {
  name: "Button",
  props: {
    variant: {
      type: String,
      default: "primary",
      validator: (value) => ["primary", "secondary", "danger"].includes(value),
    },
    size: {
      type: String,
      default: "medium",
      validator: (value) => ["small", "medium", "large"].includes(value),
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    buttonClasses() {
      return [
        "btn",
        `btn-${this.variant}`,
        `btn-${this.size}`,
        { "btn-disabled": this.disabled },
      ];
    },
  },
  methods: {
    handleClick(event) {
      if (!this.disabled) {
        this.$emit("click", event);
      }
    },
  },
};
</script>
```

## Best Practices

1. **Chọn framework phù hợp với team và dự án**
2. **Sử dụng TypeScript cho dự án lớn**
3. **Tối ưu hóa bundle size**
4. **Viết tests cho components**
5. **Sử dụng design system**

## Kết luận

Mỗi framework có ưu điểm riêng. React linh hoạt, Vue.js dễ học, Angular mạnh mẽ. Việc chọn framework phụ thuộc vào team, dự án và yêu cầu cụ thể. Quan trọng nhất là nắm vững JavaScript cơ bản trước khi học framework!
