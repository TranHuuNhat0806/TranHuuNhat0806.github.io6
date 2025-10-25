---
title: "Multithreading trong Java - Lập trình đa luồng"
slug: "java-multithreading"
date: "2024-12-28"
tags: ["Java", "Multithreading", "Concurrency", "Threads"]
excerpt: "Tìm hiểu về lập trình đa luồng và xử lý đồng thời trong Java"
author: "Trần Hữu Nhật"
---

# Multithreading trong Java - Lập trình đa luồng

Multithreading cho phép một chương trình Java thực hiện nhiều tác vụ đồng thời, giúp tăng hiệu suất và khả năng phản hồi. Trong bài viết này, chúng ta sẽ tìm hiểu về Thread, Synchronization và các khái niệm quan trọng khác.

## Thread là gì?

Thread là đơn vị nhỏ nhất của việc thực thi trong một chương trình. Một chương trình Java có thể có nhiều thread chạy đồng thời.

### Cách tạo Thread:

#### 1. Extending Thread class:

```java
class MyThread extends Thread {
    private String threadName;

    public MyThread(String name) {
        this.threadName = name;
    }

    @Override
    public void run() {
        for (int i = 0; i < 5; i++) {
            System.out.println(threadName + " is running: " + i);
            try {
                Thread.sleep(1000); // Sleep 1 second
            } catch (InterruptedException e) {
                System.out.println(threadName + " interrupted");
            }
        }
    }
}

// Sử dụng
public class ThreadExample {
    public static void main(String[] args) {
        MyThread thread1 = new MyThread("Thread-1");
        MyThread thread2 = new MyThread("Thread-2");

        thread1.start();
        thread2.start();
    }
}
```

#### 2. Implementing Runnable interface:

```java
class MyRunnable implements Runnable {
    private String threadName;

    public MyRunnable(String name) {
        this.threadName = name;
    }

    @Override
    public void run() {
        for (int i = 0; i < 5; i++) {
            System.out.println(threadName + " is running: " + i);
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                System.out.println(threadName + " interrupted");
            }
        }
    }
}

// Sử dụng
public class RunnableExample {
    public static void main(String[] args) {
        MyRunnable runnable1 = new MyRunnable("Runnable-1");
        MyRunnable runnable2 = new MyRunnable("Runnable-2");

        Thread thread1 = new Thread(runnable1);
        Thread thread2 = new Thread(runnable2);

        thread1.start();
        thread2.start();
    }
}
```

#### 3. Lambda expressions (Java 8+):

```java
public class LambdaThreadExample {
    public static void main(String[] args) {
        // Sử dụng lambda
        Thread thread1 = new Thread(() -> {
            for (int i = 0; i < 5; i++) {
                System.out.println("Lambda Thread: " + i);
                try {
                    Thread.sleep(1000);
                } catch (InterruptedException e) {
                    e.printStackTrace();
                }
            }
        });

        thread1.start();
    }
}
```

## Thread States và Lifecycle

```java
public class ThreadLifecycleExample {
    public static void main(String[] args) {
        Thread thread = new Thread(() -> {
            try {
                System.out.println("Thread is running...");
                Thread.sleep(2000);
                System.out.println("Thread finished");
            } catch (InterruptedException e) {
                System.out.println("Thread interrupted");
            }
        });

        // NEW state
        System.out.println("Thread state: " + thread.getState());

        // Start thread
        thread.start();

        // RUNNABLE state
        System.out.println("Thread state: " + thread.getState());

        try {
            // Wait for thread to complete
            thread.join();
        } catch (InterruptedException e) {
            e.printStackTrace();
        }

        // TERMINATED state
        System.out.println("Thread state: " + thread.getState());
    }
}
```

## Synchronization - Đồng bộ hóa

Khi nhiều thread truy cập cùng một tài nguyên, cần đồng bộ hóa để tránh race condition:

### Synchronized Methods:

