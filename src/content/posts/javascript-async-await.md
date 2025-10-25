---
title: "Async/Await và Promises trong JavaScript"
slug: "javascript-async-await"
date: "2025-01-05"
tags: ["JavaScript", "Async/Await", "Promises", "Asynchronous"]
excerpt: "Tìm hiểu về lập trình bất đồng bộ trong JavaScript với Async/Await và Promises"
author: "Trần Hữu Nhật"
---

# Async/Await và Promises trong JavaScript

Lập trình bất đồng bộ (asynchronous programming) là một khái niệm quan trọng trong JavaScript. Trong bài viết này, chúng ta sẽ tìm hiểu về Promises và Async/Await - những công cụ mạnh mẽ để xử lý các tác vụ bất đồng bộ.

## Tại sao cần lập trình bất đồng bộ?

JavaScript là ngôn ngữ đơn luồng (single-threaded), nhưng nhiều tác vụ như gọi API, đọc file, hoặc xử lý dữ liệu mất thời gian. Lập trình bất đồng bộ cho phép code tiếp tục chạy mà không bị chặn.

### Ví dụ về vấn đề đồng bộ:

```javascript
// Code này sẽ chặn browser
function slowFunction() {
  const start = Date.now();
  while (Date.now() - start < 3000) {
    // Chờ 3 giây
  }
  return "Done!";
}

console.log("Before");
const result = slowFunction(); // Browser bị đơ 3 giây
console.log("After");
```

## Callbacks - Cách cũ

Trước khi có Promises, JavaScript sử dụng callbacks:

```javascript
// Callback hell
function fetchData(callback) {
  setTimeout(() => {
    callback("Data received");
  }, 1000);
}

fetchData((data) => {
  console.log(data);
  fetchData((data2) => {
    console.log(data2);
    fetchData((data3) => {
      console.log(data3);
      // Nested callbacks - khó đọc và bảo trì
    });
  });
});
```

## Promises - Giải pháp tốt hơn

Promise đại diện cho một giá trị có thể có trong tương lai:

### Cú pháp cơ bản:

```javascript
const promise = new Promise((resolve, reject) => {
  // Thực hiện tác vụ bất đồng bộ
  setTimeout(() => {
    const success = Math.random() > 0.5;
    if (success) {
      resolve("Success!");
    } else {
      reject("Error occurred");
    }
  }, 1000);
});

// Sử dụng Promise
promise
  .then((result) => {
    console.log("Success:", result);
  })
  .catch((error) => {
    console.error("Error:", error);
  })
  .finally(() => {
    console.log("Always executed");
  });
```

### Ví dụ thực tế với Fetch API:

```javascript
function fetchUserData(userId) {
  return fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      console.log("User data:", data);
      return data;
    })
    .catch((error) => {
      console.error("Error fetching user:", error);
      throw error;
    });
}

// Sử dụng
fetchUserData(1)
  .then((user) => {
    console.log("User name:", user.name);
  })
  .catch((error) => {
    console.error("Failed to fetch user:", error);
  });
```

## Async/Await - Cách hiện đại

Async/Await làm cho code bất đồng bộ trông giống code đồng bộ:

### Cú pháp cơ bản:

```javascript
async function fetchData() {
  try {
    const response = await fetch("https://api.example.com/data");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}

// Sử dụng
fetchData()
  .then((data) => console.log(data))
  .catch((error) => console.error(error));
```

### Ví dụ so sánh Promise vs Async/Await:

```javascript
// Sử dụng Promises
function fetchUserWithPosts(userId) {
  return fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    .then((response) => response.json())
    .then((user) => {
      return fetch(
        `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
      )
        .then((response) => response.json())
        .then((posts) => {
          return { user, posts };
        });
    });
}

