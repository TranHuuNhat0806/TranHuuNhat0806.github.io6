---
title: "Java Collections Framework - Cấu trúc dữ liệu trong Java"
slug: "java-collections"
date: "2025-01-08"
tags: ["Java", "Collections", "Data Structures"]
excerpt: "Tìm hiểu về Java Collections Framework và các cấu trúc dữ liệu quan trọng"
author: "Trần Hữu Nhật"
---

# Java Collections Framework - Cấu trúc dữ liệu trong Java

Java Collections Framework là một kiến trúc thống nhất để lưu trữ và thao tác với các nhóm đối tượng. Trong bài viết này, chúng ta sẽ tìm hiểu về các interface và class chính trong Collections Framework.

## Collections Framework là gì?

Collections Framework cung cấp các cấu trúc dữ liệu được tối ưu hóa để lưu trữ và thao tác với các nhóm đối tượng. Nó bao gồm:

- **Interfaces**: Định nghĩa contract cho các collection
- **Implementations**: Các class cụ thể implement các interface
- **Algorithms**: Các phương thức để thao tác với collections

## Các Interface chính

### 1. Collection Interface

Collection là interface gốc cho tất cả collections:

```java
import java.util.*;

public class CollectionExample {
    public static void main(String[] args) {
        Collection<String> collection = new ArrayList<>();

        // Thêm phần tử
        collection.add("Java");
        collection.add("Python");
        collection.add("JavaScript");

        // Kiểm tra kích thước
        System.out.println("Size: " + collection.size());

        // Kiểm tra phần tử có tồn tại
        System.out.println("Contains Java: " + collection.contains("Java"));

        // Duyệt qua collection
        for (String item : collection) {
            System.out.println(item);
        }

        // Xóa phần tử
        collection.remove("Python");

        // Xóa tất cả
        collection.clear();
    }
}
```

### 2. List Interface

List cho phép các phần tử trùng lặp và có thứ tự:

```java
import java.util.*;

public class ListExample {
    public static void main(String[] args) {
        // ArrayList - Array-based implementation
        List<String> arrayList = new ArrayList<>();
        arrayList.add("First");
        arrayList.add("Second");
        arrayList.add("Third");

        // Truy cập theo index
        System.out.println("Element at index 1: " + arrayList.get(1));

        // Thêm phần tử tại vị trí cụ thể
        arrayList.add(1, "Inserted");

        // LinkedList - Linked list implementation
        List<Integer> linkedList = new LinkedList<>();
        linkedList.add(1);
        linkedList.add(2);
        linkedList.add(3);

        // Vector - Synchronized ArrayList
        List<String> vector = new Vector<>();
        vector.add("Thread-safe");
    }
}
```

### 3. Set Interface

Set không cho phép các phần tử trùng lặp:

```java
import java.util.*;

public class SetExample {
    public static void main(String[] args) {
        // HashSet - Hash table implementation
        Set<String> hashSet = new HashSet<>();
        hashSet.add("Apple");
        hashSet.add("Banana");
        hashSet.add("Apple"); // Không được thêm vào

        System.out.println("HashSet: " + hashSet);

        // LinkedHashSet - Maintains insertion order
        Set<String> linkedHashSet = new LinkedHashSet<>();
        linkedHashSet.add("First");
        linkedHashSet.add("Second");
        linkedHashSet.add("Third");

        System.out.println("LinkedHashSet: " + linkedHashSet);

        // TreeSet - Sorted set
        Set<Integer> treeSet = new TreeSet<>();
        treeSet.add(3);
        treeSet.add(1);
        treeSet.add(2);

        System.out.println("TreeSet: " + treeSet); // Tự động sắp xếp
    }
}
```

### 4. Map Interface

Map lưu trữ dữ liệu dưới dạng key-value pairs:

```java
import java.util.*;

public class MapExample {
    public static void main(String[] args) {
        // HashMap - Hash table implementation
        Map<String, Integer> hashMap = new HashMap<>();
        hashMap.put("Java", 95);
        hashMap.put("Python", 90);
        hashMap.put("JavaScript", 88);

        // Truy cập value theo key
        System.out.println("Java score: " + hashMap.get("Java"));

        // Kiểm tra key tồn tại
        System.out.println("Contains Java: " + hashMap.containsKey("Java"));

        // Duyệt qua map
        for (Map.Entry<String, Integer> entry : hashMap.entrySet()) {
            System.out.println(entry.getKey() + ": " + entry.getValue());
        }

        // LinkedHashMap - Maintains insertion order
        Map<String, String> linkedHashMap = new LinkedHashMap<>();
        linkedHashMap.put("First", "Value1");
        linkedHashMap.put("Second", "Value2");

        // TreeMap - Sorted map
        Map<String, Integer> treeMap = new TreeMap<>();
        treeMap.put("Zebra", 1);
        treeMap.put("Apple", 2);
        treeMap.put("Banana", 3);

        System.out.println("TreeMap: " + treeMap); // Tự động sắp xếp theo key
    }
}
```

## Queue Interface

Queue hoạt động theo nguyên lý FIFO (First In, First Out):