```java
class Counter {
    private int count = 0;

    // Synchronized method
    public synchronized void increment() {
        count++;
    }

    public synchronized int getCount() {
        return count;
    }
}

class IncrementThread extends Thread {
    private Counter counter;
    private int increments;

    public IncrementThread(Counter counter, int increments) {
        this.counter = counter;
        this.increments = increments;
    }

    @Override
    public void run() {
        for (int i = 0; i < increments; i++) {
            counter.increment();
        }
    }
}

public class SynchronizationExample {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();

        // Tạo nhiều thread
        IncrementThread thread1 = new IncrementThread(counter, 1000);
        IncrementThread thread2 = new IncrementThread(counter, 1000);

        thread1.start();
        thread2.start();

        // Chờ các thread hoàn thành
        thread1.join();
        thread2.join();

        System.out.println("Final count: " + counter.getCount());
    }
}
```

### Synchronized Blocks:

```java
class BankAccount {
    private double balance;
    private final Object lock = new Object();

    public BankAccount(double initialBalance) {
        this.balance = initialBalance;
    }

    public void deposit(double amount) {
        synchronized (lock) {
            double newBalance = balance + amount;
            // Simulate some processing time
            try {
                Thread.sleep(10);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            balance = newBalance;
        }
    }

    public void withdraw(double amount) {
        synchronized (lock) {
            if (balance >= amount) {
                double newBalance = balance - amount;
                try {
                    Thread.sleep(10);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
                balance = newBalance;
            }
        }
    }

    public double getBalance() {
        synchronized (lock) {
            return balance;
        }
    }
}
```

## Producer-Consumer Pattern

```java
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;

class Producer implements Runnable {
    private BlockingQueue<String> queue;
    private String name;

    public Producer(BlockingQueue<String> queue, String name) {
        this.queue = queue;
        this.name = name;
    }

    @Override
    public void run() {
        try {
            for (int i = 0; i < 5; i++) {
                String item = name + "-item-" + i;
                queue.put(item);
                System.out.println("Produced: " + item);
                Thread.sleep(1000);
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}

class Consumer implements Runnable {
    private BlockingQueue<String> queue;
    private String name;

    public Consumer(BlockingQueue<String> queue, String name) {
        this.queue = queue;
        this.name = name;
    }

    @Override
    public void run() {
        try {
            while (true) {
                String item = queue.take();
                System.out.println(name + " consumed: " + item);
                Thread.sleep(1500);
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}

public class ProducerConsumerExample {
    public static void main(String[] args) {
        BlockingQueue<String> queue = new LinkedBlockingQueue<>(3);

        // Tạo producers
        Thread producer1 = new Thread(new Producer(queue, "Producer1"));
        Thread producer2 = new Thread(new Producer(queue, "Producer2"));

        // Tạo consumers
        Thread consumer1 = new Thread(new Consumer(queue, "Consumer1"));
        Thread consumer2 = new Thread(new Consumer(queue, "Consumer2"));

        // Start all threads
        producer1.start();
        producer2.start();
        consumer1.start();
        consumer2.start();

        // Let them run for a while
        try {
            Thread.sleep(10000);
        } catch (InterruptedException e) {
            e.printStackTrace();
        }

        // Interrupt all threads
        producer1.interrupt();
        producer2.interrupt();
        consumer1.interrupt();
        consumer2.interrupt();
    }
}
```

## ExecutorService - Quản lý Thread Pool

```java
import java.util.concurrent.*;

public class ExecutorServiceExample {
    public static void main(String[] args) {
        // Tạo thread pool
        ExecutorService executor = Executors.newFixedThreadPool(3);

        // Submit tasks
        for (int i = 0; i < 10; i++) {
            final int taskId = i;
            executor.submit(() -> {
                System.out.println("Task " + taskId + " executed by " +
                    Thread.currentThread().getName());
                try {
                    Thread.sleep(1000);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
            });
        }

        // Shutdown executor
        executor.shutdown();

        try {
            // Wait for all tasks to complete
            if (!executor.awaitTermination(60, TimeUnit.SECONDS)) {
                executor.shutdownNow();
            }
        } catch (InterruptedException e) {
            executor.shutdownNow();
        }
    }
}
```

## Ví dụ thực tế: Hệ thống xử lý file

