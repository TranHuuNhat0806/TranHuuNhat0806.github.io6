---
title: "Exception Handling trong Java - Xử lý lỗi hiệu quả"
slug: "java-exception-handling"
date: "2025-01-03"
tags: ["Java", "Exception Handling", "Error Management"]
excerpt: "Tìm hiểu về xử lý ngoại lệ và lỗi trong Java một cách hiệu quả"
author: "Trần Hữu Nhật"
---

# Exception Handling trong Java - Xử lý lỗi hiệu quả

Exception Handling là một cơ chế quan trọng trong Java để xử lý các lỗi runtime và đảm bảo ứng dụng hoạt động ổn định. Trong bài viết này, chúng ta sẽ tìm hiểu về các loại exception và cách xử lý chúng hiệu quả.

## Exception là gì?

Exception là một sự kiện bất thường xảy ra trong quá trình thực thi chương trình, làm gián đoạn luồng thực thi bình thường.

### Các loại Exception:

1. **Checked Exceptions**: Phải được xử lý tại compile time
2. **Unchecked Exceptions**: Không cần xử lý tại compile time
3. **Errors**: Các lỗi nghiêm trọng không nên được catch

## Cấu trúc Exception Hierarchy

```
Throwable
├── Error (không nên catch)
│   ├── OutOfMemoryError
│   ├── StackOverflowError
│   └── ...
└── Exception
    ├── RuntimeException (Unchecked)
    │   ├── NullPointerException
    │   ├── ArrayIndexOutOfBoundsException
    │   ├── IllegalArgumentException
    │   └── ...
    └── Checked Exceptions
        ├── IOException
        ├── SQLException
        ├── ClassNotFoundException
        └── ...
```

## Try-Catch-Finally

### Cú pháp cơ bản:

```java
try {
    // Code có thể gây exception
    int result = divide(10, 0);
} catch (ArithmeticException e) {
    // Xử lý exception
    System.out.println("Cannot divide by zero: " + e.getMessage());
} finally {
    // Luôn được thực thi
    System.out.println("Finally block executed");
}
```

### Ví dụ thực tế:

```java
import java.io.*;
import java.util.Scanner;

public class FileHandler {
    public static void readFile(String filename) {
        Scanner scanner = null;
        try {
            File file = new File(filename);
            scanner = new Scanner(file);

            while (scanner.hasNextLine()) {
                String line = scanner.nextLine();
                System.out.println(line);
            }
        } catch (FileNotFoundException e) {
            System.err.println("File not found: " + e.getMessage());
        } catch (SecurityException e) {
            System.err.println("Security error: " + e.getMessage());
        } finally {
            if (scanner != null) {
                scanner.close();
            }
        }
    }
}
```

## Multiple Catch Blocks

```java
public class MultipleCatchExample {
    public static void main(String[] args) {
        try {
            int[] numbers = {1, 2, 3};
            System.out.println(numbers[5]); // ArrayIndexOutOfBoundsException
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Array index out of bounds: " + e.getMessage());
        } catch (NullPointerException e) {
            System.out.println("Null pointer: " + e.getMessage());
        } catch (Exception e) {
            System.out.println("General exception: " + e.getMessage());
        }
    }
}
```

## Try-With-Resources

Try-with-resources tự động đóng resources:

```java
import java.io.*;

public class TryWithResourcesExample {
    public static void readFile(String filename) {
        try (FileReader reader = new FileReader(filename);
             BufferedReader bufferedReader = new BufferedReader(reader)) {

            String line;
            while ((line = bufferedReader.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.err.println("Error reading file: " + e.getMessage());
        }
        // Resources được tự động đóng
    }
}
```

## Custom Exceptions

Tạo exception tùy chỉnh:

```java
// Custom Exception
class InsufficientFundsException extends Exception {
    private double amount;

    public InsufficientFundsException(double amount) {
        super("Insufficient funds. Required: " + amount);
        this.amount = amount;
    }

    public double getAmount() {
        return amount;
    }
}

// Sử dụng Custom Exception
class BankAccount {
    private double balance;

    public BankAccount(double initialBalance) {
        this.balance = initialBalance;
    }

    public void withdraw(double amount) throws InsufficientFundsException {
        if (amount > balance) {
            throw new InsufficientFundsException(amount - balance);
        }
        balance -= amount;
        System.out.println("Withdrawal successful. New balance: " + balance);
    }

    public static void main(String[] args) {
        BankAccount account = new BankAccount(1000);

        try {
            account.withdraw(500);
            account.withdraw(800); // Sẽ throw exception
        } catch (InsufficientFundsException e) {
            System.err.println("Error: " + e.getMessage());
            System.err.println("Shortage: " + e.getAmount());
        }
    }
}
```

## Throws và Throw

### Throws - Khai báo exception:

```java
public class FileProcessor {
    public static void processFile(String filename) throws IOException, SecurityException {
        File file = new File(filename);
        if (!file.exists()) {
            throw new FileNotFoundException("File does not exist: " + filename);
        }

        if (!file.canRead()) {
            throw new SecurityException("Cannot read file: " + filename);
        }

        // Process file...
    }
}
```

### Throw - Ném exception:

```java
public class Validator {
    public static void validateAge(int age) {
        if (age < 0) {
            throw new IllegalArgumentException("Age cannot be negative");
        }
        if (age > 150) {
            throw new IllegalArgumentException("Age cannot be greater than 150");
        }
    }

    public static void validateEmail(String email) {
        if (email == null || email.trim().isEmpty()) {
            throw new IllegalArgumentException("Email cannot be null or empty");
        }
        if (!email.contains("@")) {
            throw new IllegalArgumentException("Invalid email format");
        }
    }
}
```