```java
import java.util.*;

public class QueueExample {
    public static void main(String[] args) {
        // LinkedList implements Queue
        Queue<String> queue = new LinkedList<>();

        // Thêm phần tử vào cuối queue
        queue.offer("First");
        queue.offer("Second");
        queue.offer("Third");

        // Lấy phần tử đầu tiên mà không xóa
        System.out.println("Peek: " + queue.peek());

        // Lấy và xóa phần tử đầu tiên
        System.out.println("Poll: " + queue.poll());
        System.out.println("Queue after poll: " + queue);

        // PriorityQueue - Sorted queue
        Queue<Integer> priorityQueue = new PriorityQueue<>();
        priorityQueue.offer(3);
        priorityQueue.offer(1);
        priorityQueue.offer(2);

        System.out.println("PriorityQueue: " + priorityQueue);

        // Deque - Double-ended queue
        Deque<String> deque = new ArrayDeque<>();
        deque.addFirst("First");
        deque.addLast("Last");
        deque.addFirst("New First");

        System.out.println("Deque: " + deque);
    }
}
```

## Ví dụ thực tế: Hệ thống quản lý sinh viên

```java
import java.util.*;

class Student {
    private String name;
    private int id;
    private double gpa;

    public Student(String name, int id, double gpa) {
        this.name = name;
        this.id = id;
        this.gpa = gpa;
    }

    // Getters và Setters
    public String getName() { return name; }
    public int getId() { return id; }
    public double getGpa() { return gpa; }

    @Override
    public String toString() {
        return "Student{name='" + name + "', id=" + id + ", gpa=" + gpa + "}";
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        Student student = (Student) obj;
        return id == student.id;
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}

public class StudentManagementSystem {
    private Map<Integer, Student> students;
    private Set<String> courses;
    private Queue<Student> waitingList;

    public StudentManagementSystem() {
        this.students = new HashMap<>();
        this.courses = new HashSet<>();
        this.waitingList = new LinkedList<>();
    }

    // Thêm sinh viên
    public void addStudent(Student student) {
        students.put(student.getId(), student);
        System.out.println("Added student: " + student.getName());
    }

    // Tìm sinh viên theo ID
    public Student findStudent(int id) {
        return students.get(id);
    }

    // Lấy danh sách sinh viên theo GPA
    public List<Student> getStudentsByGpa() {
        List<Student> studentList = new ArrayList<>(students.values());
        studentList.sort((s1, s2) -> Double.compare(s2.getGpa(), s1.getGpa()));
        return studentList;
    }

    // Thêm khóa học
    public void addCourse(String course) {
        courses.add(course);
        System.out.println("Added course: " + course);
    }

    // Thêm vào danh sách chờ
    public void addToWaitingList(Student student) {
        waitingList.offer(student);
        System.out.println("Added to waiting list: " + student.getName());
    }

    // Xử lý danh sách chờ
    public void processWaitingList() {
        while (!waitingList.isEmpty()) {
            Student student = waitingList.poll();
            System.out.println("Processing: " + student.getName());
        }
    }

    public static void main(String[] args) {
        StudentManagementSystem system = new StudentManagementSystem();

        // Thêm sinh viên
        system.addStudent(new Student("Nguyen Van A", 1, 3.5));
        system.addStudent(new Student("Tran Thi B", 2, 3.8));
        system.addStudent(new Student("Le Van C", 3, 3.2));

        // Thêm khóa học
        system.addCourse("Java Programming");
        system.addCourse("Data Structures");
        system.addCourse("Algorithms");

        // Tìm sinh viên
        Student found = system.findStudent(1);
        if (found != null) {
            System.out.println("Found student: " + found);
        }

        // Lấy danh sách sinh viên theo GPA
        List<Student> sortedStudents = system.getStudentsByGpa();
        System.out.println("Students sorted by GPA:");
        for (Student student : sortedStudents) {
            System.out.println(student);
        }
    }
}
```

## Best Practices

1. **Chọn đúng Collection type**:

   - Sử dụng ArrayList cho truy cập nhanh theo index
   - Sử dụng LinkedList cho thao tác thêm/xóa thường xuyên
   - Sử dụng HashSet cho tìm kiếm nhanh
   - Sử dụng TreeSet cho dữ liệu cần sắp xếp

2. **Sử dụng Generics**:

```java
// Tốt
List<String> list = new ArrayList<>();

// Tránh
List list = new ArrayList();
```

3. **Implement equals() và hashCode()** khi sử dụng Set hoặc Map

4. **Sử dụng Iterator** để duyệt an toàn:

```java
Iterator<String> iterator = list.iterator();
while (iterator.hasNext()) {
    String item = iterator.next();
    // Xử lý item
}
```

## Kết luận

Java Collections Framework cung cấp một bộ công cụ mạnh mẽ để làm việc với dữ liệu. Việc hiểu rõ các interface và implementation sẽ giúp bạn chọn đúng cấu trúc dữ liệu cho từng tình huống cụ thể.

Hãy thực hành nhiều để nắm vững các khái niệm này!
