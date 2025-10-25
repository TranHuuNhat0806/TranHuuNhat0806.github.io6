---
title: "Fetch API và AJAX trong JavaScript"
slug: "fetch-api-ajax"
date: "2025-01-10"
tags: ["JavaScript", "Fetch API", "AJAX", "Lập trình mạng"]
excerpt: "Hướng dẫn sử dụng Fetch API để giao tiếp với server và xử lý dữ liệu"
author: "Trần Hữu Nhật"
---

# Fetch API và AJAX trong JavaScript

Fetch API là một cách hiện đại để thực hiện các yêu cầu HTTP trong JavaScript. Nó thay thế XMLHttpRequest và cung cấp một giao diện đơn giản hơn để giao tiếp với server.

## Fetch API là gì?

Fetch API cung cấp một giao diện JavaScript để thực hiện các yêu cầu HTTP. Nó trả về một Promise, làm cho việc xử lý bất đồng bộ trở nên dễ dàng hơn.

### Cú pháp cơ bản:

```javascript
fetch(url, options)
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.error("Error:", error));
```

## Các phương thức HTTP

### 1. GET Request (Lấy dữ liệu):

```javascript
// Lấy dữ liệu từ API
fetch("https://jsonplaceholder.typicode.com/posts")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  })
  .then((data) => {
    console.log("Posts:", data);
    // Xử lý dữ liệu ở đây
  })
  .catch((error) => {
    console.error("Error fetching posts:", error);
  });
```

### 2. POST Request (Tạo dữ liệu mới):

```javascript
const newPost = {
  title: "My New Post",
  body: "This is the content of my new post",
  userId: 1,
};

fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(newPost),
})
  .then((response) => response.json())
  .then((data) => {
    console.log("Created post:", data);
  })
  .catch((error) => {
    console.error("Error creating post:", error);
  });
```

### 3. PUT Request (Cập nhật dữ liệu):

```javascript
const updatedPost = {
  id: 1,
  title: "Updated Post Title",
  body: "Updated content",
  userId: 1,
};

fetch("https://jsonplaceholder.typicode.com/posts/1", {
  method: "PUT",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(updatedPost),
})
  .then((response) => response.json())
  .then((data) => {
    console.log("Updated post:", data);
  });
```

### 4. DELETE Request (Xóa dữ liệu):

```javascript
fetch("https://jsonplaceholder.typicode.com/posts/1", {
  method: "DELETE",
})
  .then((response) => {
    if (response.ok) {
      console.log("Post deleted successfully");
    }
  })
  .catch((error) => {
    console.error("Error deleting post:", error);
  });
```

## Sử dụng async/await

Fetch API hoạt động tốt với async/await, làm cho code dễ đọc hơn:

```javascript
async function fetchPosts() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const posts = await response.json();
    console.log("Posts:", posts);
    return posts;
  } catch (error) {
    console.error("Error fetching posts:", error);
    throw error;
  }
}

// Sử dụng function
fetchPosts()
  .then((posts) => {
    // Xử lý posts
  })
  .catch((error) => {
    // Xử lý lỗi
  });
```

## Xử lý các loại dữ liệu khác nhau

### JSON:

```javascript
const response = await fetch("/api/data");
const data = await response.json();
```

### Text:

```javascript
const response = await fetch("/api/text");
const text = await response.text();
```

### Blob (cho file):

```javascript
const response = await fetch("/api/image");
const blob = await response.blob();
const imageUrl = URL.createObjectURL(blob);
```

## Ví dụ thực tế: Tạo ứng dụng quản lý bài viết

```javascript
class PostManager {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  // Lấy tất cả bài viết
  async getAllPosts() {
    try {
      const response = await fetch(`${this.baseUrl}/posts`);
      if (!response.ok) throw new Error("Failed to fetch posts");
      return await response.json();
    } catch (error) {
      console.error("Error fetching posts:", error);
      throw error;
    }
  }

  // Tạo bài viết mới
  async createPost(postData) {
    try {
      const response = await fetch(`${this.baseUrl}/posts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) throw new Error("Failed to create post");
      return await response.json();
    } catch (error) {
      console.error("Error creating post:", error);
      throw error;
    }
  }

  // Cập nhật bài viết
  async updatePost(id, postData) {
    try {
      const response = await fetch(`${this.baseUrl}/posts/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) throw new Error("Failed to update post");
      return await response.json();
    } catch (error) {
      console.error("Error updating post:", error);
      throw error;
    }
  }

  // Xóa bài viết
  async deletePost(id) {
    try {
      const response = await fetch(`${this.baseUrl}/posts/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete post");
      return true;
    } catch (error) {
      console.error("Error deleting post:", error);
      throw error;
    }
  }
}

// Sử dụng
const postManager = new PostManager("https://jsonplaceholder.typicode.com");

// Lấy tất cả bài viết
postManager
  .getAllPosts()
  .then((posts) => {
    console.log("All posts:", posts);
  })
  .catch((error) => {
    console.error("Error:", error);
  });
```

## Xử lý lỗi và Loading States

```javascript
async function fetchDataWithLoading() {
  const loadingElement = document.getElementById("loading");
  const errorElement = document.getElementById("error");
  const dataElement = document.getElementById("data");

  try {
    // Hiển thị loading
    loadingElement.style.display = "block";
    errorElement.style.display = "none";

    const response = await fetch("/api/data");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // Hiển thị dữ liệu
    dataElement.innerHTML = JSON.stringify(data, null, 2);
  } catch (error) {
    // Hiển thị lỗi
    errorElement.textContent = `Error: ${error.message}`;
    errorElement.style.display = "block";
  } finally {
    // Ẩn loading
    loadingElement.style.display = "none";
  }
}
```

## Best Practices

1. **Luôn kiểm tra response.ok**:

```javascript
if (!response.ok) {
  throw new Error(`HTTP error! status: ${response.status}`);
}
```

2. **Sử dụng try-catch với async/await**:

```javascript
try {
  const data = await fetchData();
} catch (error) {
  console.error("Error:", error);
}
```

3. **Xử lý timeout**:

```javascript
const controller = new AbortController();
const timeoutId = setTimeout(() => controller.abort(), 5000);

fetch("/api/data", { signal: controller.signal })
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => {
    if (error.name === "AbortError") {
      console.log("Request timed out");
    }
  })
  .finally(() => clearTimeout(timeoutId));
```

## Kết luận

Fetch API là một công cụ mạnh mẽ để thực hiện các yêu cầu HTTP trong JavaScript. Nó cung cấp một giao diện đơn giản và hiện đại để giao tiếp với server, thay thế XMLHttpRequest cũ.

Việc nắm vững Fetch API sẽ giúp bạn xây dựng các ứng dụng web tương tác và hiệu quả!