## Ví dụ thực tế: Hệ thống quản lý người dùng

```java
import java.util.*;

// Custom Exceptions
class UserNotFoundException extends Exception {
    public UserNotFoundException(String message) {
        super(message);
    }
}

class DuplicateUserException extends Exception {
    public DuplicateUserException(String message) {
        super(message);
    }
}

class InvalidUserDataException extends Exception {
    public InvalidUserDataException(String message) {
        super(message);
    }
}

// User class
class User {
    private String id;
    private String name;
    private String email;
    private int age;

    public User(String id, String name, String email, int age) throws InvalidUserDataException {
        if (id == null || id.trim().isEmpty()) {
            throw new InvalidUserDataException("User ID cannot be null or empty");
        }
        if (name == null || name.trim().isEmpty()) {
            throw new InvalidUserDataException("User name cannot be null or empty");
        }
        if (email == null || !email.contains("@")) {
            throw new InvalidUserDataException("Invalid email format");
        }
        if (age < 0 || age > 150) {
            throw new InvalidUserDataException("Invalid age");
        }

        this.id = id;
        this.name = name;
        this.email = email;
        this.age = age;
    }

    // Getters
    public String getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public int getAge() { return age; }

    @Override
    public String toString() {
        return "User{id='" + id + "', name='" + name + "', email='" + email + "', age=" + age + "}";
    }
}

// User Management System
class UserManagementSystem {
    private Map<String, User> users;

    public UserManagementSystem() {
        this.users = new HashMap<>();
    }

    // Thêm user mới
    public void addUser(User user) throws DuplicateUserException, InvalidUserDataException {
        if (users.containsKey(user.getId())) {
            throw new DuplicateUserException("User with ID " + user.getId() + " already exists");
        }
        users.put(user.getId(), user);
        System.out.println("User added successfully: " + user.getName());
    }

    // Tìm user theo ID
    public User findUser(String id) throws UserNotFoundException {
        User user = users.get(id);
        if (user == null) {
            throw new UserNotFoundException("User with ID " + id + " not found");
        }
        return user;
    }

    // Xóa user
    public void removeUser(String id) throws UserNotFoundException {
        User user = findUser(id); // Sẽ throw exception nếu không tìm thấy
        users.remove(id);
        System.out.println("User removed successfully: " + user.getName());
    }

    // Lấy tất cả users
    public List<User> getAllUsers() {
        return new ArrayList<>(users.values());
    }

    // Tìm kiếm user theo tên
    public List<User> searchUsersByName(String name) {
        List<User> results = new ArrayList<>();
        for (User user : users.values()) {
            if (user.getName().toLowerCase().contains(name.toLowerCase())) {
                results.add(user);
            }
        }
        return results;
    }
}

// Main class để test
public class UserManagementDemo {
    public static void main(String[] args) {
        UserManagementSystem system = new UserManagementSystem();

        try {
            // Thêm users
            User user1 = new User("1", "Nguyen Van A", "a@email.com", 25);
            User user2 = new User("2", "Tran Thi B", "b@email.com", 30);

            system.addUser(user1);
            system.addUser(user2);

            // Tìm user
            User foundUser = system.findUser("1");
            System.out.println("Found user: " + foundUser);

            // Tìm kiếm theo tên
            List<User> searchResults = system.searchUsersByName("Nguyen");
            System.out.println("Search results: " + searchResults);

            // Thử thêm user trùng ID
            User duplicateUser = new User("1", "Duplicate", "dup@email.com", 35);
            system.addUser(duplicateUser);

        } catch (DuplicateUserException e) {
            System.err.println("Duplicate user error: " + e.getMessage());
        } catch (UserNotFoundException e) {
            System.err.println("User not found: " + e.getMessage());
        } catch (InvalidUserDataException e) {
            System.err.println("Invalid user data: " + e.getMessage());
        } catch (Exception e) {
            System.err.println("Unexpected error: " + e.getMessage());
        }

        // Test với dữ liệu không hợp lệ
        try {
            User invalidUser = new User("", "Invalid User", "invalid-email", -5);
            system.addUser(invalidUser);
        } catch (InvalidUserDataException e) {
            System.err.println("Validation error: " + e.getMessage());
        }
    }
}
```

## Best Practices

1. **Catch specific exceptions trước general exceptions**:

```java
try {
    // code
} catch (FileNotFoundException e) {
    // Handle specific exception
} catch (IOException e) {
    // Handle general exception
}
```

2. **Sử dụng try-with-resources cho resources**:

```java
try (FileInputStream fis = new FileInputStream("file.txt")) {
    // Use resource
} catch (IOException e) {
    // Handle exception
}
```

3. **Không catch và ignore exceptions**:

```java
// Tránh
try {
    riskyOperation();
} catch (Exception e) {
    // Không làm gì - rất nguy hiểm
}

// Tốt
try {
    riskyOperation();
} catch (Exception e) {
    logger.error("Operation failed", e);
    // Hoặc rethrow
    throw new RuntimeException("Operation failed", e);
}
```

4. **Sử dụng custom exceptions cho business logic**:

```java
// Tạo exceptions có ý nghĩa cho domain
class InsufficientBalanceException extends Exception { }
class AccountLockedException extends Exception { }
class InvalidTransactionException extends Exception { }
```

## Kết luận

Exception Handling là một phần quan trọng của lập trình Java. Việc xử lý exception đúng cách giúp ứng dụng ổn định, dễ debug và maintain. Hãy thực hành nhiều để nắm vững các khái niệm này!