```java
import java.io.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

class FileProcessor {
    private final ExecutorService executor;
    private final AtomicInteger processedFiles;
    private final AtomicInteger totalFiles;

    public FileProcessor(int threadPoolSize) {
        this.executor = Executors.newFixedThreadPool(threadPoolSize);
        this.processedFiles = new AtomicInteger(0);
        this.totalFiles = new AtomicInteger(0);
    }

    public void processFiles(String[] filePaths) {
        totalFiles.set(filePaths.length);

        for (String filePath : filePaths) {
            executor.submit(() -> processFile(filePath));
        }
    }

    private void processFile(String filePath) {
        try {
            File file = new File(filePath);
            if (!file.exists()) {
                System.out.println("File not found: " + filePath);
                return;
            }

            // Simulate file processing
            Thread.sleep(1000);

            int processed = processedFiles.incrementAndGet();
            System.out.println("Processed " + processed + "/" + totalFiles.get() +
                ": " + filePath);

        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            System.out.println("Processing interrupted for: " + filePath);
        }
    }

    public void shutdown() {
        executor.shutdown();
        try {
            if (!executor.awaitTermination(60, TimeUnit.SECONDS)) {
                executor.shutdownNow();
            }
        } catch (InterruptedException e) {
            executor.shutdownNow();
        }
    }

    public int getProcessedCount() {
        return processedFiles.get();
    }
}

public class FileProcessingExample {
    public static void main(String[] args) {
        String[] files = {
            "file1.txt", "file2.txt", "file3.txt",
            "file4.txt", "file5.txt"
        };

        FileProcessor processor = new FileProcessor(3);

        long startTime = System.currentTimeMillis();
        processor.processFiles(files);
        processor.shutdown();
        long endTime = System.currentTimeMillis();

        System.out.println("Processing completed in: " +
            (endTime - startTime) + "ms");
        System.out.println("Total files processed: " +
            processor.getProcessedCount());
    }
}
```

## Thread Safety với Collections

```java
import java.util.concurrent.*;

public class ThreadSafeCollectionsExample {
    public static void main(String[] args) {
        // Thread-safe collections
        ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();
        CopyOnWriteArrayList<String> list = new CopyOnWriteArrayList<>();
        ConcurrentLinkedQueue<String> queue = new ConcurrentLinkedQueue<>();

        // Multiple threads adding to map
        ExecutorService executor = Executors.newFixedThreadPool(5);

        for (int i = 0; i < 10; i++) {
            final int threadId = i;
            executor.submit(() -> {
                for (int j = 0; j < 100; j++) {
                    String key = "thread-" + threadId + "-item-" + j;
                    map.put(key, j);
                    list.add(key);
                    queue.offer(key);
                }
            });
        }

        executor.shutdown();

        try {
            executor.awaitTermination(60, TimeUnit.SECONDS);
        } catch (InterruptedException e) {
            e.printStackTrace();
        }

        System.out.println("Map size: " + map.size());
        System.out.println("List size: " + list.size());
        System.out.println("Queue size: " + queue.size());
    }
}
```

## Best Practices

1. **Sử dụng ExecutorService thay vì tạo Thread trực tiếp**:

```java
// Tốt
ExecutorService executor = Executors.newFixedThreadPool(5);
executor.submit(() -> doWork());

// Tránh
Thread thread = new Thread(() -> doWork());
thread.start();
```

2. **Sử dụng Atomic classes cho counters**:

```java
// Tốt
AtomicInteger counter = new AtomicInteger(0);
counter.incrementAndGet();

// Tránh
int counter = 0;
synchronized(this) {
    counter++;
}
```

3. **Sử dụng ConcurrentHashMap thay vì synchronized HashMap**:

```java
// Tốt
ConcurrentHashMap<String, String> map = new ConcurrentHashMap<>();

// Tránh
Map<String, String> map = Collections.synchronizedMap(new HashMap<>());
```

4. **Luôn shutdown ExecutorService**:

```java
executor.shutdown();
try {
    if (!executor.awaitTermination(60, TimeUnit.SECONDS)) {
        executor.shutdownNow();
    }
} catch (InterruptedException e) {
    executor.shutdownNow();
}
```

## Kết luận

Multithreading là một khái niệm quan trọng trong Java, giúp tăng hiệu suất ứng dụng. Tuy nhiên, cần cẩn thận với synchronization để tránh deadlock và race conditions. Việc sử dụng đúng các công cụ như ExecutorService và thread-safe collections sẽ giúp code an toàn và hiệu quả hơn!
