---
title: "Giới thiệu về Java và Lập trình Hướng Đối tượng (OOP)"
slug: "java-oop-basics"
date: "2025-01-15"
tags: ["Java cơ bản", "OOP", "Lập trình mạng"]
excerpt: "Tìm hiểu về ngôn ngữ lập trình Java và các khái niệm cơ bản của Lập trình hướng đối tượng"
author: "Trần Hữu Nhật"
---

# Giới thiệu về Java và Lập trình Hướng Đối tượng (OOP)

Java là một trong những ngôn ngữ lập trình phổ biến nhất hiện nay, được sử dụng rộng rãi trong phát triển ứng dụng web, mobile và enterprise. Trong bài viết này, chúng ta sẽ tìm hiểu về Java và các khái niệm cơ bản của Lập trình hướng đối tượng (OOP).

## Java là gì?

Java được phát triển bởi Sun Microsystems (hiện tại thuộc Oracle) vào năm 1995. Đây là một ngôn ngữ lập trình hướng đối tượng, đa nền tảng và có tính bảo mật cao.

### Đặc điểm chính của Java:

- **Write Once, Run Anywhere (WORA)**: Code Java có thể chạy trên bất kỳ nền tảng nào có cài đặt JVM
- **Hướng đối tượng**: Mọi thứ trong Java đều là đối tượng
- **Bảo mật**: Java có hệ thống bảo mật mạnh mẽ
- **Đa luồng**: Hỗ trợ lập trình đa luồng

## Lập trình Hướng Đối tượng (OOP)

OOP là một mô hình lập trình dựa trên khái niệm "đối tượng" (objects). Các đối tượng chứa dữ liệu (attributes) và code (methods).

### Bốn nguyên lý cơ bản của OOP:

#### 1. Encapsulation (Đóng gói)

Đóng gói dữ liệu và phương thức trong một đơn vị duy nhất.

```java
public class Student {
    private String name;  // Thuộc tính private
    private int age;

    // Getter và Setter
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}
```

#### 2. Inheritance (Kế thừa)

Một class có thể kế thừa từ class khác.

```java
public class Animal {
    protected String name;

    public void eat() {
        System.out.println(name + " is eating");
    }
}

public class Dog extends Animal {
    public void bark() {
        System.out.println(name + " is barking");
    }
}
```

#### 3. Polymorphism (Đa hình)

Cùng một interface có thể có nhiều implementation khác nhau.

```java
public interface Shape {
    void draw();
}

public class Circle implements Shape {
    public void draw() {
        System.out.println("Drawing a circle");
    }
}

public class Rectangle implements Shape {
    public void draw() {
        System.out.println("Drawing a rectangle");
    }
}
```

#### 4. Abstraction (Trừu tượng hóa)

Ẩn đi các chi tiết phức tạp và chỉ hiển thị những gì cần thiết.

```java
public abstract class Vehicle {
    protected String brand;

    public abstract void start();

    public void stop() {
        System.out.println("Vehicle stopped");
    }
}
```

## Tại sao nên học Java?

1. **Phổ biến**: Java được sử dụng rộng rãi trong ngành công nghiệp
2. **Cộng đồng lớn**: Có nhiều tài liệu và hỗ trợ từ cộng đồng
3. **Ổn định**: Java có lịch sử phát triển lâu dài và ổn định
4. **Cơ hội nghề nghiệp**: Nhiều công ty tuyển dụng lập trình viên Java

## Kết luận

Java và OOP là nền tảng quan trọng trong lập trình. Việc hiểu rõ các khái niệm này sẽ giúp bạn trở thành một lập trình viên tốt hơn và có thể áp dụng vào nhiều ngôn ngữ lập trình khác.

Hãy tiếp tục theo dõi blog để học thêm về các chủ đề khác như Collections, Exception Handling, và nhiều hơn nữa!
