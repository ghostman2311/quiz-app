# MCQ: Java & Spring Boot

```json
[
  {
    "id": "q1",
    "subject": "Java & Spring Boot",
    "topic": "Java History",
    "question": "Java was originally named after which tree, before being renamed?",
    "options": ["Pine", "Maple", "Oak", "Cedar"],
    "answer": 2,
    "explanation": "Java was originally named 'Oak' after an oak tree outside James Gosling's office, before being renamed to Java."
  },
  {
    "id": "q2",
    "subject": "Java & Spring Boot",
    "topic": "Java History",
    "question": "In what year was Java 1.0 officially released with the 'Write Once, Run Anywhere' promise?",
    "options": ["1991", "1995", "1996", "2000"],
    "answer": 2,
    "explanation": "Java 1.0 was officially released in 1996 with the famous promise: 'Write Once, Run Anywhere' (WORA)."
  },
  {
    "id": "q3",
    "subject": "Java & Spring Boot",
    "topic": "Java History",
    "question": "Which company acquired Sun Microsystems in 2010, becoming the steward of Java?",
    "options": ["IBM", "Microsoft", "Oracle Corporation", "Google"],
    "answer": 2,
    "explanation": "In 2010, Oracle Corporation acquired Sun Microsystems, changing Java's stewardship and introducing a modern 6-month release cadence starting from Java 10."
  },
  {
    "id": "q4",
    "subject": "Java & Spring Boot",
    "topic": "Java Fundamentals",
    "question": "Which of the following is NOT one of Java's core architectural pillars?",
    "options": ["Robust & Secure", "Platform Independent", "Manual Memory Management", "Multithreaded"],
    "answer": 2,
    "explanation": "Java is known for automated garbage collection, NOT manual memory management. Manual memory management is a feature of languages like C/C++."
  },
  {
    "id": "q5",
    "subject": "Java & Spring Boot",
    "topic": "JVM/JRE/JDK",
    "question": "Which component contains the Garbage Collector and JIT compiler?",
    "options": ["JDK", "JRE", "JVM", "Maven"],
    "answer": 2,
    "explanation": "The JVM (Java Virtual Machine) contains the Garbage Collector (GC) and Just-In-Time (JIT) compiler, and converts bytecode into native machine code."
  },
  {
    "id": "q6",
    "subject": "Java & Spring Boot",
    "topic": "JVM/JRE/JDK",
    "question": "What is the correct relationship between JDK, JRE, and JVM?",
    "options": ["JVM = JRE + Development Tools", "JRE = JVM + Core Class Libraries; JDK = JRE + Development Tools", "JDK = JVM + JRE; JRE has no relation to JVM", "JRE = JDK + JVM"],
    "answer": 1,
    "explanation": "JRE = JVM + Core Class Libraries. JDK = JRE + Development Tools (compiler, debugger, etc). This layered architecture is foundational to Java's ecosystem."
  },
  {
    "id": "q7",
    "subject": "Java & Spring Boot",
    "topic": "Program Execution",
    "question": "What is the correct command to compile a Java source file named MyProgram.java?",
    "options": ["java MyProgram.java", "javac MyProgram.java", "run MyProgram.java", "compile MyProgram.java"],
    "answer": 1,
    "explanation": "javac MyProgram.java compiles the source code, producing MyProgram.class containing bytecode. The java command then executes the compiled class."
  },
  {
    "id": "q8",
    "subject": "Java & Spring Boot",
    "topic": "Program Execution",
    "question": "What does the Bytecode Verifier check during class loading?",
    "options": ["Network connectivity", "That the code adheres to security principles and format integrity", "Database connection validity", "User authentication"],
    "answer": 1,
    "explanation": "The Bytecode Verifier checks that the loaded bytecode adheres to JVM security principles and format integrity rules before execution."
  },
  {
    "id": "q9",
    "subject": "Java & Spring Boot",
    "topic": "Data Types",
    "question": "Which of the following is a Reference Data Type in Java, not a primitive?",
    "options": ["int", "boolean", "String", "char"],
    "answer": 2,
    "explanation": "String is a Reference Data Type — it stores a memory address pointing to an object on the heap, unlike primitives which store raw values on the stack."
  },
  {
    "id": "q10",
    "subject": "Java & Spring Boot",
    "topic": "Data Types",
    "question": "How many bytes does a Java 'long' primitive occupy?",
    "options": ["2 bytes", "4 bytes", "8 bytes", "16 bytes"],
    "answer": 2,
    "explanation": "The long primitive type occupies 8 bytes (64 bits) of memory, larger than int (4 bytes)."
  },
  {
    "id": "q11",
    "subject": "Java & Spring Boot",
    "topic": "Operators",
    "question": "Which operator provides a shortcut conditional expression in Java?",
    "options": ["if-else", "switch", "Ternary operator (?:)", "Logical AND (&&)"],
    "answer": 2,
    "explanation": "The Ternary Operator (condition ? value_if_true : value_if_false) provides a shortcut conditional expression widely used for clean conditional evaluation."
  },
  {
    "id": "q12",
    "subject": "Java & Spring Boot",
    "topic": "Arrays",
    "question": "What indexing scheme do Java arrays use?",
    "options": ["One-based indexing", "Zero-based indexing", "Negative indexing", "Custom indexing"],
    "answer": 1,
    "explanation": "Java arrays use zero-based indexing, meaning the first element is at index 0."
  },
  {
    "id": "q13",
    "subject": "Java & Spring Boot",
    "topic": "Arrays",
    "question": "What happens when you need to change the size of a Java array after instantiation?",
    "options": ["Arrays automatically resize", "You must migrate data to a new array or use ArrayList", "Use the resize() method", "Arrays are always dynamically sized"],
    "answer": 1,
    "explanation": "Java arrays are fixed-size once instantiated. To change capacity, developers must migrate data to a new array or use the Java Collections Framework (ArrayList)."
  },
  {
    "id": "q14",
    "subject": "Java & Spring Boot",
    "topic": "Strings",
    "question": "Why are Strings immutable in Java?",
    "options": ["To save processing power", "Once created, characters cannot be altered; modifications create a new String instance", "Strings are stored only on the stack", "It's a JVM hardware limitation"],
    "answer": 1,
    "explanation": "Java Strings are immutable — once created, their characters cannot be altered. Modifying a String creates a brand new instance in the String Constant Pool."
  },
  {
    "id": "q15",
    "subject": "Java & Spring Boot",
    "topic": "Strings",
    "question": "Which class should be used for intensive string manipulation to avoid high memory overhead?",
    "options": ["String", "StringBuilder", "StringConstant", "CharArray"],
    "answer": 1,
    "explanation": "StringBuilder (thread-unsafe but fast) should be used for intensive string transformations or loops, as it alters the same buffer instead of creating new objects."
  },
  {
    "id": "q16",
    "subject": "Java & Spring Boot",
    "topic": "Strings",
    "question": "What is the difference between StringBuilder and StringBuffer?",
    "options": ["No difference", "StringBuilder is thread-safe; StringBuffer is not", "StringBuffer is thread-safe; StringBuilder is not", "StringBuilder cannot append text"],
    "answer": 2,
    "explanation": "StringBuffer is thread-safe (synchronized methods) but slower. StringBuilder is thread-unsafe but faster — preferred when thread safety isn't a concern."
  },
  {
    "id": "q17",
    "subject": "Java & Spring Boot",
    "topic": "OOP - Classes",
    "question": "In OOP terminology, what is a Class?",
    "options": ["An active instance in memory", "A conceptual blueprint defining state and behavior for objects", "A method that runs once", "A type of exception"],
    "answer": 1,
    "explanation": "A Class is a conceptual blueprint, template, or prototype defining the state (fields) and behavior (methods) that objects of its type will possess."
  },
  {
    "id": "q18",
    "subject": "Java & Spring Boot",
    "topic": "OOP - Encapsulation",
    "question": "How is data hiding typically achieved in Java encapsulation?",
    "options": ["Making variables public", "Making instance variables private and exposing access via public getters/setters", "Using only static methods", "Avoiding constructors"],
    "answer": 1,
    "explanation": "Data hiding is achieved by making instance variables private and exposing controlled access through public getter and setter methods, enforcing data validation."
  },
  {
    "id": "q19",
    "subject": "Java & Spring Boot",
    "topic": "OOP - Inheritance",
    "question": "Why does Java strictly forbid multiple inheritance with classes?",
    "options": ["Performance reasons", "To avoid ambiguity, known as the Diamond Problem", "JVM hardware limitations", "Historical legacy reasons only"],
    "answer": 1,
    "explanation": "Java forbids multiple class inheritance to avoid ambiguity caused by the Diamond Problem, where a class could inherit conflicting implementations from multiple parents."
  },
  {
    "id": "q20",
    "subject": "Java & Spring Boot",
    "topic": "OOP - Polymorphism",
    "question": "Method Overloading is resolved at which stage?",
    "options": ["Runtime", "Compile-time", "Deployment time", "Garbage collection time"],
    "answer": 1,
    "explanation": "Method Overloading is compile-time polymorphism, resolved during code compilation when methods share the same name but have different parameter signatures."
  },
  {
    "id": "q21",
    "subject": "Java & Spring Boot",
    "topic": "OOP - Abstraction",
    "question": "Can an abstract class be directly instantiated using 'new' in Java?",
    "options": ["Yes, always", "No, it cannot be directly instantiated", "Only if it has no abstract methods", "Only in static contexts"],
    "answer": 1,
    "explanation": "An abstract class cannot be directly instantiated using 'new'. It serves as a structural foundation for subclasses, which provide concrete implementations."
  },
  {
    "id": "q22",
    "subject": "Java & Spring Boot",
    "topic": "OOP - Interfaces",
    "question": "How many interfaces can a single Java class implement?",
    "options": ["Only one", "Up to two", "An unlimited number", "Zero"],
    "answer": 2,
    "explanation": "While a class can extend only one parent class, a class can implement an unlimited number of interfaces in Java."
  },
  {
    "id": "q23",
    "subject": "Java & Spring Boot",
    "topic": "OOP - Interfaces",
    "question": "Since which Java version can interfaces contain implementation code via default and static methods?",
    "options": ["Java 5", "Java 7", "Java 8", "Java 11"],
    "answer": 2,
    "explanation": "Since Java 8, interfaces can contain implementation code via default and static methods, allowing backward-compatible interface evolution."
  },
  {
    "id": "q24",
    "subject": "Java & Spring Boot",
    "topic": "Packages",
    "question": "How are import statements used in enterprise Java packages?",
    "options": ["To delete classes", "To group related classes and prevent naming collisions, structured around business domain modules", "Only for testing", "To compile faster"],
    "answer": 1,
    "explanation": "Packages serve as namespaces grouping related classes logically while preventing naming collisions. In enterprise code, packages align with business domain modules."
  },
  {
    "id": "q25",
    "subject": "Java & Spring Boot",
    "topic": "Exception Handling",
    "question": "Unchecked exceptions in Java inherit from which class?",
    "options": ["Exception", "Throwable", "RuntimeException", "Error"],
    "answer": 2,
    "explanation": "Unchecked exceptions inherit from RuntimeException. They represent programmatic bugs (e.g., NullPointerException) and do not force compile-time checks."
  },
  {
    "id": "q26",
    "subject": "Java & Spring Boot",
    "topic": "Exception Handling",
    "question": "Checked exceptions force the compiler to require what from the programmer?",
    "options": ["Nothing special", "To catch or declare them explicitly", "To use only finally blocks", "To avoid using them entirely"],
    "answer": 1,
    "explanation": "Checked exceptions (like IOException, SQLException) inherit from Exception but not RuntimeException, and the compiler forces engineers to catch or declare them explicitly."
  },
  {
    "id": "q27",
    "subject": "Java & Spring Boot",
    "topic": "Exception Handling",
    "question": "What feature did Java 7 introduce to automatically close resources?",
    "options": ["Garbage collection improvements", "Try-with-Resources", "Lambda expressions", "Streams"],
    "answer": 1,
    "explanation": "Java 7 introduced Try-with-Resources, which automatically closes resources (like file readers) implementing AutoCloseable when the try block completes."
  },
  {
    "id": "q28",
    "subject": "Java & Spring Boot",
    "topic": "Exception Handling",
    "question": "To create a custom unchecked business exception, which class should you extend?",
    "options": ["Exception", "Error", "RuntimeException", "Throwable"],
    "answer": 2,
    "explanation": "To create an unchecked business exception (like InsufficientFundsException), extend RuntimeException. To create a checked exception, extend Exception."
  },
  {
    "id": "q29",
    "subject": "Java & Spring Boot",
    "topic": "Collections Framework",
    "question": "Which List implementation is backed by dynamic arrays and offers O(1) index retrieval?",
    "options": ["LinkedList", "ArrayList", "Vector", "Stack"],
    "answer": 1,
    "explanation": "ArrayList is backed by dynamic arrays, offering O(1) index-based retrieval but slower (O(n)) internal insertions due to array shifting."
  },
  {
    "id": "q30",
    "subject": "Java & Spring Boot",
    "topic": "Collections Framework",
    "question": "Which List implementation is ideal for rapid sequential insertions/deletions but poor for random index access?",
    "options": ["ArrayList", "LinkedList", "HashSet", "TreeMap"],
    "answer": 1,
    "explanation": "LinkedList is backed by a doubly-linked list, ideal for O(1) sequential insertions/deletions but poor (O(n)) for random index retrieval."
  },
  {
    "id": "q31",
    "subject": "Java & Spring Boot",
    "topic": "Collections Framework",
    "question": "Which Set implementation maintains a red-black tree and sorts elements automatically?",
    "options": ["HashSet", "LinkedHashSet", "TreeSet", "BitSet"],
    "answer": 2,
    "explanation": "TreeSet maintains a red-black tree structure, automatically sorting elements in natural ascending order or via a custom Comparator, with O(log n) performance."
  },
  {
    "id": "q32",
    "subject": "Java & Spring Boot",
    "topic": "Collections Framework",
    "question": "HashMap permits how many null keys?",
    "options": ["Zero", "One", "Two", "Unlimited"],
    "answer": 1,
    "explanation": "HashMap permits exactly one null key and multiple null values, distinguishing it from Hashtable which permits neither null keys nor null values."
  },
  {
    "id": "q33",
    "subject": "Java & Spring Boot",
    "topic": "Generics",
    "question": "What problem does Java Generics solve?",
    "options": ["Slow compilation", "Eliminates the need for runtime type-casting and removes ClassCastException risk", "Increases memory usage", "Removes the need for interfaces"],
    "answer": 1,
    "explanation": "Generics enforce strict compile-time type safety, eliminating the need for runtime type-casting and removing dangerous ClassCastException bugs."
  },
  {
    "id": "q34",
    "subject": "Java & Spring Boot",
    "topic": "SQL Basics",
    "question": "Which SQL command is used under the Create operation of CRUD?",
    "options": ["SELECT", "INSERT INTO", "UPDATE", "DELETE FROM"],
    "answer": 1,
    "explanation": "Create (in CRUD) uses the INSERT INTO SQL command to add new data records into a table."
  },
  {
    "id": "q35",
    "subject": "Java & Spring Boot",
    "topic": "JDBC",
    "question": "What two security and performance benefits does PreparedStatement provide over plain Statement?",
    "options": ["Faster compilation and smaller jar size", "SQL Injection prevention and reusable cached execution plans", "Lower memory usage and automatic indexing", "Encryption and compression"],
    "answer": 1,
    "explanation": "PreparedStatement provides SQL Injection prevention through precompiled parameterized queries, and Performance benefits by caching the execution plan for reuse."
  },
  {
    "id": "q36",
    "subject": "Java & Spring Boot",
    "topic": "JDBC",
    "question": "By default, what is the autoCommit setting for new JDBC connections?",
    "options": ["false", "true", "null", "Depends on the database"],
    "answer": 1,
    "explanation": "By default, JDBC connections have autoCommit enabled (true), executing each statement separately. For transactional integrity, set connection.setAutoCommit(false)."
  },
  {
    "id": "q37",
    "subject": "Java & Spring Boot",
    "topic": "Maven",
    "question": "Which Maven directory contains application source code?",
    "options": ["src/test/java/", "src/main/java/", "target/", "src/main/resources/"],
    "answer": 1,
    "explanation": "src/main/java/ contains all active Java source files in the standard Maven project structure."
  },
  {
    "id": "q38",
    "subject": "Java & Spring Boot",
    "topic": "Maven",
    "question": "Which file is the absolute core of any Maven project configuration?",
    "options": ["build.xml", "pom.xml", "config.json", "manifest.mf"],
    "answer": 1,
    "explanation": "The Project Object Model (pom.xml) is the core configuration file in Maven, containing project metadata, coordinates, plugins, and dependencies."
  },
  {
    "id": "q39",
    "subject": "Java & Spring Boot",
    "topic": "Maven",
    "question": "Which Maven build lifecycle phase clears the target/ output folder?",
    "options": ["compile", "test", "clean", "install"],
    "answer": 2,
    "explanation": "The clean phase clears out the target/ output folder, erasing stale compiled artifacts before a fresh build."
  },
  {
    "id": "q40",
    "subject": "Java & Spring Boot",
    "topic": "Maven",
    "question": "What does the Maven 'install' phase do?",
    "options": ["Deploys to a remote server", "Copies the packaged artifact into the local repository (~/.m2/repository)", "Deletes test files", "Compiles only test code"],
    "answer": 1,
    "explanation": "The install phase copies the packaged artifact into the local machine's repository folder (~/.m2/repository), making it available to other local projects."
  },
  {
    "id": "q41",
    "subject": "Java & Spring Boot",
    "topic": "Spring Core - IoC",
    "question": "What does IoC (Inversion of Control) flip in traditional programming?",
    "options": ["The order of method calls", "The responsibility for creating and managing object lifecycles, shifting it to the framework", "The database schema", "The build process"],
    "answer": 1,
    "explanation": "IoC flips control by handing over responsibility for creating, configuring, and managing component lifecycles to the framework's runtime engine (Spring IoC Container)."
  },
  {
    "id": "q42",
    "subject": "Java & Spring Boot",
    "topic": "Spring Core - DI",
    "question": "Which Spring dependency injection method is highly recommended because it guarantees immutable fields?",
    "options": ["Field Injection", "Setter Injection", "Constructor Injection", "Static Injection"],
    "answer": 2,
    "explanation": "Constructor Injection is recommended for enterprise development because it guarantees fields can be immutable (final) and prevents null-pointer bugs during initialization."
  },
  {
    "id": "q43",
    "subject": "Java & Spring Boot",
    "topic": "Spring Core - DI",
    "question": "Why is Field Injection (@Autowired on private fields) discouraged in modern Spring architecture?",
    "options": ["It is too slow", "It obscures dependencies and complicates isolated unit testing", "It cannot be used with interfaces", "It requires XML configuration"],
    "answer": 1,
    "explanation": "Field Injection is discouraged because it obscures the class's dependencies (they're hidden inside the class body) and complicates writing isolated unit tests."
  },
  {
    "id": "q44",
    "subject": "Java & Spring Boot",
    "topic": "Spring Bean Lifecycle",
    "question": "Which annotation triggers a method to run setup logic after a Spring bean's dependencies are injected?",
    "options": ["@PreDestroy", "@PostConstruct", "@Bean", "@Component"],
    "answer": 1,
    "explanation": "@PostConstruct triggers initialization callback methods that execute setup logic after Spring resolves and injects all required dependencies."
  },
  {
    "id": "q45",
    "subject": "Java & Spring Boot",
    "topic": "Spring Bean Scopes",
    "question": "What is the default Spring bean scope?",
    "options": ["Prototype", "Request", "Singleton", "Session"],
    "answer": 2,
    "explanation": "Singleton is the default Spring bean scope. The container initializes a single, shared object instance globally per container context."
  },
  {
    "id": "q46",
    "subject": "Java & Spring Boot",
    "topic": "Spring Bean Scopes",
    "question": "Which Spring bean scope generates a completely new instance every time it is requested?",
    "options": ["Singleton", "Prototype", "Application", "Session"],
    "answer": 1,
    "explanation": "Prototype scope generates a completely fresh, unique bean instance every single time it is requested or injected into a class."
  },
  {
    "id": "q47",
    "subject": "Java & Spring Boot",
    "topic": "Spring Annotations",
    "question": "Which Spring stereotype annotation marks a class as a Data Access Object handling automatic SQL exception translation?",
    "options": ["@Component", "@Service", "@Repository", "@Configuration"],
    "answer": 2,
    "explanation": "@Repository is a specialized stereotype mapping database access components (DAOs) and handles automatic SQL exception translation into Spring's exception hierarchy."
  },
  {
    "id": "q48",
    "subject": "Java & Spring Boot",
    "topic": "Spring Boot Essentials",
    "question": "How does Spring Boot Auto-Configuration determine which beans to configure?",
    "options": ["Manual XML configuration only", "By dynamically scanning the classpath for present library jar files", "By asking the developer at startup", "Through a configuration database"],
    "answer": 1,
    "explanation": "Spring Boot Auto-Configuration scans the classpath for present library .jar files. If it detects a database driver jar, it auto-configures a matching DataSource bean."
  },
  {
    "id": "q49",
    "subject": "Java & Spring Boot",
    "topic": "Spring Boot Essentials",
    "question": "What does the spring-boot-starter-web dependency bring into a project?",
    "options": ["Only database drivers", "Dependencies for building web REST APIs, including Jackson and an embedded Tomcat server", "Only testing libraries", "Only logging frameworks"],
    "answer": 1,
    "explanation": "spring-boot-starter-web brings in all required dependencies for building web REST APIs, including Jackson JSON parsing libraries and an embedded Tomcat server."
  },
  {
    "id": "q50",
    "subject": "Java & Spring Boot",
    "topic": "Spring Boot Essentials",
    "question": "What is the major deployment advantage of Spring Boot's embedded server model?",
    "options": ["Requires manual WAR deployment to Tomcat", "The web server is embedded directly inside the executable .jar file, making deployment trivial", "It eliminates the need for a server entirely", "It only works with Jetty"],
    "answer": 1,
    "explanation": "Spring Boot embeds the web server (Tomcat, Jetty, or Undertow) directly inside the executable .jar file. Running java -jar app.jar instantly starts the server."
  },
  {
    "id": "q51",
    "subject": "Java & Spring Boot",
    "topic": "Spring Boot Profiles",
    "question": "How would you activate the 'prod' Spring profile when running a jar?",
    "options": ["java -jar app.jar --profile=prod", "java -jar app.jar --spring.profiles.active=prod", "java -Pprod app.jar", "spring run --env=prod app.jar"],
    "answer": 1,
    "explanation": "The correct way to activate a Spring profile is: java -jar app.jar --spring.profiles.active=prod"
  },
  {
    "id": "q52",
    "subject": "Java & Spring Boot",
    "topic": "Spring MVC/REST",
    "question": "What two annotations does @RestController combine?",
    "options": ["@Service and @Repository", "@Controller and @ResponseBody", "@Component and @Bean", "@Configuration and @EnableAutoConfiguration"],
    "answer": 1,
    "explanation": "@RestController combines @Controller and @ResponseBody, ensuring every method's return object is automatically serialized into JSON/XML in the HTTP response body."
  },
  {
    "id": "q53",
    "subject": "Java & Spring Boot",
    "topic": "Spring MVC/REST",
    "question": "Which HTTP method mapping annotation is used to fetch records without altering server state?",
    "options": ["@PostMapping", "@PutMapping", "@GetMapping", "@DeleteMapping"],
    "answer": 2,
    "explanation": "@GetMapping is used to fetch records securely without altering server state, mapping to the HTTP GET method."
  },
  {
    "id": "q54",
    "subject": "Java & Spring Boot",
    "topic": "Spring MVC/REST",
    "question": "Why should database @Entity classes never be directly exposed to external API clients?",
    "options": ["It is slower", "Doing so exposes internal database schemas and risks unauthorized data writes", "Entities cannot be serialized to JSON", "It violates Java naming conventions"],
    "answer": 1,
    "explanation": "Exposing @Entity classes directly risks exposing internal database schemas and unauthorized data writes. DTOs (Data Transfer Objects) should be used for API contracts instead."
  },
  {
    "id": "q55",
    "subject": "Java & Spring Boot",
    "topic": "Spring Validation",
    "question": "Which annotation must be placed on a controller argument to trigger Jakarta Validation checks automatically?",
    "options": ["@NotBlank", "@Email", "@Valid", "@Pattern"],
    "answer": 2,
    "explanation": "@Valid must be placed on the incoming controller argument to trigger validation annotations (like @NotBlank, @Email) declared inside the DTO automatically."
  },
  {
    "id": "q56",
    "subject": "Java & Spring Boot",
    "topic": "Spring Exception Handling",
    "question": "Which combination of annotations allows global, centralized exception handling for REST controllers?",
    "options": ["@Component and @Bean", "@RestControllerAdvice and @ExceptionHandler", "@Service and @Repository", "@Configuration and @Profile"],
    "answer": 1,
    "explanation": "@RestControllerAdvice combined with @ExceptionHandler allows developers to build global interceptors catching runtime exceptions and returning formatted JSON error responses."
  },
  {
    "id": "q57",
    "subject": "Java & Spring Boot",
    "topic": "Spring Data JPA",
    "question": "Which annotation marks a Java class as a persistent database table model?",
    "options": ["@Table", "@Entity", "@Repository", "@Id"],
    "answer": 1,
    "explanation": "@Entity marks a standard Java class as a persistent database table model, mapping it to a database table via JPA/Hibernate."
  },
  {
    "id": "q58",
    "subject": "Java & Spring Boot",
    "topic": "Spring Data JPA",
    "question": "By extending which interface does Spring Data JPA automatically generate complete CRUD implementation code?",
    "options": ["EntityManager", "JpaRepository<Entity, IdType>", "DataSource", "TransactionManager"],
    "answer": 1,
    "explanation": "By creating an interface that extends JpaRepository<Entity, IdType>, Spring automatically generates complete CRUD implementation code behind the scenes."
  },
  {
    "id": "q59",
    "subject": "Java & Spring Boot",
    "topic": "Spring Data JPA",
    "question": "How does Spring Data JPA construct queries from a method name like findByEmailAddressAndStatus?",
    "options": ["It cannot; you must use @Query always", "Spring dynamically constructs SQL by parsing the method name's prefix and field names", "It uses native SQL passed at runtime", "It requires manual XML mapping"],
    "answer": 1,
    "explanation": "Spring Data JPA supports Query Methods, where Spring dynamically constructs complex SQL statements simply by reading the method name's prefix and field names."
  },
  {
    "id": "q60",
    "subject": "Java & Spring Boot",
    "topic": "Spring Data JPA",
    "question": "Which JPA annotation maps many rows in one table to a single parent row in another table?",
    "options": ["@OneToMany", "@ManyToOne", "@ManyToMany", "@OneToOne"],
    "answer": 1,
    "explanation": "@ManyToOne maps many rows in the current table to a single parent row in another table (e.g., many Employees to one Department)."
  },
  {
    "id": "q61",
    "subject": "Java & Spring Boot",
    "topic": "Spring Data JPA",
    "question": "What is JPQL?",
    "options": ["A native SQL dialect", "An object-oriented query language that targets Java Entity classes instead of database tables", "A JavaScript query library", "A configuration file format"],
    "answer": 1,
    "explanation": "JPQL (Java Persistence Query Language) is an object-oriented SQL variant that targets Java Entity classes and their fields rather than database tables/columns directly."
  },
  {
    "id": "q62",
    "subject": "Java & Spring Boot",
    "topic": "Spring Data JPA",
    "question": "What problem does Pageable solve in Spring Data JPA?",
    "options": ["SQL injection prevention", "Fetching hundreds of thousands of rows in a single call could crash memory; Pageable fetches small data chunks safely", "Database connection failures", "Entity relationship mapping"],
    "answer": 1,
    "explanation": "Pageable resolves the issue of fetching massive result sets by applying LIMIT and OFFSET clauses automatically, fetching only small, safe data chunks."
  },
  {
    "id": "q63",
    "subject": "Java & Spring Boot",
    "topic": "Transaction Management",
    "question": "Which ACID principle guarantees that all operations in a transaction succeed completely or fail completely as one unit?",
    "options": ["Consistency", "Isolation", "Atomicity", "Durability"],
    "answer": 2,
    "explanation": "Atomicity guarantees that all internal operations inside a transactional block succeed completely or fail completely as a single unit."
  },
  {
    "id": "q64",
    "subject": "Java & Spring Boot",
    "topic": "Transaction Management",
    "question": "Which ACID principle ensures that committed data survives system crashes?",
    "options": ["Atomicity", "Consistency", "Isolation", "Durability"],
    "answer": 3,
    "explanation": "Durability ensures that once a transaction commits successfully, data modifications are stored permanently in persistent storage, surviving system crashes."
  },
  {
    "id": "q65",
    "subject": "Java & Spring Boot",
    "topic": "Transaction Management",
    "question": "What happens automatically when @Transactional is applied to a Spring service method and a RuntimeException is thrown?",
    "options": ["Nothing happens, the developer must manually rollback", "Spring intercepts it and automatically triggers a database rollback", "The transaction commits anyway", "The exception is silently swallowed"],
    "answer": 1,
    "explanation": "When @Transactional is used, Spring's proxy interceptor automatically triggers a database rollback if any unchecked RuntimeException is thrown from the method."
  },
  {
    "id": "q66",
    "subject": "Java & Spring Boot",
    "topic": "Transaction Management",
    "question": "Which transaction propagation type suspends any existing transaction and opens a completely independent one?",
    "options": ["REQUIRED", "REQUIRES_NEW", "MANDATORY", "SUPPORTS"],
    "answer": 1,
    "explanation": "REQUIRES_NEW strictly suspends any existing active transaction, opening a completely independent physical inner transaction context."
  },
  {
    "id": "q67",
    "subject": "Java & Spring Boot",
    "topic": "Transaction Management",
    "question": "Which isolation level allows transactions to read uncommitted changes from other transactions, causing 'Dirty Reads'?",
    "options": ["SERIALIZABLE", "REPEATABLE_READ", "READ_COMMITTED", "READ_UNCOMMITTED"],
    "answer": 3,
    "explanation": "READ_UNCOMMITTED is the lowest isolation level, allowing transactions to read uncommitted changes from other transactions, causing Dirty Reads."
  },
  {
    "id": "q68",
    "subject": "Java & Spring Boot",
    "topic": "Transaction Management",
    "question": "Which isolation level is the highest, completely preventing 'Phantom Reads' but reducing parallel performance?",
    "options": ["READ_COMMITTED", "REPEATABLE_READ", "SERIALIZABLE", "READ_UNCOMMITTED"],
    "answer": 2,
    "explanation": "SERIALIZABLE is the highest isolation level, completely locking tables sequentially to prevent Phantom Reads, but severely degrading parallel execution performance."
  },
  {
    "id": "q69",
    "subject": "Java & Spring Boot",
    "topic": "Spring Security",
    "question": "What does Authentication evaluate in Spring Security?",
    "options": ["What resources a user can access", "Validating the identity of an incoming client", "Whether a database connection is valid", "Network bandwidth"],
    "answer": 1,
    "explanation": "Authentication focuses on validating the identity of an incoming client, asking 'Who are you?', using an AuthenticationManager and UserDetailsService."
  },
  {
    "id": "q70",
    "subject": "Java & Spring Boot",
    "topic": "Spring Security",
    "question": "Which annotation provides method-level security to restrict access based on roles?",
    "options": ["@Secured", "@PreAuthorize", "@RolesAllowed", "@Authenticate"],
    "answer": 1,
    "explanation": "@PreAuthorize (e.g., @PreAuthorize(\"hasRole('ADMIN')\")) provides method-level protection in Spring Security, restricting execution to users with specific roles."
  },
  {
    "id": "q71",
    "subject": "Java & Spring Boot",
    "topic": "Spring Security - JWT",
    "question": "Why are JWTs preferred over session-based cookie authentication in distributed microservices?",
    "options": ["JWTs are encrypted by default", "JWTs are stateless, eliminating the need for servers to store session data in memory", "JWTs are shorter than cookies", "JWTs do not require HTTPS"],
    "answer": 1,
    "explanation": "JWTs are stateless and self-contained, eliminating the need for servers to store stateful session data in memory, making them ideal for scalable distributed systems."
  },
  {
    "id": "q72",
    "subject": "Java & Spring Boot",
    "topic": "Spring Security",
    "question": "Which Spring Security class is the industry standard implementation of PasswordEncoder?",
    "options": ["MD5PasswordEncoder", "BCryptPasswordEncoder", "SHA256Encoder", "PlainTextEncoder"],
    "answer": 1,
    "explanation": "BCryptPasswordEncoder is the industry standard implementation, applying a strong cryptographic hashing algorithm with a random salt to secure passwords against brute-force attacks."
  },
  {
    "id": "q73",
    "subject": "Java & Spring Boot",
    "topic": "Monitoring & Deployment",
    "question": "Which Spring Boot Actuator endpoint returns basic application status like UP or DOWN?",
    "options": ["/actuator/beans", "/actuator/metrics", "/actuator/health", "/actuator/info"],
    "answer": 2,
    "explanation": "/actuator/health returns basic application status ('UP' or 'DOWN'), often integrated with external load balancers to monitor instances."
  },
  {
    "id": "q74",
    "subject": "Java & Spring Boot",
    "topic": "Monitoring & Deployment",
    "question": "Which logging framework combination does Spring Boot natively bundle?",
    "options": ["Log4j and Slf4j", "SLF4J abstraction API with the Logback engine", "System.out.println() only", "JUL (Java Util Logging) exclusively"],
    "answer": 1,
    "explanation": "Spring Boot natively bundles the SLF4J abstraction API along with the high-performance Logback engine for production logging."
  },
  {
    "id": "q75",
    "subject": "Java & Spring Boot",
    "topic": "Docker",
    "question": "What is a Dockerfile?",
    "options": ["A binary executable", "A plain text script defining environment instructions like base image, jar copying, and startup commands", "A database configuration file", "A Maven plugin"],
    "answer": 1,
    "explanation": "A Dockerfile is a plain text script that defines environment instructions: base image selection, jar file copying, port mapping, and startup execution commands."
  },
  {
    "id": "q76",
    "subject": "Java & Spring Boot",
    "topic": "Production Best Practices",
    "question": "Which of the following is a recommended production best practice for Spring Boot deployment?",
    "options": ["Enable extensive debug logging", "Set hibernate auto-ddl to 'update' in production", "Disable destructive hibernate auto-ddl generation and protect actuator endpoints", "Expose all actuator endpoints publicly without security"],
    "answer": 2,
    "explanation": "Production best practices include disabling destructive hibernate auto-ddl generation ('none'), setting memory boundaries (-Xmx), and protecting actuator endpoints with security."
  },
  {
    "id": "q77",
    "subject": "Java & Spring Boot",
    "topic": "Testing",
    "question": "Which annotation declares a test method in JUnit 5?",
    "options": ["@TestCase", "@Test", "@RunTest", "@UnitTest"],
    "answer": 1,
    "explanation": "@Test is the JUnit 5 annotation used to declare a method as an automated test case."
  },
  {
    "id": "q78",
    "subject": "Java & Spring Boot",
    "topic": "Testing",
    "question": "What is the purpose of the Mockito framework?",
    "options": ["To replace JUnit entirely", "To generate virtual mock instances of dependencies for isolated unit testing", "To run integration tests against live databases", "To generate Java documentation"],
    "answer": 1,
    "explanation": "Mockito is a mocking framework used to isolate components by generating virtual mock instances of dependencies, allowing developers to test components without external dependencies."
  },
  {
    "id": "q79",
    "subject": "Java & Spring Boot",
    "topic": "Testing",
    "question": "Which annotation initializes the complete ApplicationContext for integration testing?",
    "options": ["@Test", "@Mock", "@SpringBootTest", "@WebMvcTest"],
    "answer": 2,
    "explanation": "@SpringBootTest initializes the complete ApplicationContext container runtime for the test suite, enabling integration tests across multiple application layers."
  },
  {
    "id": "q80",
    "subject": "Java & Spring Boot",
    "topic": "Testing",
    "question": "What is the benefit of using MockMvc for testing web controllers?",
    "options": ["It tests only database layers", "It simulates HTTP requests without starting a full network server, allowing rapid validation", "It replaces the need for any assertions", "It only works with GET requests"],
    "answer": 1,
    "explanation": "MockMvc simulates incoming HTTP request traffic and routes it directly into Spring's servlet architecture without starting a full network server, speeding up test execution."
  },
  {
    "id": "q81",
    "subject": "Java & Spring Boot",
    "topic": "Performance Tuning - Caching",
    "question": "What does the @Cacheable annotation do in Spring?",
    "options": ["Forces a method to always execute", "Intercepts the method call and returns a cached result if available, bypassing execution", "Deletes cached data", "Updates the cache only"],
    "answer": 1,
    "explanation": "@Cacheable intercepts the method call; if the requested data is already cached, Spring bypasses method execution entirely and returns the cached record instantly."
  },
  {
    "id": "q82",
    "subject": "Java & Spring Boot",
    "topic": "Performance Tuning - Async",
    "question": "Which annotations enable asynchronous processing for long-running methods in Spring?",
    "options": ["@Cacheable and @CachePut", "@EnableAsync and @Async", "@Transactional and @Service", "@RestController and @GetMapping"],
    "answer": 1,
    "explanation": "@EnableAsync (on configuration) and @Async (on the method) together hand off execution to a background thread pool, freeing the primary HTTP thread to respond quickly."
  },
  {
    "id": "q83",
    "subject": "Java & Spring Boot",
    "topic": "Performance Tuning - Connection Pooling",
    "question": "Which connection pooling framework does Spring Boot use by default?",
    "options": ["C3P0", "DBCP2", "HikariCP", "Tomcat JDBC Pool"],
    "answer": 2,
    "explanation": "Spring Boot utilizes HikariCP as its default connection pooling framework due to its high speed and low overhead."
  },
  {
    "id": "q84",
    "subject": "Java & Spring Boot",
    "topic": "Performance Tuning - N+1 Problem",
    "question": "What is the N+1 Query Problem in ORM?",
    "options": ["Running N queries simultaneously for better performance", "Fetching a list of parent records (1 query) then executing a separate query for each parent's child records (N queries)", "A database connection limit issue", "An indexing strategy"],
    "answer": 1,
    "explanation": "The N+1 Query Problem occurs when fetching a list of parents (1 query) triggers a separate query for each parent's children (N queries), severely degrading performance."
  },
  {
    "id": "q85",
    "subject": "Java & Spring Boot",
    "topic": "Performance Tuning - N+1 Problem",
    "question": "How can the N+1 Query Problem be resolved in Spring Data JPA?",
    "options": ["By increasing connection pool size", "By using JPQL JOIN FETCH or Entity Graphs to fetch parent and child data in a single query", "By disabling caching", "By using more database indexes only"],
    "answer": 1,
    "explanation": "Engineers eliminate the N+1 problem by using JPQL JOIN FETCH or Entity Graphs, forcing the ORM to fetch parent and child data simultaneously in one unified SQL JOIN query."
  },
  {
    "id": "q86",
    "subject": "Java & Spring Boot",
    "topic": "OOP - Pillars",
    "question": "What is the @Override annotation used for in Java?",
    "options": ["To create a new method", "To indicate a method is intentionally overriding a parent class method, enabling compiler verification", "To make a method static", "To declare an abstract method"],
    "answer": 1,
    "explanation": "@Override indicates that a method is intentionally overriding a parent class method. The compiler verifies this is a valid override, catching typos or signature mismatches."
  },
  {
    "id": "q87",
    "subject": "Java & Spring Boot",
    "topic": "Java Fundamentals",
    "question": "What category does the switch case statement fall under in Java control statements?",
    "options": ["Iteration Statements", "Selection Statements", "Jump Statements", "Exception Statements"],
    "answer": 1,
    "explanation": "Switch case is a Selection Statement, providing clean branch switching based on a single discrete variable value, cleaner than long nested if-else structures."
  },
  {
    "id": "q88",
    "subject": "Java & Spring Boot",
    "topic": "Collections Framework",
    "question": "What does HashSet use internally to achieve its O(1) performance?",
    "options": ["A TreeMap", "A HashMap", "An ArrayList", "A LinkedList"],
    "answer": 1,
    "explanation": "HashSet is backed internally by a HashMap, using the set elements as keys with a placeholder value, achieving O(1) performance for insertions and lookups."
  },
  {
    "id": "q89",
    "subject": "Java & Spring Boot",
    "topic": "Spring Boot Essentials",
    "question": "How are Spring Boot application settings typically externalized?",
    "options": ["Only via Java code", "Via application.properties or application.yml files", "Only through environment variables", "Through compiled binary settings"],
    "answer": 1,
    "explanation": "Spring Boot externalizes settings using either flat key-value files (application.properties) or hierarchical structured files (application.yml)."
  },
  {
    "id": "q90",
    "subject": "Java & Spring Boot",
    "topic": "Spring Boot Essentials",
    "question": "Which annotation injects external configuration values into Spring beans field by field?",
    "options": ["@Inject", "@Value", "@Autowired", "@Qualifier"],
    "answer": 1,
    "explanation": "@Value injects individual configuration property values into bean fields. For structured groups, @ConfigurationProperties is used instead."
  },
  {
    "id": "q91",
    "subject": "Java & Spring Boot",
    "topic": "Java Fundamentals",
    "question": "Which LTS (Long Term Support) Java versions are commonly used in enterprise production?",
    "options": ["Java 9, 13, 15", "Java 8, 11, 17, 21", "Java 10, 12, 14", "Java 6, 7"],
    "answer": 1,
    "explanation": "Java 8, 11, 17, and 21 are LTS versions, allowing enterprises to rely on long-term support to run mission-critical backends without risking code deprecation."
  },
  {
    "id": "q92",
    "subject": "Java & Spring Boot",
    "topic": "Java Architecture",
    "question": "Spring Boot's release cadence change to 6-month cycles started from which Java version?",
    "options": ["Java 8", "Java 9", "Java 10", "Java 11"],
    "answer": 2,
    "explanation": "Oracle introduced a modern 6-month release cadence for Java starting from Java 10, following the 2010 acquisition of Sun Microsystems."
  },
  {
    "id": "q93",
    "subject": "Java & Spring Boot",
    "topic": "Spring MVC/REST",
    "question": "Which annotation maps incoming request URLs to specific handler methods or controller classes?",
    "options": ["@PathVariable", "@RequestMapping", "@ResponseBody", "@RequestBody"],
    "answer": 1,
    "explanation": "@RequestMapping maps incoming request URLs to specific handler methods inside the controller class, often used at both the class and method level."
  },
  {
    "id": "q94",
    "subject": "Java & Spring Boot",
    "topic": "Spring Validation",
    "question": "Which validation annotation requires a field to be non-null with at least one non-whitespace character?",
    "options": ["@Min", "@Pattern", "@NotBlank", "@Email"],
    "answer": 2,
    "explanation": "@NotBlank requires fields to be non-null and contain at least one non-whitespace character, commonly used for required text fields like username."
  },
  {
    "id": "q95",
    "subject": "Java & Spring Boot",
    "topic": "Spring Data JPA",
    "question": "Which annotation declares the mandatory primary key identifier field on a JPA entity?",
    "options": ["@Column", "@Id", "@Table", "@GeneratedValue"],
    "answer": 1,
    "explanation": "@Id declares the mandatory primary key identifier field of a JPA entity class, marking which field maps to the database table's primary key column."
  },
  {
    "id": "q96",
    "subject": "Java & Spring Boot",
    "topic": "Java Fundamentals",
    "question": "What advantage does using interfaces for component communication provide in enterprise applications?",
    "options": ["Faster compilation", "Loose coupling between components", "Reduced memory usage", "Automatic database connections"],
    "answer": 1,
    "explanation": "In standard modern enterprise applications, components communicate exclusively through interfaces, achieving loose coupling and improving maintainability and testability."
  },
  {
    "id": "q97",
    "subject": "Java & Spring Boot",
    "topic": "OOP - Polymorphism",
    "question": "Method Overriding requires what relationship between the methods involved?",
    "options": ["Different method names in unrelated classes", "Same method name, same signature, in a parent-child class relationship", "Static methods only", "No relationship needed"],
    "answer": 1,
    "explanation": "Method Overriding requires a child class to provide a specific custom implementation for a method already defined with the same signature in its parent superclass."
  },
  {
    "id": "q98",
    "subject": "Java & Spring Boot",
    "topic": "JDBC",
    "question": "Which JDBC classes are part of the generic, vendor-neutral API exposed to developers?",
    "options": ["Only vendor-specific driver classes", "DriverManager, Connection, Statement, ResultSet", "Only ResultSet", "HikariConfig and DataSource only"],
    "answer": 1,
    "explanation": "The application utilizes the generic JDBC API classes (DriverManager, Connection, Statement, ResultSet), while vendors provide custom JDBC driver implementations underneath."
  },
  {
    "id": "q99",
    "subject": "Java & Spring Boot",
    "topic": "Spring Data JPA",
    "question": "What is the purpose of setting nativeQuery = true in a Spring Data @Query annotation?",
    "options": ["To enable caching", "To execute raw, database-specific SQL strings directly instead of JPQL", "To disable the query entirely", "To validate the entity mapping"],
    "answer": 1,
    "explanation": "Setting nativeQuery = true allows developers to execute raw, database-specific SQL strings directly, bypassing JPQL's entity-oriented query syntax."
  },
  {
    "id": "q100",
    "subject": "Java & Spring Boot",
    "topic": "Testing",
    "question": "What do @Mock and @InjectMocks annotations achieve together in Mockito?",
    "options": ["They create real database connections", "@Mock creates a virtual dependency; @InjectMocks injects mocks into the class under test", "They disable all tests", "They are used only for integration tests"],
    "answer": 1,
    "explanation": "@Mock creates a virtual mock instance of a dependency, and @InjectMocks injects these mocks into the class under test, enabling true isolated unit testing."
  }
]
```