// Sử dụng Async/Await
async function fetchUserWithPosts(userId) {
  try {
    const userResponse = await fetch(
      `https://jsonplaceholder.typicode.com/users/${userId}`
    );
    const user = await userResponse.json();

    const postsResponse = await fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
    );
    const posts = await postsResponse.json();

    return { user, posts };
  } catch (error) {
    console.error("Error fetching data:", error);
    throw error;
  }
}
```

## Xử lý nhiều Promise đồng thời

### Promise.all() - Chờ tất cả hoàn thành:

```javascript
async function fetchMultipleUsers() {
  try {
    const promises = [
      fetch("https://jsonplaceholder.typicode.com/users/1"),
      fetch("https://jsonplaceholder.typicode.com/users/2"),
      fetch("https://jsonplaceholder.typicode.com/users/3"),
    ];

    const responses = await Promise.all(promises);
    const users = await Promise.all(
      responses.map((response) => response.json())
    );

    console.log("All users:", users);
    return users;
  } catch (error) {
    console.error("Error fetching users:", error);
  }
}
```

### Promise.allSettled() - Chờ tất cả, bất kể thành công hay thất bại:

```javascript
async function fetchUsersWithFallback() {
  const promises = [
    fetch("https://jsonplaceholder.typicode.com/users/1"),
    fetch("https://invalid-url.com/users/2"),
    fetch("https://jsonplaceholder.typicode.com/users/3"),
  ];

  const results = await Promise.allSettled(promises);

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`User ${index + 1} loaded successfully`);
    } else {
      console.log(`User ${index + 1} failed:`, result.reason);
    }
  });
}
```

### Promise.race() - Lấy kết quả đầu tiên:

```javascript
async function fetchWithTimeout() {
  const fetchPromise = fetch("https://jsonplaceholder.typicode.com/users/1");
  const timeoutPromise = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Timeout")), 5000)
  );

  try {
    const response = await Promise.race([fetchPromise, timeoutPromise]);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Request failed or timed out:", error);
  }
}
```

## Ví dụ thực tế: Hệ thống quản lý dữ liệu

```javascript
class DataManager {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  // Lấy dữ liệu với retry logic
  async fetchWithRetry(url, maxRetries = 3) {
    for (let i = 0; i < maxRetries; i++) {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
      } catch (error) {
        console.log(`Attempt ${i + 1} failed:`, error.message);
        if (i === maxRetries - 1) {
          throw error;
        }
        // Chờ trước khi thử lại
        await new Promise((resolve) => setTimeout(resolve, 1000 * (i + 1)));
      }
    }
  }

  // Lấy dữ liệu song song
  async fetchMultipleData() {
    try {
      const [users, posts, comments] = await Promise.all([
        this.fetchWithRetry(`${this.baseUrl}/users`),
        this.fetchWithRetry(`${this.baseUrl}/posts`),
        this.fetchWithRetry(`${this.baseUrl}/comments`),
      ]);

      return { users, posts, comments };
    } catch (error) {
      console.error("Error fetching data:", error);
      throw error;
    }
  }

  // Xử lý dữ liệu tuần tự
  async processUserData(userId) {
    try {
      // Lấy thông tin user
      const user = await this.fetchWithRetry(`${this.baseUrl}/users/${userId}`);

      // Lấy posts của user
      const posts = await this.fetchWithRetry(
        `${this.baseUrl}/posts?userId=${userId}`
      );

      // Lấy comments cho mỗi post
      const postsWithComments = await Promise.all(
        posts.map(async (post) => {
          const comments = await this.fetchWithRetry(
            `${this.baseUrl}/posts/${post.id}/comments`
          );
          return { ...post, comments };
        })
      );

      return {
        user,
        posts: postsWithComments,
      };
    } catch (error) {
      console.error("Error processing user data:", error);
      throw error;
    }
  }
}

// Sử dụng
const dataManager = new DataManager("https://jsonplaceholder.typicode.com");

// Lấy dữ liệu song song
dataManager
  .fetchMultipleData()
  .then((data) => {
    console.log("All data loaded:", data);
  })
  .catch((error) => {
    console.error("Failed to load data:", error);
  });

// Xử lý dữ liệu user
dataManager
  .processUserData(1)
  .then((result) => {
    console.log("User with posts and comments:", result);
  })
  .catch((error) => {
    console.error("Failed to process user data:", error);
  });
```

## Best Practices

1. **Luôn sử dụng try-catch với async/await**:

```javascript
async function safeAsyncFunction() {
  try {
    const result = await someAsyncOperation();
    return result;
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}
```

2. **Sử dụng Promise.all() cho các tác vụ độc lập**:

```javascript
// Tốt - chạy song song
const [user, posts] = await Promise.all([
  fetchUser(userId),
  fetchPosts(userId),
]);

// Tránh - chạy tuần tự
const user = await fetchUser(userId);
const posts = await fetchPosts(userId);
```

3. **Xử lý lỗi phù hợp**:

```javascript
async function robustAsyncFunction() {
  try {
    const result = await riskyOperation();
    return { success: true, data: result };
  } catch (error) {
    console.error("Operation failed:", error);
    return { success: false, error: error.message };
  }
}
```

## Kết luận

Async/Await và Promises là những công cụ mạnh mẽ để xử lý lập trình bất đồng bộ trong JavaScript. Chúng giúp code dễ đọc, dễ bảo trì và xử lý lỗi tốt hơn so với callbacks.

Việc nắm vững các khái niệm này sẽ giúp bạn xây dựng các ứng dụng web hiện đại và hiệu quả!
