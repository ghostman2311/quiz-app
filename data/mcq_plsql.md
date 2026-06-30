# MCQ: PL/SQL

```json
[
  {
    "id": "q1",
    "subject": "PL/SQL",
    "topic": "Introduction",
    "question": "What does PL/SQL stand for?",
    "options": ["Procedural Language/Structured Query Language", "Programming Language/SQL", "Procedural Logic/Structured Query Language", "Primary Language/SQL"],
    "answer": 0,
    "explanation": "PL/SQL stands for Procedural Language/Structured Query Language. It is Oracle's procedural extension to SQL."
  },
  {
    "id": "q2",
    "subject": "PL/SQL",
    "topic": "Introduction",
    "question": "Which of the following is NOT a feature of PL/SQL?",
    "options": ["Exception handling", "Block-structured language", "Platform independence like Java", "Tight integration with SQL"],
    "answer": 2,
    "explanation": "Platform independence is a feature of Java, not PL/SQL. PL/SQL is Oracle-specific and runs within the Oracle database engine."
  },
  {
    "id": "q3",
    "subject": "PL/SQL",
    "topic": "Introduction",
    "question": "What is one of the main advantages of PL/SQL over plain SQL?",
    "options": ["It works with non-relational databases", "It reduces network traffic by sending a block of code at once", "It does not require Oracle Database", "It supports pointer arithmetic"],
    "answer": 1,
    "explanation": "PL/SQL improves performance by reducing network traffic — an entire block of logic is sent and executed on the server at once instead of multiple individual SQL calls."
  },
  {
    "id": "q4",
    "subject": "PL/SQL",
    "topic": "Block Structure",
    "question": "Which section of a PL/SQL block is mandatory?",
    "options": ["DECLARE", "EXCEPTION", "BEGIN...END", "COMMENT"],
    "answer": 2,
    "explanation": "The BEGIN...END section is mandatory in every PL/SQL block. The DECLARE and EXCEPTION sections are optional."
  },
  {
    "id": "q5",
    "subject": "PL/SQL",
    "topic": "Block Structure",
    "question": "Which section of a PL/SQL block is used for variable declarations?",
    "options": ["BEGIN", "EXCEPTION", "DECLARE", "END"],
    "answer": 2,
    "explanation": "The DECLARE section is used for variable and constant declarations. It appears before the BEGIN section."
  },
  {
    "id": "q6",
    "subject": "PL/SQL",
    "topic": "Block Structure",
    "question": "What does the EXCEPTION section in a PL/SQL block handle?",
    "options": ["Variable declarations", "SQL DML operations", "Runtime error handling", "Loop conditions"],
    "answer": 2,
    "explanation": "The EXCEPTION section handles runtime errors (exceptions) that occur during the execution of the BEGIN block."
  },
  {
    "id": "q7",
    "subject": "PL/SQL",
    "topic": "Block Structure",
    "question": "What character is used to terminate a PL/SQL block when executed via SQL*Plus?",
    "options": [";", "/", ".", "\\"],
    "answer": 1,
    "explanation": "In SQL*Plus, a forward slash (/) on a new line is used to execute a PL/SQL block after the END; statement."
  },
  {
    "id": "q8",
    "subject": "PL/SQL",
    "topic": "Variables",
    "question": "Which procedure is used to print output to the screen in PL/SQL?",
    "options": ["PRINT()", "DBMS_OUTPUT.PUT_LINE()", "CONSOLE.LOG()", "SYSTEM.OUT.PRINTLN()"],
    "answer": 1,
    "explanation": "DBMS_OUTPUT.PUT_LINE() is the built-in procedure used to display output to the screen in PL/SQL."
  },
  {
    "id": "q9",
    "subject": "PL/SQL",
    "topic": "Variables",
    "question": "How is a constant declared in PL/SQL?",
    "options": ["CONST variable_name := value", "variable_name CONST datatype := value", "variable_name CONSTANT datatype := value", "DEFINE variable_name AS value"],
    "answer": 2,
    "explanation": "In PL/SQL, constants are declared using the CONSTANT keyword: variable_name CONSTANT datatype := value;"
  },
  {
    "id": "q10",
    "subject": "PL/SQL",
    "topic": "Variables",
    "question": "What is the assignment operator in PL/SQL?",
    "options": ["=", "==", ":=", "=>"],
    "answer": 2,
    "explanation": "In PL/SQL, the assignment operator is := (colon-equals). The = symbol is used only for comparison in conditions."
  },
  {
    "id": "q11",
    "subject": "PL/SQL",
    "topic": "Data Types",
    "question": "Which PL/SQL data type stores variable-length character strings?",
    "options": ["CHAR", "NUMBER", "VARCHAR2", "DATE"],
    "answer": 2,
    "explanation": "VARCHAR2 stores variable-length character strings in PL/SQL. CHAR stores fixed-length strings."
  },
  {
    "id": "q12",
    "subject": "PL/SQL",
    "topic": "Data Types",
    "question": "What value does a BOOLEAN data type hold in PL/SQL?",
    "options": ["0 or 1", "TRUE or FALSE", "'Y' or 'N'", "NULL only"],
    "answer": 1,
    "explanation": "The BOOLEAN data type in PL/SQL can hold the values TRUE, FALSE, or NULL."
  },
  {
    "id": "q13",
    "subject": "PL/SQL",
    "topic": "Data Types",
    "question": "What does SYSDATE return in PL/SQL?",
    "options": ["The current user name", "The current system date and time", "The database version", "The session ID"],
    "answer": 1,
    "explanation": "SYSDATE is a built-in Oracle function that returns the current date and time from the database server."
  },
  {
    "id": "q14",
    "subject": "PL/SQL",
    "topic": "Data Types",
    "question": "The %TYPE attribute in PL/SQL is used to?",
    "options": ["Declare a cursor", "Declare a variable with the same data type as a table column", "Check the cursor status", "Create a record type"],
    "answer": 1,
    "explanation": "The %TYPE attribute declares a variable with the same data type as a specified table column (e.g., employee.emp_name%TYPE), ensuring type consistency."
  },
  {
    "id": "q15",
    "subject": "PL/SQL",
    "topic": "SQL Operations",
    "question": "Which DML statement is used to retrieve data from a table into PL/SQL variables?",
    "options": ["INSERT INTO", "SELECT INTO", "FETCH INTO", "GET FROM"],
    "answer": 1,
    "explanation": "SELECT INTO is used in PL/SQL to fetch data from a table into PL/SQL variables: SELECT column INTO variable FROM table WHERE condition;"
  },
  {
    "id": "q16",
    "subject": "PL/SQL",
    "topic": "SQL Operations",
    "question": "After performing DML operations in PL/SQL, which command permanently saves the changes?",
    "options": ["SAVE", "CONFIRM", "COMMIT", "FLUSH"],
    "answer": 2,
    "explanation": "COMMIT permanently saves all DML changes (INSERT, UPDATE, DELETE) made in the current transaction to the database."
  },
  {
    "id": "q17",
    "subject": "PL/SQL",
    "topic": "SQL Operations",
    "question": "Which command is used to undo all uncommitted DML changes in PL/SQL?",
    "options": ["UNDO", "ROLLBACK", "REVERT", "CANCEL"],
    "answer": 1,
    "explanation": "ROLLBACK undoes all uncommitted DML changes in the current transaction, reverting the database to its last committed state."
  },
  {
    "id": "q18",
    "subject": "PL/SQL",
    "topic": "SQL Operations",
    "question": "What does SAVEPOINT do in PL/SQL?",
    "options": ["Saves the entire database", "Marks a point in a transaction to which you can ROLLBACK", "Commits the transaction", "Creates a backup"],
    "answer": 1,
    "explanation": "SAVEPOINT marks a specific point within a transaction, allowing a partial ROLLBACK to that point without rolling back the entire transaction."
  },
  {
    "id": "q19",
    "subject": "PL/SQL",
    "topic": "Operators",
    "question": "Which operator is used for string concatenation in PL/SQL?",
    "options": ["+", "&", "||", "##"],
    "answer": 2,
    "explanation": "The || (double pipe) operator is used for string concatenation in PL/SQL. Example: 'Hello' || ' ' || 'World' produces 'Hello World'."
  },
  {
    "id": "q20",
    "subject": "PL/SQL",
    "topic": "Operators",
    "question": "Which relational operator means 'Not Equal To' in PL/SQL?",
    "options": ["!=", "!==", "<>", "Both A and C"],
    "answer": 3,
    "explanation": "In PL/SQL, both != and <> can be used to mean 'Not Equal To', though <> is the standard SQL operator."
  },
  {
    "id": "q21",
    "subject": "PL/SQL",
    "topic": "Conditional Statements",
    "question": "Which keyword ends an IF statement in PL/SQL?",
    "options": ["END", "ENDIF", "END IF", "STOP IF"],
    "answer": 2,
    "explanation": "An IF statement in PL/SQL is terminated with END IF; — note the space between END and IF."
  },
  {
    "id": "q22",
    "subject": "PL/SQL",
    "topic": "Conditional Statements",
    "question": "In PL/SQL, which clause is used for multiple condition checks within an IF statement?",
    "options": ["ELSE IF", "ELSEIF", "ELSIF", "ELIF"],
    "answer": 2,
    "explanation": "PL/SQL uses ELSIF (not ELSE IF or ELSEIF) for multiple condition checks within an IF-ELSIF-ELSE structure."
  },
  {
    "id": "q23",
    "subject": "PL/SQL",
    "topic": "Conditional Statements",
    "question": "What is the output of the following code: v_marks := 85; IF v_marks >= 90 THEN 'A'; ELSIF v_marks >= 75 THEN 'B'; ELSE 'C'; END IF;",
    "options": ["A", "B", "C", "NULL"],
    "answer": 1,
    "explanation": "Since v_marks = 85, the first condition (>= 90) is false. The ELSIF condition (>= 75) is true, so the output is 'B'."
  },
  {
    "id": "q24",
    "subject": "PL/SQL",
    "topic": "Loops",
    "question": "Which loop in PL/SQL is guaranteed to execute at least once?",
    "options": ["WHILE loop", "FOR loop", "Simple LOOP with EXIT WHEN", "None of the above"],
    "answer": 2,
    "explanation": "A simple LOOP with EXIT WHEN condition executes the body at least once before checking the exit condition (similar to do-while in other languages)."
  },
  {
    "id": "q25",
    "subject": "PL/SQL",
    "topic": "Loops",
    "question": "In a PL/SQL FOR loop, what is the correct syntax for iterating from 1 to 5?",
    "options": ["FOR i FROM 1 TO 5", "FOR i IN 1..5 LOOP", "FOR i = 1 TO 5 LOOP", "LOOP FOR i IN 1 TO 5"],
    "answer": 1,
    "explanation": "The correct PL/SQL FOR loop syntax is: FOR i IN 1..5 LOOP ... END LOOP; The range is specified with .. (double dot)."
  },
  {
    "id": "q26",
    "subject": "PL/SQL",
    "topic": "Loops",
    "question": "How do you exit a simple LOOP in PL/SQL?",
    "options": ["BREAK", "STOP", "EXIT WHEN condition", "RETURN"],
    "answer": 2,
    "explanation": "A simple LOOP in PL/SQL is exited using EXIT WHEN condition; which evaluates the condition and exits the loop when it becomes TRUE."
  },
  {
    "id": "q27",
    "subject": "PL/SQL",
    "topic": "Loops",
    "question": "A WHILE loop in PL/SQL checks the condition?",
    "options": ["After executing the loop body", "Before executing the loop body", "During each iteration", "Only once at the start"],
    "answer": 1,
    "explanation": "A WHILE loop checks the condition before executing the loop body. If the condition is FALSE from the start, the loop body never executes."
  },
  {
    "id": "q28",
    "subject": "PL/SQL",
    "topic": "Cursors",
    "question": "What is a cursor in PL/SQL?",
    "options": ["A pointer to a result set returned by a SELECT query", "A type of variable", "An exception handler", "A stored procedure"],
    "answer": 0,
    "explanation": "A cursor is a pointer to the result set returned by a SELECT query, allowing row-by-row processing of query results."
  },
  {
    "id": "q29",
    "subject": "PL/SQL",
    "topic": "Cursors",
    "question": "Which type of cursor is automatically created by Oracle for DML statements and single-row SELECT INTO?",
    "options": ["Explicit Cursor", "Ref Cursor", "Implicit Cursor", "Parameterized Cursor"],
    "answer": 2,
    "explanation": "Oracle automatically creates an Implicit Cursor for DML statements (INSERT, UPDATE, DELETE) and single-row SELECT INTO queries."
  },
  {
    "id": "q30",
    "subject": "PL/SQL",
    "topic": "Cursors",
    "question": "What is the correct order of operations when using an explicit cursor?",
    "options": ["FETCH → OPEN → CLOSE", "OPEN → FETCH → CLOSE", "DECLARE → OPEN → CLOSE → FETCH", "OPEN → CLOSE → FETCH"],
    "answer": 1,
    "explanation": "The correct order is: DECLARE the cursor, OPEN it (executes the query), FETCH rows one at a time, then CLOSE it after use."
  },
  {
    "id": "q31",
    "subject": "PL/SQL",
    "topic": "Cursors",
    "question": "Which cursor attribute returns TRUE if no rows were found by the last FETCH?",
    "options": ["%FOUND", "%NOTFOUND", "%ROWCOUNT", "%ISOPEN"],
    "answer": 1,
    "explanation": "%NOTFOUND returns TRUE when the last FETCH did not return a row. Used as the exit condition in cursor loops."
  },
  {
    "id": "q32",
    "subject": "PL/SQL",
    "topic": "Cursors",
    "question": "Which cursor attribute gives the total number of rows fetched so far?",
    "options": ["%FOUND", "%NOTFOUND", "%ROWCOUNT", "%ISOPEN"],
    "answer": 2,
    "explanation": "%ROWCOUNT returns the total number of rows fetched from the cursor so far during processing."
  },
  {
    "id": "q33",
    "subject": "PL/SQL",
    "topic": "Cursors",
    "question": "Which cursor attribute checks if a cursor is currently open?",
    "options": ["%FOUND", "%NOTFOUND", "%ROWCOUNT", "%ISOPEN"],
    "answer": 3,
    "explanation": "%ISOPEN returns TRUE if the cursor is currently open, FALSE otherwise. Useful for verifying cursor state before operations."
  },
  {
    "id": "q34",
    "subject": "PL/SQL",
    "topic": "Exception Handling",
    "question": "Which exception is raised when a SELECT INTO statement returns no rows?",
    "options": ["TOO_MANY_ROWS", "ZERO_DIVIDE", "NO_DATA_FOUND", "INVALID_NUMBER"],
    "answer": 2,
    "explanation": "NO_DATA_FOUND is raised when a SELECT INTO statement returns no rows from the database."
  },
  {
    "id": "q35",
    "subject": "PL/SQL",
    "topic": "Exception Handling",
    "question": "Which exception is raised when a SELECT INTO returns more than one row?",
    "options": ["NO_DATA_FOUND", "TOO_MANY_ROWS", "DUP_VAL_ON_INDEX", "INVALID_CURSOR"],
    "answer": 1,
    "explanation": "TOO_MANY_ROWS is raised when a SELECT INTO statement returns more than one row (it expects exactly one row)."
  },
  {
    "id": "q36",
    "subject": "PL/SQL",
    "topic": "Exception Handling",
    "question": "Which exception is raised when dividing by zero in PL/SQL?",
    "options": ["INVALID_NUMBER", "ARITHMETIC_ERROR", "ZERO_DIVIDE", "NUMERIC_OVERFLOW"],
    "answer": 2,
    "explanation": "ZERO_DIVIDE is the predefined PL/SQL exception raised when an attempt is made to divide a number by zero."
  },
  {
    "id": "q37",
    "subject": "PL/SQL",
    "topic": "Exception Handling",
    "question": "How is a user-defined exception typically raised in PL/SQL?",
    "options": ["THROW exception_name", "RAISE exception_name", "THROW NEW exception_name", "SIGNAL exception_name"],
    "answer": 1,
    "explanation": "User-defined exceptions are raised using the RAISE statement: RAISE exception_name;"
  },
  {
    "id": "q38",
    "subject": "PL/SQL",
    "topic": "Exception Handling",
    "question": "Which EXCEPTION handler catches all unhandled exceptions?",
    "options": ["WHEN OTHERS THEN", "WHEN ALL THEN", "WHEN ANY THEN", "WHEN DEFAULT THEN"],
    "answer": 0,
    "explanation": "WHEN OTHERS THEN is a catch-all exception handler in PL/SQL that catches any exception not specifically handled by other WHEN clauses."
  },
  {
    "id": "q39",
    "subject": "PL/SQL",
    "topic": "Procedures",
    "question": "How is a stored procedure executed in PL/SQL?",
    "options": ["RUN procedure_name", "CALL procedure_name", "EXEC procedure_name", "START procedure_name"],
    "answer": 2,
    "explanation": "A stored procedure is executed using EXEC procedure_name; (or EXECUTE procedure_name;) in SQL*Plus."
  },
  {
    "id": "q40",
    "subject": "PL/SQL",
    "topic": "Procedures",
    "question": "What keyword is used when creating a procedure that should replace an existing one with the same name?",
    "options": ["CREATE PROCEDURE", "CREATE OR REPLACE PROCEDURE", "ALTER PROCEDURE", "REPLACE PROCEDURE"],
    "answer": 1,
    "explanation": "CREATE OR REPLACE PROCEDURE is used to create a new procedure or replace an existing one with the same name without dropping it first."
  },
  {
    "id": "q41",
    "subject": "PL/SQL",
    "topic": "Procedures",
    "question": "Which parameter mode in a PL/SQL procedure allows values to be passed IN but not returned?",
    "options": ["OUT", "IN OUT", "IN", "RETURN"],
    "answer": 2,
    "explanation": "IN mode is the default parameter mode. Values can be passed into the procedure but cannot be modified or returned to the caller."
  },
  {
    "id": "q42",
    "subject": "PL/SQL",
    "topic": "Procedures",
    "question": "Which parameter mode in a PL/SQL procedure allows values to be returned to the caller?",
    "options": ["IN", "OUT", "PASS", "RETURN"],
    "answer": 1,
    "explanation": "OUT mode allows the procedure to return a value to the calling block through the parameter variable."
  },
  {
    "id": "q43",
    "subject": "PL/SQL",
    "topic": "Functions",
    "question": "What is the key difference between a PL/SQL function and a procedure?",
    "options": ["Functions can have parameters, procedures cannot", "Functions must return a value; procedures do not have to", "Procedures execute faster than functions", "Functions cannot use SQL statements"],
    "answer": 1,
    "explanation": "A PL/SQL function must return a value using the RETURN statement. A procedure does not have to return a value."
  },
  {
    "id": "q44",
    "subject": "PL/SQL",
    "topic": "Functions",
    "question": "Which clause is mandatory in a PL/SQL function definition?",
    "options": ["DECLARE", "EXCEPTION", "RETURN datatype", "BEGIN ONLY"],
    "answer": 2,
    "explanation": "A function definition must include RETURN datatype in its header, specifying what type of value the function will return."
  },
  {
    "id": "q45",
    "subject": "PL/SQL",
    "topic": "Functions",
    "question": "How can a PL/SQL function be called from a SQL query?",
    "options": ["EXEC function_name()", "Only from PL/SQL blocks", "SELECT function_name(args) FROM dual", "CALL function_name()"],
    "answer": 2,
    "explanation": "A PL/SQL function can be called from a SQL query: SELECT function_name(args) FROM dual; The DUAL table is a special single-row Oracle table."
  },
  {
    "id": "q46",
    "subject": "PL/SQL",
    "topic": "Packages",
    "question": "A PL/SQL package consists of which two components?",
    "options": ["Header and Footer", "Package Specification and Package Body", "Procedure and Function only", "DECLARE and BEGIN sections"],
    "answer": 1,
    "explanation": "A PL/SQL package has two parts: the Package Specification (declares public elements) and the Package Body (implements the code)."
  },
  {
    "id": "q47",
    "subject": "PL/SQL",
    "topic": "Packages",
    "question": "The Package Specification in PL/SQL primarily does what?",
    "options": ["Implements the logic of procedures and functions", "Declares the public interface (headers) of procedures and functions", "Handles exceptions", "Creates database tables"],
    "answer": 1,
    "explanation": "The Package Specification declares the public interface — it contains the headers of procedures, functions, types, and variables that are accessible from outside."
  },
  {
    "id": "q48",
    "subject": "PL/SQL",
    "topic": "Packages",
    "question": "What is the main advantage of using PL/SQL packages?",
    "options": ["They run faster than standalone procedures", "They group related procedures and functions for modular programming", "They do not require compilation", "They replace the need for triggers"],
    "answer": 1,
    "explanation": "Packages group related procedures, functions, variables, and types together, promoting modular programming, encapsulation, and code reusability."
  },
  {
    "id": "q49",
    "subject": "PL/SQL",
    "topic": "Triggers",
    "question": "What is a PL/SQL trigger?",
    "options": ["A type of cursor", "A named PL/SQL block that executes automatically in response to a database event", "A special kind of loop", "A user-defined exception"],
    "answer": 1,
    "explanation": "A trigger is a named PL/SQL block that fires automatically when a specified database event (INSERT, UPDATE, DELETE) occurs on a table."
  },
  {
    "id": "q50",
    "subject": "PL/SQL",
    "topic": "Triggers",
    "question": "Which type of trigger fires before the triggering DML event occurs?",
    "options": ["AFTER Trigger", "INSTEAD OF Trigger", "BEFORE Trigger", "ROW Trigger"],
    "answer": 2,
    "explanation": "A BEFORE trigger fires before the DML event (INSERT, UPDATE, DELETE) is executed on the table."
  },
  {
    "id": "q51",
    "subject": "PL/SQL",
    "topic": "Triggers",
    "question": "INSTEAD OF triggers are typically used on which database objects?",
    "options": ["Tables", "Sequences", "Views", "Stored Procedures"],
    "answer": 2,
    "explanation": "INSTEAD OF triggers are used on Views to handle DML operations that cannot be performed directly on complex views."
  },
  {
    "id": "q52",
    "subject": "PL/SQL",
    "topic": "Triggers",
    "question": "The FOR EACH ROW clause in a trigger definition means?",
    "options": ["The trigger fires once per DML statement", "The trigger fires once for each row affected by the DML statement", "The trigger fires for each table in the database", "The trigger loops through all records"],
    "answer": 1,
    "explanation": "FOR EACH ROW makes a trigger a row-level trigger, firing once for every row affected by the DML statement."
  },
  {
    "id": "q53",
    "subject": "PL/SQL",
    "topic": "Records",
    "question": "What is a PL/SQL RECORD?",
    "options": ["A single-column data type", "A composite data type that stores multiple related fields under one name", "A type of cursor", "A database table"],
    "answer": 1,
    "explanation": "A PL/SQL RECORD is a composite data type that groups multiple related fields (like columns of a table row) under a single variable name."
  },
  {
    "id": "q54",
    "subject": "PL/SQL",
    "topic": "Records",
    "question": "The %ROWTYPE attribute is used to declare a variable that?",
    "options": ["Holds the data type of a single column", "Represents an entire row of a table or cursor result", "Declares a collection type", "Creates a new table type"],
    "answer": 1,
    "explanation": "%ROWTYPE declares a variable that can hold an entire row from a table or cursor, with field names matching the column names."
  },
  {
    "id": "q55",
    "subject": "PL/SQL",
    "topic": "Collections",
    "question": "Which PL/SQL collection type has no upper bound limit on the number of elements?",
    "options": ["VARRAY", "Nested Table", "Index-by Table (Associative Array)", "Both B and C"],
    "answer": 3,
    "explanation": "Both Nested Tables and Index-by Tables (Associative Arrays) have no upper bound. VARRAYs have a fixed maximum size declared at creation."
  },
  {
    "id": "q56",
    "subject": "PL/SQL",
    "topic": "Collections",
    "question": "In the Nested Table collection: nums num_table := num_table(10, 20, 30); what does nums(1) return?",
    "options": ["20", "0", "30", "10"],
    "answer": 3,
    "explanation": "PL/SQL collections use 1-based indexing. nums(1) returns the first element, which is 10."
  },
  {
    "id": "q57",
    "subject": "PL/SQL",
    "topic": "Collections",
    "question": "A VARRAY in PL/SQL is a collection that?",
    "options": ["Has no size limit", "Has a fixed maximum size declared at creation time", "Can only store VARCHAR2 types", "Is indexed by a string key"],
    "answer": 1,
    "explanation": "A VARRAY (Variable-size Array) has a fixed maximum size declared when the type is created. It maintains insertion order."
  },
  {
    "id": "q58",
    "subject": "PL/SQL",
    "topic": "Dynamic SQL",
    "question": "What is Dynamic SQL used for in PL/SQL?",
    "options": ["Creating static stored procedures", "Executing SQL statements that are constructed at runtime", "Speeding up cursor processing", "Replacing exception handling"],
    "answer": 1,
    "explanation": "Dynamic SQL allows the construction and execution of SQL statements at runtime, useful when the SQL statement is not known at compile time."
  },
  {
    "id": "q59",
    "subject": "PL/SQL",
    "topic": "Dynamic SQL",
    "question": "Which statement is used to execute a Dynamic SQL string in PL/SQL?",
    "options": ["RUN IMMEDIATE", "EXECUTE IMMEDIATE", "DYNAMIC EXECUTE", "RUN SQL"],
    "answer": 1,
    "explanation": "EXECUTE IMMEDIATE is the PL/SQL command for executing a dynamically constructed SQL string at runtime."
  },
  {
    "id": "q60",
    "subject": "PL/SQL",
    "topic": "Procedures",
    "question": "Which parameter mode allows a PL/SQL procedure to both receive and return a value through the same parameter?",
    "options": ["IN", "OUT", "IN OUT", "BOTH"],
    "answer": 2,
    "explanation": "IN OUT mode allows a parameter to receive a value from the caller AND return a modified value back to the caller through the same parameter."
  },
  {
    "id": "q61",
    "subject": "PL/SQL",
    "topic": "Exception Handling",
    "question": "Which built-in function returns the error message associated with an exception in PL/SQL?",
    "options": ["SQLERRM", "SQLCODE", "SQLERROR", "SQLMESSAGE"],
    "answer": 0,
    "explanation": "SQLERRM returns the error message associated with the current or a specified Oracle error number. SQLCODE returns the numeric error code."
  },
  {
    "id": "q62",
    "subject": "PL/SQL",
    "topic": "Exception Handling",
    "question": "What is a user-defined exception in PL/SQL?",
    "options": ["An exception raised automatically by Oracle", "A custom exception declared by the programmer to handle business rule violations", "An exception from the DBMS_ERROR package", "An exception only used in triggers"],
    "answer": 1,
    "explanation": "User-defined exceptions are custom exceptions declared in the DECLARE section by the programmer to handle specific business logic errors."
  },
  {
    "id": "q63",
    "subject": "PL/SQL",
    "topic": "Cursors",
    "question": "A Cursor FOR LOOP in PL/SQL automatically performs which operations?",
    "options": ["Only OPEN and CLOSE", "OPEN, FETCH, and CLOSE automatically", "Only FETCH", "Only DECLARE and OPEN"],
    "answer": 1,
    "explanation": "A Cursor FOR LOOP automatically opens the cursor, fetches each row, and closes the cursor when done — simplifying explicit cursor management."
  },
  {
    "id": "q64",
    "subject": "PL/SQL",
    "topic": "SQL Operations",
    "question": "What does a DELETE statement in PL/SQL do?",
    "options": ["Removes all tables", "Removes rows from a table based on a WHERE condition", "Truncates the table", "Drops the table"],
    "answer": 1,
    "explanation": "DELETE removes specific rows from a table based on the WHERE condition. Without WHERE, it removes all rows (but can be rolled back, unlike TRUNCATE)."
  },
  {
    "id": "q65",
    "subject": "PL/SQL",
    "topic": "SQL Operations",
    "question": "Which SQL statement is used to modify existing data in a table?",
    "options": ["INSERT", "SELECT", "UPDATE", "ALTER"],
    "answer": 2,
    "explanation": "UPDATE modifies existing data in a table. Example: UPDATE employee SET salary = salary + 5000 WHERE emp_id = 101;"
  },
  {
    "id": "q66",
    "subject": "PL/SQL",
    "topic": "Best Practices",
    "question": "Why should cursors be closed after use in PL/SQL?",
    "options": ["To save the results permanently", "To free memory and release the database resources associated with the cursor", "To commit the transaction", "To convert implicit to explicit cursors"],
    "answer": 1,
    "explanation": "Closing cursors after use frees the memory and database resources (cursor context area) they occupy. Unclosed cursors can lead to resource exhaustion."
  },
  {
    "id": "q67",
    "subject": "PL/SQL",
    "topic": "Best Practices",
    "question": "Which best practice helps avoid hard-coded values in PL/SQL code?",
    "options": ["Using GOTO statements", "Using constants or package-level variables", "Using dynamic SQL for everything", "Avoiding parameters in procedures"],
    "answer": 1,
    "explanation": "Using constants or package-level variables instead of hard-coded values makes code maintainable — a value change only needs to be made in one place."
  },
  {
    "id": "q68",
    "subject": "PL/SQL",
    "topic": "Block Structure",
    "question": "Can PL/SQL blocks be nested inside one another?",
    "options": ["No, nesting is not allowed", "Yes, inner blocks can be placed within the BEGIN...END of outer blocks", "Only procedures can be nested", "Only functions can be nested"],
    "answer": 1,
    "explanation": "Yes, PL/SQL supports nested blocks — inner blocks can be placed within the BEGIN...END section of outer blocks, each with their own DECLARE and EXCEPTION sections."
  },
  {
    "id": "q69",
    "subject": "PL/SQL",
    "topic": "Triggers",
    "question": "Which pseudo-records :NEW and :OLD are available in DML triggers to access?",
    "options": [":NEW holds the old value; :OLD holds the new value after DML", ":NEW holds the new row data; :OLD holds the previous row data before DML", "Both hold the same data", "Only available in BEFORE triggers"],
    "answer": 1,
    "explanation": ":NEW holds the new values being inserted/updated; :OLD holds the previous values before update/delete. Together they enable before/after comparison in triggers."
  },
  {
    "id": "q70",
    "subject": "PL/SQL",
    "topic": "Real-World Applications",
    "question": "In the banking interest calculation example: principal=100000, rate=8, time=2. What is the simple interest?",
    "options": ["8000", "16000", "20000", "12000"],
    "answer": 1,
    "explanation": "Simple Interest = (P × R × T) / 100 = (100000 × 8 × 2) / 100 = 16000."
  },
  {
    "id": "q71",
    "subject": "PL/SQL",
    "topic": "Introduction",
    "question": "PL/SQL is primarily used in which type of enterprise systems?",
    "options": ["Web front-end development", "Mobile app development", "Banking, finance, insurance, and ERP systems", "Desktop GUI applications"],
    "answer": 2,
    "explanation": "PL/SQL is extensively used in banking, finance, insurance, ERP systems, and enterprise applications for implementing business logic within Oracle databases."
  },
  {
    "id": "q72",
    "subject": "PL/SQL",
    "topic": "Variables",
    "question": "What is the scope of a variable declared in the DECLARE section of a PL/SQL block?",
    "options": ["Only within the EXCEPTION section", "Throughout the entire PL/SQL block (BEGIN and EXCEPTION sections)", "Only within the BEGIN section", "Globally across all PL/SQL blocks"],
    "answer": 1,
    "explanation": "A variable declared in the DECLARE section is accessible throughout the entire block, including the BEGIN and EXCEPTION sections."
  },
  {
    "id": "q73",
    "subject": "PL/SQL",
    "topic": "SQL Operations",
    "question": "Which statement creates a new table in PL/SQL using Dynamic SQL?",
    "options": ["INSERT INTO new_table", "EXECUTE IMMEDIATE 'CREATE TABLE test(id NUMBER)'", "COMMIT TABLE test", "EXEC CREATE TABLE"],
    "answer": 1,
    "explanation": "DDL statements like CREATE TABLE cannot be executed directly in PL/SQL — they must be run using EXECUTE IMMEDIATE for dynamic SQL execution."
  },
  {
    "id": "q74",
    "subject": "PL/SQL",
    "topic": "Loops",
    "question": "Which loop is best when you know the exact number of iterations in advance?",
    "options": ["WHILE loop", "Simple LOOP", "FOR loop", "CURSOR loop"],
    "answer": 2,
    "explanation": "The FOR loop is ideal when the number of iterations is known in advance, as it automatically manages the loop counter variable."
  },
  {
    "id": "q75",
    "subject": "PL/SQL",
    "topic": "Data Types",
    "question": "In PL/SQL, what is the maximum length of a VARCHAR2 variable?",
    "options": ["255 characters", "2000 characters", "32767 characters", "4000 characters"],
    "answer": 2,
    "explanation": "In PL/SQL, VARCHAR2 can hold up to 32767 characters (compared to 4000 in SQL). This is a key difference between PL/SQL and SQL VARCHAR2."
  },
  {
    "id": "q76",
    "subject": "PL/SQL",
    "topic": "Packages",
    "question": "When a package is first called in a session, what happens to the package-level variables?",
    "options": ["They retain values from the last session", "They are initialized only once for that session", "They are deleted", "They must be manually initialized"],
    "answer": 1,
    "explanation": "Package-level variables are initialized once when the package is first loaded in a session and retain their values throughout that session."
  },
  {
    "id": "q77",
    "subject": "PL/SQL",
    "topic": "Cursors",
    "question": "What happens if you attempt to FETCH from a cursor that is not open?",
    "options": ["It returns NULL", "It raises an INVALID_CURSOR exception", "It opens the cursor automatically", "It returns 0 rows"],
    "answer": 1,
    "explanation": "Attempting to FETCH from a cursor that has not been opened raises the INVALID_CURSOR exception."
  },
  {
    "id": "q78",
    "subject": "PL/SQL",
    "topic": "Exception Handling",
    "question": "When an exception is raised and handled in the EXCEPTION section, where does execution continue after the handler?",
    "options": ["Back to the statement that raised the error", "At the next statement after the one that raised the error", "After the END of the current block", "At the beginning of the BEGIN section"],
    "answer": 2,
    "explanation": "After an exception is handled in the EXCEPTION section, control passes to the statement after the END of the current block — not back into the BEGIN section."
  },
  {
    "id": "q79",
    "subject": "PL/SQL",
    "topic": "Functions",
    "question": "Can a PL/SQL function be used directly in a SQL WHERE clause?",
    "options": ["No, never", "Yes, if it does not perform DML operations", "Only if it returns a NUMBER", "Only in Oracle 12c and above"],
    "answer": 1,
    "explanation": "A PL/SQL function can be used in SQL statements (SELECT, WHERE, etc.) as long as it is deterministic and does not perform DML operations that would violate SQL restrictions."
  },
  {
    "id": "q80",
    "subject": "PL/SQL",
    "topic": "Triggers",
    "question": "A statement-level trigger (without FOR EACH ROW) fires?",
    "options": ["Once for each row affected", "Once per DML statement, regardless of the number of rows affected", "Only for SELECT statements", "Only when the trigger is explicitly called"],
    "answer": 1,
    "explanation": "A statement-level trigger fires once per DML statement, regardless of how many rows are affected. A row-level trigger (FOR EACH ROW) fires once per row."
  },
  {
    "id": "q81",
    "subject": "PL/SQL",
    "topic": "Transaction Control",
    "question": "If you issue a ROLLBACK TO SAVEPOINT sp1, what happens to changes made after sp1?",
    "options": ["They are permanently saved", "They are rolled back; only changes after sp1 are undone", "The entire transaction is rolled back", "Only inserts are rolled back"],
    "answer": 1,
    "explanation": "ROLLBACK TO SAVEPOINT sp1 undoes all changes made after the savepoint sp1 was set, while changes made before sp1 remain intact."
  },
  {
    "id": "q82",
    "subject": "PL/SQL",
    "topic": "Introduction",
    "question": "Which of the following is a modular programming feature of PL/SQL?",
    "options": ["SELECT statements", "Packages, Procedures, and Functions", "COMMIT and ROLLBACK", "Arithmetic operators"],
    "answer": 1,
    "explanation": "PL/SQL supports modular programming through Packages, Procedures, and Functions, which encapsulate related code for reuse and maintainability."
  },
  {
    "id": "q83",
    "subject": "PL/SQL",
    "topic": "Cursors",
    "question": "What is a Parameterized Cursor in PL/SQL?",
    "options": ["A cursor that accepts parameters to filter its query at open time", "A cursor that returns parameters", "A cursor that loops automatically", "A cursor with OUT parameters"],
    "answer": 0,
    "explanation": "A Parameterized Cursor accepts parameters when it is opened (OPEN cursor_name(parameter)), allowing the same cursor to be used with different filter values."
  },
  {
    "id": "q84",
    "subject": "PL/SQL",
    "topic": "Block Structure",
    "question": "What is the purpose of the forward slash (/) after a PL/SQL block in SQL*Plus?",
    "options": ["Terminates the SQL session", "Divides two blocks", "Executes the PL/SQL block", "Comments out the code"],
    "answer": 2,
    "explanation": "In SQL*Plus, the forward slash (/) on its own line signals SQL*Plus to execute the PL/SQL block that was just entered."
  },
  {
    "id": "q85",
    "subject": "PL/SQL",
    "topic": "Exception Handling",
    "question": "What does SQLCODE return in a PL/SQL exception handler?",
    "options": ["The error message text", "The numeric error code of the current exception", "The name of the exception", "The line number of the error"],
    "answer": 1,
    "explanation": "SQLCODE returns the numeric Oracle error code associated with the most recently raised exception in PL/SQL."
  },
  {
    "id": "q86",
    "subject": "PL/SQL",
    "topic": "Records",
    "question": "How do you access a specific field in a PL/SQL RECORD variable?",
    "options": ["record_name[field_name]", "record_name->field_name", "record_name.field_name", "record_name::field_name"],
    "answer": 2,
    "explanation": "Fields in a PL/SQL RECORD are accessed using dot notation: record_name.field_name. Example: v_emp.emp_name"
  },
  {
    "id": "q87",
    "subject": "PL/SQL",
    "topic": "Functions",
    "question": "What is the DUAL table in Oracle used for?",
    "options": ["Storing employee records", "A special single-row, single-column table used for evaluating expressions", "A backup table", "A system log table"],
    "answer": 1,
    "explanation": "DUAL is a special Oracle table with one row and one column. It is used to evaluate expressions, call functions, or test SQL without needing a real table."
  },
  {
    "id": "q88",
    "subject": "PL/SQL",
    "topic": "Loops",
    "question": "What is the output of: FOR i IN REVERSE 1..3 LOOP DBMS_OUTPUT.PUT_LINE(i); END LOOP;?",
    "options": ["1 2 3", "3 2 1", "0 1 2", "Error"],
    "answer": 1,
    "explanation": "Using REVERSE in a FOR loop iterates in reverse order. FOR i IN REVERSE 1..3 prints 3, then 2, then 1."
  },
  {
    "id": "q89",
    "subject": "PL/SQL",
    "topic": "Packages",
    "question": "Can the Package Body exist without the Package Specification?",
    "options": ["Yes, independently", "No, the Package Body requires the Package Specification to exist first", "Only for procedures", "Only in Oracle 19c+"],
    "answer": 1,
    "explanation": "The Package Body cannot exist independently — the Package Specification must be created first as it defines the public interface the Body implements."
  },
  {
    "id": "q90",
    "subject": "PL/SQL",
    "topic": "Introduction",
    "question": "PL/SQL enhances security through which of the following?",
    "options": ["Stored procedures that limit direct table access", "Encrypting all queries automatically", "Blocking all network connections", "Disabling SELECT statements"],
    "answer": 0,
    "explanation": "PL/SQL enhances security by allowing stored procedures and functions to encapsulate business logic, limiting direct table access and enforcing controlled data manipulation."
  },
  {
    "id": "q91",
    "subject": "PL/SQL",
    "topic": "Variables",
    "question": "A variable declared as NOT NULL in PL/SQL must be?",
    "options": ["Initialized later in the BEGIN section", "Given a value at declaration time", "Declared with a CONSTANT keyword", "Assigned NULL initially"],
    "answer": 1,
    "explanation": "A NOT NULL variable must be initialized at the time of declaration. Declaring a NOT NULL variable without a value will cause a compile error."
  },
  {
    "id": "q92",
    "subject": "PL/SQL",
    "topic": "Triggers",
    "question": "Can a trigger call a stored procedure in PL/SQL?",
    "options": ["No, triggers cannot call procedures", "Yes, triggers can call stored procedures within their body", "Only BEFORE triggers can call procedures", "Only AFTER triggers can call procedures"],
    "answer": 1,
    "explanation": "Yes, a PL/SQL trigger can call stored procedures and functions within its trigger body, enabling reuse of complex business logic."
  },
  {
    "id": "q93",
    "subject": "PL/SQL",
    "topic": "Exception Handling",
    "question": "What is the RAISE_APPLICATION_ERROR procedure used for in PL/SQL?",
    "options": ["Raising predefined Oracle exceptions", "Creating user-defined error messages with a custom error number (-20000 to -20999)", "Logging exceptions to a file", "Automatically handling exceptions"],
    "answer": 1,
    "explanation": "RAISE_APPLICATION_ERROR allows you to create custom error messages with error numbers in the range -20000 to -20999, which appear like Oracle errors to the caller."
  },
  {
    "id": "q94",
    "subject": "PL/SQL",
    "topic": "Collections",
    "question": "Which PL/SQL collection type can use a string (VARCHAR2) as its index?",
    "options": ["Nested Table", "VARRAY", "Associative Array (Index-by Table)", "All of the above"],
    "answer": 2,
    "explanation": "An Associative Array (Index-by Table) can use either a PLS_INTEGER or a VARCHAR2 as its index key, making it more flexible than VARRAY or Nested Tables."
  },
  {
    "id": "q95",
    "subject": "PL/SQL",
    "topic": "Dynamic SQL",
    "question": "Which of the following CANNOT be done with static SQL in PL/SQL and requires Dynamic SQL?",
    "options": ["SELECT INTO", "UPDATE statements", "DDL statements like CREATE TABLE", "INSERT with COMMIT"],
    "answer": 2,
    "explanation": "DDL statements (CREATE, DROP, ALTER) cannot be executed directly in static PL/SQL. They require EXECUTE IMMEDIATE (Dynamic SQL)."
  },
  {
    "id": "q96",
    "subject": "PL/SQL",
    "topic": "Best Practices",
    "question": "Which of the following is a PL/SQL best practice for naming variables?",
    "options": ["Use single-letter names for brevity", "Use prefixes like v_ for variables, c_ for constants, p_ for parameters", "Name all variables 'temp'", "Avoid naming conventions to save time"],
    "answer": 1,
    "explanation": "Using naming prefixes like v_ for variables, c_ for constants, and p_ for parameters is a PL/SQL best practice that improves code readability and maintainability."
  },
  {
    "id": "q97",
    "subject": "PL/SQL",
    "topic": "Cursors",
    "question": "What is the REF CURSOR in PL/SQL?",
    "options": ["A static cursor with a fixed query", "A cursor variable that can reference different queries at runtime", "A cursor used only in procedures", "A cursor that stores values permanently"],
    "answer": 1,
    "explanation": "A REF CURSOR (Reference Cursor) is a cursor variable that can reference different SQL queries at runtime, enabling flexible result set passing between programs."
  },
  {
    "id": "q98",
    "subject": "PL/SQL",
    "topic": "Transaction Control",
    "question": "In PL/SQL, what happens to uncommitted transactions when a session terminates abnormally?",
    "options": ["They are automatically committed", "They are automatically rolled back by Oracle", "They are saved to a pending queue", "They remain uncommitted indefinitely"],
    "answer": 1,
    "explanation": "If a session terminates abnormally (crash, disconnect), Oracle automatically rolls back all uncommitted transactions to maintain database consistency."
  },
  {
    "id": "q99",
    "subject": "PL/SQL",
    "topic": "Introduction",
    "question": "What does the || operator produce in the expression: 'Name:' || v_name where v_name = 'John'?",
    "options": ["'Name:John' with a space", "'Name:John'", "Name: John", "NULL"],
    "answer": 1,
    "explanation": "The || concatenation operator joins strings directly. 'Name:' || 'John' produces 'Name:John'. To add a space, you'd use 'Name: ' || v_name."
  },
  {
    "id": "q100",
    "subject": "PL/SQL",
    "topic": "Block Structure",
    "question": "Which section of a PL/SQL block is optional but important for error management?",
    "options": ["BEGIN", "END", "DECLARE", "EXCEPTION"],
    "answer": 3,
    "explanation": "The EXCEPTION section is optional but critically important for handling runtime errors gracefully. Without it, unhandled exceptions propagate to the calling environment."
  }
]
```
