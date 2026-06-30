# MCQ: Comprehensive Java

```json
[
  {
    "id": "q1",
    "subject": "Comprehensive Java",
    "topic": "Java Fundamentals",
    "question": "Which company originally developed Java and in what year?",
    "options": ["Microsoft, 1990", "Sun Microsystems, 1995", "IBM, 1993", "Oracle, 2000"],
    "answer": 1,
    "explanation": "Java was engineered by Sun Microsystems in 1995 with the goal of creating a write-once, run-anywhere (WORA) object-oriented language."
  },
  {
    "id": "q2",
    "subject": "Comprehensive Java",
    "topic": "Java Fundamentals",
    "question": "What does WORA stand for in Java's philosophy?",
    "options": ["Write Once, Run Anywhere", "Write Only, Read Anywhere", "Web Object Runtime Architecture", "Write Once, Reuse Anywhere"],
    "answer": 0,
    "explanation": "WORA stands for Write Once, Run Anywhere — Java's core promise that compiled bytecode runs on any platform with a JVM."
  },
  {
    "id": "q3",
    "subject": "Comprehensive Java",
    "topic": "Java Architecture",
    "question": "What is the role of the JVM (Java Virtual Machine)?",
    "options": ["It compiles .java files to bytecode", "It provides the runtime environment for executing Java bytecode", "It contains the Java compiler (javac)", "It stores the Java source code"],
    "answer": 1,
    "explanation": "The JVM (Java Virtual Machine) provides the runtime environment for executing Java bytecode. It is platform-dependent with different implementations for different OS."
  },
  {
    "id": "q4",
    "subject": "Comprehensive Java",
    "topic": "Java Architecture",
    "question": "What does the JDK contain that the JRE does not?",
    "options": ["The JVM", "Core class libraries", "Development tools like javac, jdb, and javadoc", "The bytecode executor"],
    "answer": 2,
    "explanation": "The JDK (Java Development Kit) contains the JRE plus development tools like javac (compiler), jdb (debugger), jcmd, and jstat. JRE only has what's needed to run programs."
  },
  {
    "id": "q5",
    "subject": "Comprehensive Java",
    "topic": "Java Architecture",
    "question": "What file extension is produced when javac compiles a .java source file?",
    "options": [".exe", ".bin", ".class", ".jar"],
    "answer": 2,
    "explanation": "The javac compiler compiles .java source files into .class files containing platform-independent bytecode."
  },
  {
    "id": "q6",
    "subject": "Comprehensive Java",
    "topic": "Java Architecture",
    "question": "What is the JIT (Just-In-Time) Compiler's primary role in Java?",
    "options": ["Compile .java files to bytecode", "Convert frequently executed bytecode (hot spots) into native machine code for performance", "Load .class files into memory", "Manage garbage collection"],
    "answer": 1,
    "explanation": "The JIT Compiler detects frequently executed code paths (hot spots) and compiles them into optimized native machine code, enabling near-native performance."
  },
  {
    "id": "q7",
    "subject": "Comprehensive Java",
    "topic": "Java Architecture",
    "question": "The Java ClassLoader is responsible for which step in the JVM execution process?",
    "options": ["Compiling source code", "Dynamically loading .class files into memory and verifying bytecode", "Running garbage collection", "Managing thread scheduling"],
    "answer": 1,
    "explanation": "The JVM ClassLoader subsystem dynamically loads .class files into memory and performs verification — checking format integrity and bytecode safety rules."
  },
  {
    "id": "q8",
    "subject": "Comprehensive Java",
    "topic": "Data Types",
    "question": "How many primitive data types does Java have?",
    "options": ["4", "6", "8", "10"],
    "answer": 2,
    "explanation": "Java has exactly 8 primitive data types: byte, short, int, long, float, double, char, and boolean."
  },
  {
    "id": "q9",
    "subject": "Comprehensive Java",
    "topic": "Data Types",
    "question": "Which Java primitive type is 64 bits wide and used for large integers?",
    "options": ["int", "short", "double", "long"],
    "answer": 3,
    "explanation": "The long primitive type is 64 bits wide with a range of -2^63 to 2^63-1, used for large integer values. It requires an 'L' suffix for literals."
  },
  {
    "id": "q10",
    "subject": "Comprehensive Java",
    "topic": "Data Types",
    "question": "Why should float or double NOT be used for currency calculations in Java?",
    "options": ["They are too slow", "They cannot represent base-10 fractions exactly, causing rounding errors", "They do not support negative values", "They are deprecated"],
    "answer": 1,
    "explanation": "float and double cannot represent base-10 fractions (like 0.1) exactly due to IEEE 754 binary representation, causing rounding errors. Use BigDecimal for financial math."
  },
  {
    "id": "q11",
    "subject": "Comprehensive Java",
    "topic": "Data Types",
    "question": "What is the default value of an int instance variable in Java?",
    "options": ["null", "1", "0", "-1"],
    "answer": 2,
    "explanation": "The default value of an int (and all numeric primitive instance variables) in Java is 0. Boolean defaults to false, and object references default to null."
  },
  {
    "id": "q12",
    "subject": "Comprehensive Java",
    "topic": "Data Types",
    "question": "The char data type in Java is how many bits wide and what encoding does it use?",
    "options": ["8-bit ASCII", "16-bit Unicode", "32-bit UTF-32", "7-bit ASCII"],
    "answer": 1,
    "explanation": "The char type in Java is 16 bits wide and uses Unicode encoding, supporting values from 0 to 65,535."
  },
  {
    "id": "q13",
    "subject": "Comprehensive Java",
    "topic": "Type Casting",
    "question": "Widening (implicit) casting in Java occurs when?",
    "options": ["Converting a larger type to a smaller type", "Converting a smaller type to a larger type automatically without data loss", "Casting between unrelated types", "Converting String to int"],
    "answer": 1,
    "explanation": "Widening conversion automatically converts a smaller type to a larger one (e.g., int to double) without data loss. Java does this implicitly."
  },
  {
    "id": "q14",
    "subject": "Comprehensive Java",
    "topic": "Type Casting",
    "question": "Narrowing (explicit) casting in Java: double d = 1250.45; int i = (int) d; What is the value of i?",
    "options": ["1251", "1250", "1250.45", "Compile error"],
    "answer": 1,
    "explanation": "Narrowing cast from double to int truncates the decimal part. (int) 1250.45 = 1250. The decimal is dropped, not rounded."
  },
  {
    "id": "q15",
    "subject": "Comprehensive Java",
    "topic": "Variables",
    "question": "Local variables in Java must be initialized before use because?",
    "options": ["The JVM cannot allocate memory for them otherwise", "The compiler does not assign default values to local variables", "They are stored on the heap", "They are always static"],
    "answer": 1,
    "explanation": "Unlike instance variables, local variables in Java are NOT given default values by the compiler. Using an uninitialized local variable causes a compile-time error."
  },
  {
    "id": "q16",
    "subject": "Comprehensive Java",
    "topic": "Variables",
    "question": "Where are local variables stored in JVM memory?",
    "options": ["Heap", "Method Area", "Stack frame", "Eden Space"],
    "answer": 2,
    "explanation": "Local variables are allocated on the execution stack frame of the calling method. They are automatically freed when the method returns."
  },
  {
    "id": "q17",
    "subject": "Comprehensive Java",
    "topic": "Operators",
    "question": "What is short-circuit evaluation in Java?",
    "options": ["The JVM skips bytecode verification for performance", "Logical operators && and || stop evaluating right-side expressions when the outcome is already determined", "The JIT compiler removes redundant code", "Automatic type conversion during operations"],
    "answer": 1,
    "explanation": "Short-circuit evaluation: with &&, if the left operand is false, the right is never evaluated. With ||, if the left is true, the right is skipped. This prevents NullPointerExceptions."
  },
  {
    "id": "q18",
    "subject": "Comprehensive Java",
    "topic": "Control Statements",
    "question": "Which Java loop is guaranteed to execute its body at least once?",
    "options": ["for loop", "while loop", "do-while loop", "enhanced for loop"],
    "answer": 2,
    "explanation": "The do-while loop is a post-condition loop — it executes the body first, then checks the condition. The body always runs at least once."
  },
  {
    "id": "q19",
    "subject": "Comprehensive Java",
    "topic": "Control Statements",
    "question": "In Java, the switch statement can evaluate which of the following types?",
    "options": ["Only int and char", "byte, short, char, int, String, and Enums", "Only String and int", "All primitive types including float"],
    "answer": 1,
    "explanation": "Java's switch statement supports byte, short, char, int, String, and Enum types. It cannot evaluate float, double, or long."
  },
  {
    "id": "q20",
    "subject": "Comprehensive Java",
    "topic": "Control Statements",
    "question": "What is the difference between break and continue in Java loops?",
    "options": ["break skips current iteration; continue exits the loop", "break exits the loop entirely; continue skips the current iteration and jumps to the next", "They are identical", "break is for while loops; continue is for for loops"],
    "answer": 1,
    "explanation": "break terminates the inner loop completely. continue skips the rest of the current iteration body and jumps to the next loop evaluation (condition check)."
  },
  {
    "id": "q21",
    "subject": "Comprehensive Java",
    "topic": "Arrays",
    "question": "In Java, arrays are managed on which memory area?",
    "options": ["Stack", "Method Area", "Heap", "Register"],
    "answer": 2,
    "explanation": "In Java, arrays are true objects managed entirely on the heap. The stack holds a reference variable pointing to the array object on the heap."
  },
  {
    "id": "q22",
    "subject": "Comprehensive Java",
    "topic": "Arrays",
    "question": "What happens when you try to access an array index that is out of bounds in Java?",
    "options": ["It returns 0", "It returns null", "It throws ArrayIndexOutOfBoundsException", "It wraps around to the beginning"],
    "answer": 2,
    "explanation": "Accessing an invalid array index throws an ArrayIndexOutOfBoundsException at runtime. Java performs automatic bounds checking."
  },
  {
    "id": "q23",
    "subject": "Comprehensive Java",
    "topic": "OOP - Pillars",
    "question": "Which OOP pillar bundles data (fields) and methods that operate on the data into a single unit?",
    "options": ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"],
    "answer": 2,
    "explanation": "Encapsulation bundles data (fields) and methods into a single unit (class) and restricts direct access to internal state via access modifiers."
  },
  {
    "id": "q24",
    "subject": "Comprehensive Java",
    "topic": "OOP - Pillars",
    "question": "Inheritance in Java is implemented using which keyword?",
    "options": ["implements", "extends", "inherits", "uses"],
    "answer": 1,
    "explanation": "Inheritance in Java is implemented using the extends keyword: class Child extends Parent. A class can extend only one class (single inheritance)."
  },
  {
    "id": "q25",
    "subject": "Comprehensive Java",
    "topic": "OOP - Pillars",
    "question": "Method overriding in Java is an example of which OOP concept?",
    "options": ["Encapsulation", "Abstraction", "Runtime Polymorphism", "Compile-time Polymorphism"],
    "answer": 2,
    "explanation": "Method overriding — where a subclass provides a specific implementation of a method already defined in its parent class — is runtime (dynamic) polymorphism."
  },
  {
    "id": "q26",
    "subject": "Comprehensive Java",
    "topic": "OOP - Pillars",
    "question": "Method overloading in Java is an example of which type of polymorphism?",
    "options": ["Runtime Polymorphism", "Compile-time Polymorphism", "Interface Polymorphism", "Dynamic Dispatch"],
    "answer": 1,
    "explanation": "Method overloading — multiple methods with the same name but different parameters — is resolved at compile time, making it compile-time (static) polymorphism."
  },
  {
    "id": "q27",
    "subject": "Comprehensive Java",
    "topic": "OOP - Classes",
    "question": "What is an abstract class in Java?",
    "options": ["A class with no methods", "A class that cannot be instantiated and may have abstract methods without implementation", "A class with only static methods", "A class that implements all interface methods"],
    "answer": 1,
    "explanation": "An abstract class cannot be instantiated directly. It may contain abstract methods (with no body) that subclasses must implement, and non-abstract methods."
  },
  {
    "id": "q28",
    "subject": "Comprehensive Java",
    "topic": "OOP - Interfaces",
    "question": "What is the key difference between an abstract class and an interface in Java?",
    "options": ["Interfaces can have constructors; abstract classes cannot", "A class can implement multiple interfaces but extend only one abstract class", "Abstract classes cannot have concrete methods", "Interfaces can have instance variables"],
    "answer": 1,
    "explanation": "Java supports multiple interface implementation but only single class inheritance. A class can implement multiple interfaces but extend only one class (abstract or concrete)."
  },
  {
    "id": "q29",
    "subject": "Comprehensive Java",
    "topic": "OOP - Interfaces",
    "question": "In Java 8+, which new feature was added to interfaces?",
    "options": ["Constructors", "Instance variables", "Default methods with implementation", "Abstract fields"],
    "answer": 2,
    "explanation": "Java 8 introduced default methods in interfaces — methods with a body marked with the default keyword, providing backward-compatible interface evolution."
  },
  {
    "id": "q30",
    "subject": "Comprehensive Java",
    "topic": "OOP - Classes",
    "question": "The final keyword applied to a class means?",
    "options": ["The class has no methods", "The class cannot be subclassed (inherited from)", "All methods in the class are static", "The class is abstract"],
    "answer": 1,
    "explanation": "A final class cannot be subclassed/inherited. Example: the String class in Java is final, preventing modification through inheritance."
  },
  {
    "id": "q31",
    "subject": "Comprehensive Java",
    "topic": "Exception Handling",
    "question": "Which class is the root of Java's exception hierarchy?",
    "options": ["Exception", "Error", "Throwable", "RuntimeException"],
    "answer": 2,
    "explanation": "Throwable is the root of Java's exception hierarchy. It has two main subclasses: Exception (recoverable) and Error (typically unrecoverable JVM errors)."
  },
  {
    "id": "q32",
    "subject": "Comprehensive Java",
    "topic": "Exception Handling",
    "question": "NullPointerException and ArrayIndexOutOfBoundsException are examples of which type?",
    "options": ["Checked Exceptions", "Errors", "Unchecked Exceptions (RuntimeException)", "IOException"],
    "answer": 2,
    "explanation": "NullPointerException and ArrayIndexOutOfBoundsException are unchecked exceptions (RuntimeException subclasses). They do not need to be declared or explicitly caught."
  },
  {
    "id": "q33",
    "subject": "Comprehensive Java",
    "topic": "Exception Handling",
    "question": "IOException is which type of exception and what must the caller do?",
    "options": ["Unchecked; can be ignored", "Checked; must be caught or declared with throws", "Error; cannot be handled", "RuntimeException; optional to handle"],
    "answer": 1,
    "explanation": "IOException is a checked exception. Methods that might throw it must either handle it with try-catch or declare it in the method signature using throws."
  },
  {
    "id": "q34",
    "subject": "Comprehensive Java",
    "topic": "Exception Handling",
    "question": "What is the purpose of the finally block in Java?",
    "options": ["It executes only when no exception occurs", "It always executes after try/catch, regardless of whether an exception occurred, typically for cleanup", "It re-throws the exception", "It replaces the catch block"],
    "answer": 1,
    "explanation": "The finally block always executes after try/catch, whether or not an exception occurred. It is used for resource cleanup (closing files, connections, etc.)."
  },
  {
    "id": "q35",
    "subject": "Comprehensive Java",
    "topic": "Exception Handling",
    "question": "Try-with-resources in Java automatically closes resources that implement which interface?",
    "options": ["Closeable", "AutoCloseable", "Serializable", "Runnable"],
    "answer": 1,
    "explanation": "Try-with-resources automatically closes resources that implement the AutoCloseable (or Closeable) interface, calling close() at the end of the try block."
  },
  {
    "id": "q36",
    "subject": "Comprehensive Java",
    "topic": "Collections",
    "question": "Which Java collection maintains insertion order and allows duplicate elements?",
    "options": ["HashSet", "TreeSet", "ArrayList", "HashMap"],
    "answer": 2,
    "explanation": "ArrayList maintains insertion order and allows duplicate elements. It is backed by a dynamic array that grows as elements are added."
  },
  {
    "id": "q37",
    "subject": "Comprehensive Java",
    "topic": "Collections",
    "question": "Which Java collection does NOT allow duplicate elements and makes no ordering guarantee?",
    "options": ["ArrayList", "LinkedList", "HashSet", "TreeSet"],
    "answer": 2,
    "explanation": "HashSet does not allow duplicate elements and makes no guarantee about ordering. TreeSet is ordered; ArrayList and LinkedList allow duplicates."
  },
  {
    "id": "q38",
    "subject": "Comprehensive Java",
    "topic": "Collections",
    "question": "What is the time complexity of ArrayList.get(index)?",
    "options": ["O(n)", "O(log n)", "O(1)", "O(n^2)"],
    "answer": 2,
    "explanation": "ArrayList.get(index) has O(1) time complexity because it directly accesses the underlying array by index. LinkedList.get(index) is O(n) because it must traverse."
  },
  {
    "id": "q39",
    "subject": "Comprehensive Java",
    "topic": "Collections",
    "question": "In Java's HashMap, what is the TREEIFY_THRESHOLD that triggers bucket conversion from a linked list to a Red-Black Tree?",
    "options": ["4", "8", "16", "32"],
    "answer": 1,
    "explanation": "If a single bucket's collision list grows beyond 8 elements (TREEIFY_THRESHOLD) and the map capacity is at least 64, Java 8+ converts that bucket to a Red-Black Tree."
  },
  {
    "id": "q40",
    "subject": "Comprehensive Java",
    "topic": "Collections",
    "question": "Which Map implementation in Java maintains keys in their natural sorted order?",
    "options": ["HashMap", "LinkedHashMap", "Hashtable", "TreeMap"],
    "answer": 3,
    "explanation": "TreeMap maintains keys in their natural sorted order (or a custom Comparator order). HashMap has no order; LinkedHashMap maintains insertion order."
  },
  {
    "id": "q41",
    "subject": "Comprehensive Java",
    "topic": "Collections",
    "question": "Why should equals() and hashCode() always be overridden together in Java?",
    "options": ["It is a compiler requirement", "If two objects are equal by equals(), they must have the same hashCode() for HashMap/HashSet to work correctly", "They are always called together by the JVM", "For performance optimization only"],
    "answer": 1,
    "explanation": "HashMap and HashSet use hashCode() first to find the bucket, then equals() to confirm equality. If they are inconsistent, collections will not work correctly."
  },
  {
    "id": "q42",
    "subject": "Comprehensive Java",
    "topic": "Generics",
    "question": "What is the main benefit of Java Generics?",
    "options": ["Faster execution", "Type safety at compile time, eliminating the need for explicit casting and reducing ClassCastException at runtime", "Allows storing multiple types in one variable", "Enables dynamic typing"],
    "answer": 1,
    "explanation": "Generics provide compile-time type safety, catching type mismatches at compile time rather than runtime, eliminating unchecked casts and ClassCastException."
  },
  {
    "id": "q43",
    "subject": "Comprehensive Java",
    "topic": "Generics",
    "question": "What does the wildcard ? super T mean in Java Generics?",
    "options": ["Any type that is a subtype of T", "Any type that is T or a supertype of T", "Any type that extends T", "Only the type T"],
    "answer": 1,
    "explanation": "? super T is a lower-bounded wildcard — it accepts T or any class that is a superclass of T. Used with write operations (PECS: Producer extends, Consumer super)."
  },
  {
    "id": "q44",
    "subject": "Comprehensive Java",
    "topic": "Functional Programming",
    "question": "What is a Lambda expression in Java 8?",
    "options": ["A type of constructor", "A concise way to represent an anonymous function that can be passed as an argument", "A new loop construct", "A replacement for generics"],
    "answer": 1,
    "explanation": "Lambda expressions in Java 8 provide a concise syntax for implementing functional interfaces (interfaces with a single abstract method) as anonymous functions."
  },
  {
    "id": "q45",
    "subject": "Comprehensive Java",
    "topic": "Functional Programming",
    "question": "Which Java 8 interface represents an operation that takes no arguments and returns no result?",
    "options": ["Supplier<T>", "Consumer<T>", "Runnable", "Function<T,R>"],
    "answer": 2,
    "explanation": "Runnable represents an operation that takes no arguments and returns no result: () -> { ... }. It is used for thread tasks and lambda actions without input/output."
  },
  {
    "id": "q46",
    "subject": "Comprehensive Java",
    "topic": "Functional Programming",
    "question": "What does the Stream API's filter() operation do?",
    "options": ["Transforms each element", "Sorts the stream", "Selects elements that match a given Predicate condition", "Reduces the stream to a single value"],
    "answer": 2,
    "explanation": "filter() is an intermediate Stream operation that takes a Predicate and returns a new stream containing only elements that satisfy the condition."
  },
  {
    "id": "q47",
    "subject": "Comprehensive Java",
    "topic": "Functional Programming",
    "question": "Which Stream operation is a terminal operation that produces a result?",
    "options": ["filter()", "map()", "flatMap()", "collect()"],
    "answer": 3,
    "explanation": "collect() is a terminal operation that triggers stream processing and gathers results into a collection (List, Set, Map). filter(), map(), and flatMap() are intermediate (lazy)."
  },
  {
    "id": "q48",
    "subject": "Comprehensive Java",
    "topic": "Multithreading",
    "question": "What is the recommended way to implement a thread in Java (instead of extending Thread)?",
    "options": ["Extending Runnable class", "Implementing the Runnable interface", "Implementing the Thread interface", "Extending Object class"],
    "answer": 1,
    "explanation": "Implementing the Runnable interface is recommended over extending Thread because it keeps code decoupled and avoids consuming the single class inheritance slot."
  },
  {
    "id": "q49",
    "subject": "Comprehensive Java",
    "topic": "Multithreading",
    "question": "What does the synchronized keyword do in Java?",
    "options": ["Makes variables final", "Acts as a mutex lock — only one thread can execute the synchronized block at a time", "Creates a new thread", "Marks a method as atomic"],
    "answer": 1,
    "explanation": "synchronized acts as an exclusive mutual exclusion (mutex) lock. A thread must acquire the object's monitor lock before entering the synchronized block, forcing others to wait."
  },
  {
    "id": "q50",
    "subject": "Comprehensive Java",
    "topic": "Multithreading",
    "question": "What is a deadlock in Java multithreading?",
    "options": ["A thread that runs forever", "Two or more threads stuck waiting for locks held by each other, causing an execution freeze", "A thread with no code to execute", "An exception thrown by the thread scheduler"],
    "answer": 1,
    "explanation": "A deadlock occurs when two or more threads are in circular dependency, each waiting for a lock the other holds. Thread 1 waits for Lock B; Thread 2 waits for Lock A — complete freeze."
  },
  {
    "id": "q51",
    "subject": "Comprehensive Java",
    "topic": "Multithreading",
    "question": "Which thread state indicates a thread that has been created but start() has not been called yet?",
    "options": ["Runnable", "Blocked", "New", "Terminated"],
    "answer": 2,
    "explanation": "The New state is the initial state when a Thread object has been created with new Thread() but start() has not yet been called."
  },
  {
    "id": "q52",
    "subject": "Comprehensive Java",
    "topic": "Multithreading",
    "question": "What is a race condition in Java?",
    "options": ["Two threads finishing at exactly the same time", "When two threads compete to access/modify shared data without synchronization, causing unpredictable results", "A thread running at maximum CPU speed", "When threads are waiting in a queue"],
    "answer": 1,
    "explanation": "A race condition occurs when multiple threads read and write shared data concurrently without synchronization, producing unpredictable and incorrect results."
  },
  {
    "id": "q53",
    "subject": "Comprehensive Java",
    "topic": "File Handling",
    "question": "Which Java stream type is used for reading and writing raw binary data (images, compiled files)?",
    "options": ["Character Streams (FileReader/FileWriter)", "Byte Streams (FileInputStream/FileOutputStream)", "ObjectStream", "PrintWriter"],
    "answer": 1,
    "explanation": "Byte Streams (FileInputStream/FileOutputStream) read and write raw 8-bit bytes, making them ideal for binary files like images, compiled classes, or zipped data."
  },
  {
    "id": "q54",
    "subject": "Comprehensive Java",
    "topic": "File Handling",
    "question": "What advantage does wrapping a FileReader in a BufferedReader provide?",
    "options": ["It adds encryption", "It automatically closes the file", "It reduces expensive disk I/O by reading data in larger chunks into an internal 8KB buffer", "It converts binary to text"],
    "answer": 2,
    "explanation": "BufferedReader sets up an internal 8KB memory buffer, fetching data in large chunks from disk, dramatically reducing the number of costly system calls."
  },
  {
    "id": "q55",
    "subject": "Comprehensive Java",
    "topic": "Access Modifiers",
    "question": "Which Java access modifier makes a member accessible only within the same class?",
    "options": ["protected", "default (package-private)", "public", "private"],
    "answer": 3,
    "explanation": "private restricts access to only within the declaring class itself. It is the most restrictive access modifier in Java."
  },
  {
    "id": "q56",
    "subject": "Comprehensive Java",
    "topic": "Access Modifiers",
    "question": "Which access modifier allows access from within the package AND from subclasses in different packages?",
    "options": ["private", "default", "protected", "public"],
    "answer": 2,
    "explanation": "protected allows access within the same package AND from subclasses in different packages. It is more permissive than default but more restrictive than public."
  },
  {
    "id": "q57",
    "subject": "Comprehensive Java",
    "topic": "JDBC",
    "question": "What does JDBC stand for?",
    "options": ["Java Data Bridge Connector", "Java Database Connectivity", "Java Distributed Base Classes", "Java Data Binding Component"],
    "answer": 1,
    "explanation": "JDBC stands for Java Database Connectivity — an industry-standard API that allows Java applications to communicate with SQL relational databases."
  },
  {
    "id": "q58",
    "subject": "Comprehensive Java",
    "topic": "JDBC",
    "question": "What is the most common and portable JDBC driver type?",
    "options": ["Type 1 – JDBC-ODBC Bridge", "Type 2 – Native API Driver", "Type 3 – Network Protocol Driver", "Type 4 – Pure Java / Thin Driver"],
    "answer": 3,
    "explanation": "Type 4 (Pure Java / Thin Driver) converts JDBC calls directly to the database's native network protocol. It runs entirely in Java without native OS libraries, making it highly portable."
  },
  {
    "id": "q59",
    "subject": "Comprehensive Java",
    "topic": "JDBC",
    "question": "Why is PreparedStatement preferred over Statement in JDBC?",
    "options": ["It is faster for one-time queries", "It pre-compiles SQL and safely binds parameters, preventing SQL Injection and improving repeated query performance", "It does not require a database connection", "It automatically commits transactions"],
    "answer": 1,
    "explanation": "PreparedStatement pre-compiles the SQL query structure and binds user inputs as data (not code), blocking SQL injection attacks and improving performance for repeated queries."
  },
  {
    "id": "q60",
    "subject": "Comprehensive Java",
    "topic": "JDBC",
    "question": "What does ResultSet.next() do in JDBC?",
    "options": ["Closes the ResultSet", "Moves the cursor to the next row; returns true if a row exists, false if not", "Executes the SQL query", "Opens a new connection"],
    "answer": 1,
    "explanation": "ResultSet.next() moves the cursor to the next row in the result set and returns true if a row was found, false when all rows have been processed."
  },
  {
    "id": "q61",
    "subject": "Comprehensive Java",
    "topic": "Memory Management",
    "question": "Where are Java objects stored in JVM memory?",
    "options": ["Stack", "Method Area", "Heap", "Program Counter Register"],
    "answer": 2,
    "explanation": "All Java objects are stored on the Heap — a global memory space shared by all threads. The stack holds references (pointers) to heap objects."
  },
  {
    "id": "q62",
    "subject": "Comprehensive Java",
    "topic": "Memory Management",
    "question": "What algorithm does Java's Garbage Collector use to determine if an object is eligible for collection?",
    "options": ["Reference Counting", "Reachability Analysis from GC roots", "Age-based tracking only", "Random selection"],
    "answer": 1,
    "explanation": "Java GC uses Reachability Analysis — if an object cannot be reached by traversing references from a GC root (live thread, static field, etc.), it is eligible for collection."
  },
  {
    "id": "q63",
    "subject": "Comprehensive Java",
    "topic": "Memory Management",
    "question": "In Java's Generational Heap, where are new objects first created?",
    "options": ["Old Generation (Tenured Space)", "S0 (Survivor Space 0)", "Eden Space (Young Generation)", "Method Area"],
    "answer": 2,
    "explanation": "New objects are created in the Eden Space of the Young Generation. Minor GCs frequently clean Eden, promoting surviving objects to Survivor spaces (S0, S1)."
  },
  {
    "id": "q64",
    "subject": "Comprehensive Java",
    "topic": "Memory Management",
    "question": "Why is the finalize() method deprecated in modern Java?",
    "options": ["It cannot access object fields", "Its execution timing is unpredictable and it causes performance bottlenecks", "It was replaced by destructor()", "It only works with primitive types"],
    "answer": 1,
    "explanation": "finalize() is deprecated because the GC calls it at an unpredictable time, causing performance issues. Use AutoCloseable with try-with-resources for deterministic cleanup."
  },
  {
    "id": "q65",
    "subject": "Comprehensive Java",
    "topic": "Java Fundamentals",
    "question": "Which OOP principle does the 'this' keyword in Java refer to?",
    "options": ["The parent class instance", "The current object instance", "The class definition", "The static context"],
    "answer": 1,
    "explanation": "The 'this' keyword in Java refers to the current object instance. It is used to differentiate instance variables from local variables when they share the same name."
  },
  {
    "id": "q66",
    "subject": "Comprehensive Java",
    "topic": "OOP - Classes",
    "question": "What is a constructor in Java?",
    "options": ["A method that destroys an object", "A special method called automatically when an object is created to initialize it", "A static method of the class", "A method that must be called explicitly to set up an object"],
    "answer": 1,
    "explanation": "A constructor is a special method with the same name as the class and no return type. It is called automatically when new is used to create an object."
  },
  {
    "id": "q67",
    "subject": "Comprehensive Java",
    "topic": "OOP - Classes",
    "question": "What is the purpose of the static keyword in Java?",
    "options": ["Makes the variable immutable", "Makes the member belong to the class itself (not to any particular instance)", "Makes the method synchronized", "Makes the class final"],
    "answer": 1,
    "explanation": "static makes a field or method belong to the class definition itself rather than to any particular object instance. There is only one copy shared by all instances."
  },
  {
    "id": "q68",
    "subject": "Comprehensive Java",
    "topic": "Functional Programming",
    "question": "What is an Optional in Java 8?",
    "options": ["A new primitive type", "A container that may or may not contain a non-null value, helping avoid NullPointerExceptions", "An alternative to ArrayList", "A thread-safe collection"],
    "answer": 1,
    "explanation": "Optional<T> is a container object that may or may not hold a value. It forces explicit handling of the 'no value' case, helping eliminate NullPointerExceptions."
  },
  {
    "id": "q69",
    "subject": "Comprehensive Java",
    "topic": "Collections",
    "question": "What is the initial default capacity of a Java ArrayList?",
    "options": ["4", "8", "10", "16"],
    "answer": 2,
    "explanation": "The default initial capacity of a Java ArrayList is 10. It grows by 50% (newCapacity = oldCapacity * 3/2 + 1) when the internal array is full."
  },
  {
    "id": "q70",
    "subject": "Comprehensive Java",
    "topic": "Collections",
    "question": "Which Java collection is backed by a doubly-linked list and provides O(1) insertions at both ends?",
    "options": ["ArrayList", "ArrayDeque", "LinkedList", "Stack"],
    "answer": 2,
    "explanation": "LinkedList is backed by a doubly-linked list. It provides O(1) time complexity for insertions and deletions at the head and tail."
  },
  {
    "id": "q71",
    "subject": "Comprehensive Java",
    "topic": "Exception Handling",
    "question": "Can a single catch block catch multiple exception types in Java 7+?",
    "options": ["No, only one exception per catch", "Yes, using the pipe (|) operator: catch (IOException | SQLException e)", "Yes, but only for RuntimeExceptions", "No, you must use separate catch blocks"],
    "answer": 1,
    "explanation": "Java 7+ introduced multi-catch: catch (IOException | SQLException e) — a single catch block can handle multiple exception types, reducing code duplication."
  },
  {
    "id": "q72",
    "subject": "Comprehensive Java",
    "topic": "Java Architecture",
    "question": "What is an Abstract Syntax Tree (AST) in the Java compilation process?",
    "options": ["The bytecode representation of the program", "A tree-structured representation of the source code built by javac during compilation", "The JVM execution plan", "The class file format"],
    "answer": 1,
    "explanation": "During compilation, javac builds an Abstract Syntax Tree (AST) — a tree representation of the program's syntactic structure — as an intermediate step before generating bytecode."
  },
  {
    "id": "q73",
    "subject": "Comprehensive Java",
    "topic": "Multithreading",
    "question": "What is the volatile keyword used for in Java multithreading?",
    "options": ["Prevents the variable from being modified", "Ensures all threads read the variable directly from main memory, not from CPU cache", "Makes the variable thread-local", "Acts as a lock"],
    "answer": 1,
    "explanation": "volatile guarantees visibility — it ensures all threads see the most up-to-date value of a variable by reading it from main memory instead of the CPU's local cache."
  },
  {
    "id": "q74",
    "subject": "Comprehensive Java",
    "topic": "Data Types",
    "question": "What is Java's byte data type range?",
    "options": ["0 to 255", "-128 to 127", "-256 to 255", "0 to 127"],
    "answer": 1,
    "explanation": "Java's byte is an 8-bit signed integer with a range of -128 to 127. It is used to save memory when storing small integer values."
  },
  {
    "id": "q75",
    "subject": "Comprehensive Java",
    "topic": "OOP - Pillars",
    "question": "What is abstraction in Java OOP?",
    "options": ["Hiding internal implementation details and exposing only the essential interface to the user", "Combining data and methods into one class", "Creating multiple methods with the same name", "Inheriting behavior from a parent class"],
    "answer": 0,
    "explanation": "Abstraction hides internal implementation complexity and exposes only the essential features. It is achieved in Java through abstract classes and interfaces."
  },
  {
    "id": "q76",
    "subject": "Comprehensive Java",
    "topic": "Functional Programming",
    "question": "A Predicate<T> functional interface in Java represents a function that?",
    "options": ["Takes T and returns T", "Takes no arguments and returns T", "Takes T and returns a boolean", "Takes two arguments and returns a result"],
    "answer": 2,
    "explanation": "Predicate<T> represents a function that takes an argument of type T and returns a boolean. It is used primarily with filter() in Stream operations."
  },
  {
    "id": "q77",
    "subject": "Comprehensive Java",
    "topic": "Functional Programming",
    "question": "What does Stream.map() do?",
    "options": ["Filters elements based on a condition", "Transforms each element of the stream using a given Function, returning a new stream", "Collects results into a List", "Reduces the stream to a single value"],
    "answer": 1,
    "explanation": "map() is an intermediate operation that applies a Function to each element, transforming it to a new value and returning a stream of the transformed elements."
  },
  {
    "id": "q78",
    "subject": "Comprehensive Java",
    "topic": "Java Architecture",
    "question": "Which JVM memory area stores class-level metadata, static variables, and method bytecode?",
    "options": ["Heap", "Stack", "Method Area (Metaspace)", "Eden Space"],
    "answer": 2,
    "explanation": "The Method Area (called Metaspace in Java 8+) stores class-level metadata including class structure, static variables, method bytecode, and the constant pool."
  },
  {
    "id": "q79",
    "subject": "Comprehensive Java",
    "topic": "Collections",
    "question": "How does HashMap handle a collision (two keys hashing to the same bucket)?",
    "options": ["Overwrites the existing entry", "Doubles the array size immediately", "Stores entries as a linked list (or Red-Black Tree) within that bucket", "Rejects the second entry"],
    "answer": 2,
    "explanation": "HashMap resolves collisions by storing entries as a linked list within the bucket. In Java 8+, if the list exceeds 8 entries, it converts to a Red-Black Tree for O(log n) lookup."
  },
  {
    "id": "q80",
    "subject": "Comprehensive Java",
    "topic": "Multithreading",
    "question": "What is the ExecutorService in Java used for?",
    "options": ["File I/O management", "Managing a pool of threads for concurrent task execution without manually managing Thread lifecycle", "Database connection pooling", "Memory garbage collection"],
    "answer": 1,
    "explanation": "ExecutorService manages a thread pool, abstracting away manual Thread creation and lifecycle management. You submit Runnable or Callable tasks for pool threads to execute."
  },
  {
    "id": "q81",
    "subject": "Comprehensive Java",
    "topic": "OOP - Interfaces",
    "question": "A @FunctionalInterface annotation in Java 8 ensures that?",
    "options": ["The interface has multiple abstract methods", "The interface has exactly one abstract method, making it usable as a lambda target", "The interface is thread-safe", "The interface cannot be implemented by a class"],
    "answer": 1,
    "explanation": "@FunctionalInterface ensures the interface has exactly one abstract method (SAM — Single Abstract Method). This allows the interface to be used as a lambda expression target."
  },
  {
    "id": "q82",
    "subject": "Comprehensive Java",
    "topic": "Java Fundamentals",
    "question": "Which Java keyword prevents a variable from being reassigned after its initial assignment?",
    "options": ["static", "volatile", "final", "transient"],
    "answer": 2,
    "explanation": "final applied to a variable means it can only be assigned once. For objects, the reference is final (cannot point elsewhere), but the object's internal state can still change."
  },
  {
    "id": "q83",
    "subject": "Comprehensive Java",
    "topic": "Java Fundamentals",
    "question": "The transient keyword in Java is used for?",
    "options": ["Making a variable thread-safe", "Marking a field to be excluded from object serialization", "Making a method execute only once", "Marking a class as temporary"],
    "answer": 1,
    "explanation": "transient marks instance fields that should be excluded from serialization. When the object is serialized, transient fields are skipped and get their default values on deserialization."
  },
  {
    "id": "q84",
    "subject": "Comprehensive Java",
    "topic": "OOP - Classes",
    "question": "What does the super keyword do in Java?",
    "options": ["Calls the current class method", "References the parent (superclass) class — its constructor or methods", "Makes a method abstract", "Creates a new thread"],
    "answer": 1,
    "explanation": "super is used to reference the parent class — super() calls the parent constructor, and super.method() calls the parent class's version of an overridden method."
  },
  {
    "id": "q85",
    "subject": "Comprehensive Java",
    "topic": "Collections",
    "question": "Which Java 8 method allows iterating over a collection with a lambda instead of an explicit loop?",
    "options": ["forEach()", "stream()", "map()", "filter()"],
    "answer": 0,
    "explanation": "forEach() on Iterable (implemented by all collections) accepts a Consumer lambda and applies it to each element, replacing explicit for-each loops."
  },
  {
    "id": "q86",
    "subject": "Comprehensive Java",
    "topic": "JDBC",
    "question": "What is SQL injection and how does PreparedStatement prevent it?",
    "options": ["A performance issue; PreparedStatement caches queries", "Malicious SQL embedded in user input; PreparedStatement binds inputs as data not code, blocking execution of injected SQL", "A connection timeout issue; PreparedStatement has longer timeout", "A type casting issue; PreparedStatement auto-converts types"],
    "answer": 1,
    "explanation": "SQL injection embeds malicious SQL in user input. PreparedStatement pre-compiles the SQL structure and binds user inputs as safe data parameters, not executable SQL code."
  },
  {
    "id": "q87",
    "subject": "Comprehensive Java",
    "topic": "Java Architecture",
    "question": "What does a StackOverflowError in Java typically indicate?",
    "options": ["The heap is out of memory", "Too many objects created simultaneously", "Infinite or excessively deep recursion has exhausted the call stack", "A thread deadlock"],
    "answer": 2,
    "explanation": "StackOverflowError occurs when infinite or excessively deep recursion fills up the thread's call stack. Each method call adds a new stack frame; with no base case, the stack overflows."
  },
  {
    "id": "q88",
    "subject": "Comprehensive Java",
    "topic": "Memory Management",
    "question": "What causes an OutOfMemoryError: Java heap space?",
    "options": ["Stack exhaustion", "Too many threads created", "The JVM heap is full — all objects cannot be allocated because there is no more heap space, even after GC", "Stack overflow"],
    "answer": 2,
    "explanation": "OutOfMemoryError: Java heap space occurs when the JVM cannot allocate a new object because the heap is full and GC cannot reclaim enough space. Often caused by memory leaks."
  },
  {
    "id": "q89",
    "subject": "Comprehensive Java",
    "topic": "Functional Programming",
    "question": "What does Stream.reduce() do?",
    "options": ["Filters elements", "Reduces the stream to a single value by repeatedly applying a BinaryOperator", "Transforms each element", "Sorts the stream"],
    "answer": 1,
    "explanation": "reduce() is a terminal operation that combines stream elements into a single result by repeatedly applying a BinaryOperator (e.g., summing all numbers)."
  },
  {
    "id": "q90",
    "subject": "Comprehensive Java",
    "topic": "Multithreading",
    "question": "What is the ConcurrentHashMap in Java used for?",
    "options": ["Ordered map with synchronization", "A thread-safe map that allows concurrent reads and segmented writes without locking the entire map", "A replacement for HashMap in single-threaded environments", "A map that automatically sorts keys"],
    "answer": 1,
    "explanation": "ConcurrentHashMap is a thread-safe alternative to HashMap that uses segment-level locking (Java 7) or CAS operations (Java 8+) for high-concurrency performance."
  },
  {
    "id": "q91",
    "subject": "Comprehensive Java",
    "topic": "Java Fundamentals",
    "question": "The instanceof keyword in Java is used to?",
    "options": ["Create a new instance", "Check if an object is an instance of a particular class or implements an interface", "Compare two objects for equality", "Cast an object to another type"],
    "answer": 1,
    "explanation": "instanceof checks if an object is an instance of a specified class or interface, returning a boolean. Used before casting to avoid ClassCastException."
  },
  {
    "id": "q92",
    "subject": "Comprehensive Java",
    "topic": "OOP - Classes",
    "question": "What is method hiding in Java?",
    "options": ["Making a method private", "When a subclass defines a static method with the same signature as a static method in the parent class", "Overriding an instance method", "Using protected access"],
    "answer": 1,
    "explanation": "Method hiding occurs when a subclass defines a static method with the same name/signature as a static method in the parent class. Unlike overriding, which method is called depends on the reference type."
  },
  {
    "id": "q93",
    "subject": "Comprehensive Java",
    "topic": "Functional Programming",
    "question": "What does the :: operator (method reference) do in Java 8?",
    "options": ["Creates a new object", "Provides a shorthand for lambda expressions that simply call an existing method", "Compares two objects", "Declares a static method"],
    "answer": 1,
    "explanation": "The :: operator creates a method reference — a shorter syntax for lambdas that delegate to an existing method. Example: System.out::println instead of s -> System.out.println(s)."
  },
  {
    "id": "q94",
    "subject": "Comprehensive Java",
    "topic": "Collections",
    "question": "What is the difference between Comparable and Comparator in Java?",
    "options": ["Comparable is for sorting; Comparator is for searching", "Comparable defines natural ordering within the class; Comparator defines external custom ordering", "They are identical interfaces", "Comparable is newer; Comparator is deprecated"],
    "answer": 1,
    "explanation": "Comparable defines natural ordering via compareTo() implemented by the class itself. Comparator defines external custom ordering via compare() without modifying the class."
  },
  {
    "id": "q95",
    "subject": "Comprehensive Java",
    "topic": "Java Fundamentals",
    "question": "What is autoboxing in Java?",
    "options": ["Automatic memory management", "Automatic conversion between primitive types and their wrapper class objects (int ↔ Integer)", "Automatic casting between parent and child classes", "Automatic exception handling"],
    "answer": 1,
    "explanation": "Autoboxing is Java's automatic conversion of a primitive type (int, double, etc.) to its corresponding wrapper class (Integer, Double, etc.) and vice versa (unboxing)."
  },
  {
    "id": "q96",
    "subject": "Comprehensive Java",
    "topic": "Multithreading",
    "question": "Which Java class provides atomic operations on a single variable without synchronization overhead?",
    "options": ["synchronized int", "volatile int", "AtomicInteger", "ThreadLocal<Integer>"],
    "answer": 2,
    "explanation": "AtomicInteger (and other Atomic classes) provides atomic operations (compareAndSet, incrementAndGet) using CPU-level CAS (Compare-And-Swap) without explicit synchronization."
  },
  {
    "id": "q97",
    "subject": "Comprehensive Java",
    "topic": "File Handling",
    "question": "What is the purpose of the Serializable interface in Java?",
    "options": ["To allow threading", "To mark a class so its objects can be converted to a byte stream for storage or network transmission", "To make a class thread-safe", "To allow a class to be used as a generic type"],
    "answer": 1,
    "explanation": "Serializable is a marker interface that enables Java objects to be serialized — converted to a byte stream for saving to disk or transmitting over a network."
  },
  {
    "id": "q98",
    "subject": "Comprehensive Java",
    "topic": "Java Fundamentals",
    "question": "In Java, what is the difference between == and equals() for String comparison?",
    "options": ["They are identical for Strings", "== compares reference (memory addresses); equals() compares the actual character content", "== compares content; equals() compares references", "equals() is only for primitive comparison"],
    "answer": 1,
    "explanation": "== checks if two String references point to the same object in memory. equals() compares the actual character content. Always use equals() for String value comparison."
  },
  {
    "id": "q99",
    "subject": "Comprehensive Java",
    "topic": "Collections",
    "question": "What does Collections.unmodifiableList() return?",
    "options": ["A sorted version of the list", "An empty list", "A read-only view of the list — any attempt to modify it throws UnsupportedOperationException", "A thread-safe copy of the list"],
    "answer": 2,
    "explanation": "Collections.unmodifiableList() wraps a list in a read-only view. Any mutation attempt (add, remove, set) throws UnsupportedOperationException at runtime."
  },
  {
    "id": "q100",
    "subject": "Comprehensive Java",
    "topic": "Java Architecture",
    "question": "Java's platform independence is achieved because?",
    "options": ["Java code directly compiles to native machine code", "Java compiles to bytecode (.class files) which any JVM on any OS can execute", "Java runs only on Linux and Windows", "Java uses OS-specific libraries exclusively"],
    "answer": 1,
    "explanation": "Java compiles source code to platform-independent bytecode (.class files). Any system with a JVM (which is platform-specific) can execute the same bytecode — achieving WORA."
  }
]
```
