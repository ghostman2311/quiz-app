# MCQ: Oracle DBA Concepts

```json
[
  {
    "id": "q1",
    "subject": "Oracle DBA",
    "topic": "RDBMS Fundamentals",
    "question": "What is the advantage of an RDBMS?",
    "options": ["Storage space is saved", "Integrity of data is maintained", "Both storage savings and integrity maintenance", "None of the above"],
    "answer": 2,
    "explanation": "The relational model brings two large benefits: data is stored once and shared (saving storage space) and the system enforces integrity rules (maintaining data integrity)."
  },
  {
    "id": "q2",
    "subject": "Oracle DBA",
    "topic": "RDBMS Fundamentals",
    "question": "Which RDBMS product is developed by IBM?",
    "options": ["Oracle", "MySQL", "DB2", "Sybase"],
    "answer": 2,
    "explanation": "DB2 is IBM's relational database management system, while Oracle is from Oracle Corporation, MySQL was originally MySQL AB (now Oracle), and Sybase is from SAP."
  },
  {
    "id": "q3",
    "subject": "Oracle DBA",
    "topic": "RDBMS Fundamentals",
    "question": "What does SQL stand for?",
    "options": ["Strong Query Language", "Structured Query Language", "Schema Query Language", "Social Query Language"],
    "answer": 1,
    "explanation": "SQL stands for Structured Query Language, the standard language for defining and manipulating relational data."
  },
  {
    "id": "q4",
    "subject": "Oracle DBA",
    "topic": "RDBMS Fundamentals",
    "question": "What is a record in RDBMS terminology also called?",
    "options": ["Domain", "Row (or tuple)", "Attribute", "Instance"],
    "answer": 1,
    "explanation": "In relational terminology, a single record (one complete entry) is called a row, or tuple."
  },
  {
    "id": "q5",
    "subject": "Oracle DBA",
    "topic": "RDBMS Fundamentals",
    "question": "Which SQL statement is used to define a new table?",
    "options": ["INSERT", "CREATE", "ADD", "DRAW"],
    "answer": 1,
    "explanation": "The CREATE statement (part of DDL - Data Definition Language) is used to define a new table or other database objects."
  },
  {
    "id": "q6",
    "subject": "Oracle DBA",
    "topic": "RDBMS Fundamentals",
    "question": "Which SQL sub-language includes GRANT and REVOKE statements?",
    "options": ["DDL (Data Definition Language)", "DML (Data Manipulation Language)", "DCL (Data Control Language)", "TCL (Transaction Control Language)"],
    "answer": 2,
    "explanation": "DCL (Data Control Language) grants and revokes privileges, controlling access to database objects."
  },
  {
    "id": "q7",
    "subject": "Oracle DBA",
    "topic": "DBA Role & Installation",
    "question": "What is the primary responsibility of a DBA?",
    "options": ["Recovering the database", "Backing up the database", "Managing the database", "All of the above"],
    "answer": 3,
    "explanation": "The DBA's role is broad: installing software, creating databases, managing users and security, monitoring performance, and backing up/recovering the database — all of the above."
  },
  {
    "id": "q8",
    "subject": "Oracle DBA",
    "topic": "DBA Role & Installation",
    "question": "What is the historically minimum free RAM required for installing Oracle?",
    "options": ["4 GB", "2 GB", "8 GB", "16 GB"],
    "answer": 1,
    "explanation": "Historically a minimum of about 2 GB of free RAM has been required for Oracle installation, with more recommended for production use."
  },
  {
    "id": "q9",
    "subject": "Oracle DBA",
    "topic": "DBA Role & Installation",
    "question": "What is the default TCP port for the Oracle Listener?",
    "options": ["1521", "8080", "3306", "1158"],
    "answer": 0,
    "explanation": "The default TCP port for the Oracle Listener, which client programs use to reach the database, is 1521."
  },
  {
    "id": "q10",
    "subject": "Oracle DBA",
    "topic": "DBA Role & Installation",
    "question": "What is the recommended default character set in Oracle 12c?",
    "options": ["AL32UTF8", "WE8ISO8859P1", "UTF8", "US7ASCII"],
    "answer": 0,
    "explanation": "AL32UTF8, a Unicode encoding supporting virtually every language, is the recommended default character set in Oracle 12c."
  },
  {
    "id": "q11",
    "subject": "Oracle DBA",
    "topic": "DBA Role & Installation",
    "question": "Which tool is used to install Oracle software, laying it down into an Oracle Home directory?",
    "options": ["DBCA", "Oracle Universal Installer (OUI)", "NETCA", "RMAN"],
    "answer": 1,
    "explanation": "The Oracle Universal Installer (OUI) is the graphical tool that performs the Oracle software installation, laying down files into the Oracle Home directory."
  },
  {
    "id": "q12",
    "subject": "Oracle DBA",
    "topic": "Server Architecture",
    "question": "What is the key difference between an Oracle instance and an Oracle database?",
    "options": ["There is no difference; they are the same", "The instance is memory + background processes (temporary); the database is the physical files on disk (permanent)", "The database is temporary; the instance is permanent", "The instance only exists on Windows"],
    "answer": 1,
    "explanation": "The instance is the set of memory areas and background processes running while the database is up (temporary). The database is the set of physical files on disk (permanent)."
  },
  {
    "id": "q13",
    "subject": "Oracle DBA",
    "topic": "Server Architecture",
    "question": "What is the SGA in Oracle architecture?",
    "options": ["A private memory area for each connection", "A large shared memory area used by the instance", "A type of data file", "A backup utility"],
    "answer": 1,
    "explanation": "The System Global Area (SGA) is a large shared memory area allocated when the instance starts and shared by every session connected to the instance."
  },
  {
    "id": "q14",
    "subject": "Oracle DBA",
    "topic": "Server Architecture",
    "question": "What is the PGA in Oracle architecture?",
    "options": ["A shared memory area for all sessions", "A private memory area allocated separately for each server process", "A type of control file", "A logical storage container"],
    "answer": 1,
    "explanation": "The Program Global Area (PGA) is a private memory area allocated separately for each server process, never shared between sessions."
  },
  {
    "id": "q15",
    "subject": "Oracle DBA",
    "topic": "Memory Structures",
    "question": "Which memory structure stores recently executed SQL/PL/SQL code along with its execution plan?",
    "options": ["Dictionary cache", "DB buffer cache", "Library cache", "Result cache"],
    "answer": 2,
    "explanation": "The library cache (within the shared pool) stores recently executed SQL and PL/SQL code together with the execution plan that Oracle worked out for it."
  },
  {
    "id": "q16",
    "subject": "Oracle DBA",
    "topic": "Memory Structures",
    "question": "What is the PGA primarily used for?",
    "options": ["Storing SQL statements", "Sorting/hashing operations and holding session variables and open cursor state", "Storing the data dictionary", "Caching database blocks"],
    "answer": 1,
    "explanation": "The PGA is used chiefly as a work area, above all for sorting and hashing operations, and to hold session variables and the state of open cursors."
  },
  {
    "id": "q17",
    "subject": "Oracle DBA",
    "topic": "Memory Structures",
    "question": "What parameter is set when using Automatic Shared Memory Management (ASMM)?",
    "options": ["PGA_TARGET only", "SGA_TARGET", "MEMORY_LIMIT", "DB_CACHE_SIZE manually for each pool"],
    "answer": 1,
    "explanation": "With ASMM, you set a single target, SGA_TARGET, and Oracle automatically distributes that memory among the SGA pools, re-balancing as workload changes."
  },
  {
    "id": "q18",
    "subject": "Oracle DBA",
    "topic": "Background Processes",
    "question": "Which background process writes dirty buffers from the database buffer cache to disk?",
    "options": ["SMON", "DBWn (Database Writer)", "ARCH", "PMON"],
    "answer": 1,
    "explanation": "DBWn (Database Writer) writes dirty (modified) buffers from the database buffer cache to the data files on disk."
  },
  {
    "id": "q19",
    "subject": "Oracle DBA",
    "topic": "Background Processes",
    "question": "What is the function of the ARCH background process?",
    "options": ["Archives redo logs", "Writes data files", "Cleans up failed processes", "Manages memory pools"],
    "answer": 0,
    "explanation": "ARCH (Archiver) is responsible for copying filled redo log files to an archive location, enabling point-in-time recovery when archivelog mode is enabled."
  },
  {
    "id": "q20",
    "subject": "Oracle DBA",
    "topic": "Background Processes",
    "question": "Which background process performs instance recovery automatically when the database starts after an abnormal shutdown?",
    "options": ["DBWn", "ARCH", "SMON", "LGWR"],
    "answer": 2,
    "explanation": "SMON (System Monitor) performs automatic instance recovery on startup after an abnormal termination, such as after SHUTDOWN ABORT."
  },
  {
    "id": "q21",
    "subject": "Oracle DBA",
    "topic": "Physical Storage",
    "question": "An Oracle data block is composed of which of the following?",
    "options": ["OS blocks", "Extents", "Segments", "Tablespaces"],
    "answer": 0,
    "explanation": "An Oracle data block, the smallest unit of I/O for the database, is made up of one or more operating-system (OS) blocks."
  },
  {
    "id": "q22",
    "subject": "Oracle DBA",
    "topic": "Physical Storage",
    "question": "Which of the following is NOT part of the physical structure of an Oracle database?",
    "options": ["Data file", "Control file", "Backup set", "Redo log file"],
    "answer": 2,
    "explanation": "A backup set (produced by RMAN) is a copy taken for safekeeping; it is not part of the live physical structure of the database, unlike data files, control files, and redo logs."
  },
  {
    "id": "q23",
    "subject": "Oracle DBA",
    "topic": "Physical Storage",
    "question": "What is the maximum size of an Oracle data file in 12c using a bigfile tablespace?",
    "options": ["128 TB", "32 TB", "64 TB", "16 TB"],
    "answer": 0,
    "explanation": "Using a bigfile tablespace in Oracle 12c, a single data file can grow up to about 128 TB."
  },
  {
    "id": "q24",
    "subject": "Oracle DBA",
    "topic": "Physical Storage",
    "question": "What is the default Oracle data block size?",
    "options": ["4 KB", "8 KB", "16 KB", "32 KB"],
    "answer": 1,
    "explanation": "The default Oracle data block size is 8 KB, though it can be configured differently at database creation."
  },
  {
    "id": "q25",
    "subject": "Oracle DBA",
    "topic": "Logical Storage & Tablespaces",
    "question": "Which tablespace is the container of the data dictionary?",
    "options": ["SYSAUX", "SYSTEM", "UNDO", "USER"],
    "answer": 1,
    "explanation": "The SYSTEM tablespace is the container of the data dictionary — the internal tables that describe the database itself."
  },
  {
    "id": "q26",
    "subject": "Oracle DBA",
    "topic": "Logical Storage & Tablespaces",
    "question": "Which of the following are logical storage structures in Oracle?",
    "options": ["Tablespace only", "Segments only", "Extents only", "Tablespace, Segments, and Extents (all of them)"],
    "answer": 3,
    "explanation": "Tablespaces, segments, and extents are all logical storage structures in Oracle, forming a hierarchy from data block to extent to segment to tablespace."
  },
  {
    "id": "q27",
    "subject": "Oracle DBA",
    "topic": "Logical Storage & Tablespaces",
    "question": "The size of a tablespace is determined by what?",
    "options": ["The size of the data file(s)", "The size of the backup", "The size of the table", "The size of the indexes"],
    "answer": 0,
    "explanation": "A tablespace is a logical container physically made up of one or more data files. To enlarge a tablespace, you enlarge or add data files."
  },
  {
    "id": "q28",
    "subject": "Oracle DBA",
    "topic": "Logical Storage & Tablespaces",
    "question": "What is the purpose of the TEMP tablespace?",
    "options": ["Stores permanent user data", "Stores temporary data such as data from large sorts", "Stores rollback/undo data", "Stores the data dictionary"],
    "answer": 1,
    "explanation": "The TEMP tablespace stores temporary data created during operations such as large sorts. It does not hold permanent user data."
  },
  {
    "id": "q29",
    "subject": "Oracle DBA",
    "topic": "Control Files & Redo Logs",
    "question": "A redo log group can be dropped only if it is?",
    "options": ["Active", "Inactive", "Current", "Both current and active"],
    "answer": 1,
    "explanation": "A redo log group can be dropped only when it is inactive — you cannot drop a group that is currently in use (current/active) or still needed for recovery."
  },
  {
    "id": "q30",
    "subject": "Oracle DBA",
    "topic": "Control Files & Redo Logs",
    "question": "Which statement about Oracle control files is true?",
    "options": ["A database can have only one control file", "A database must have at least two control files", "A database may have zero or more control files", "A database must have at least one control file"],
    "answer": 3,
    "explanation": "A database must have at least one control file. In practice, Oracle multiplexes several identical copies on different disks for safety."
  },
  {
    "id": "q31",
    "subject": "Oracle DBA",
    "topic": "Control Files & Redo Logs",
    "question": "A database's overall structure (names and locations of data files, redo logs, database name) is maintained in which file?",
    "options": ["Redo log file", "Data file", "Control file", "Parameter file"],
    "answer": 2,
    "explanation": "The control file records the database's overall structure, including the names and locations of data files and redo log files, plus the database name and creation time."
  },
  {
    "id": "q32",
    "subject": "Oracle DBA",
    "topic": "Control Files & Redo Logs",
    "question": "Which file type is used during the recovery process when a database fails?",
    "options": ["Control file", "Redo log file", "Parameter file", "Tablespace file"],
    "answer": 1,
    "explanation": "Redo log files store the stream of changes made to the database, and they are used during recovery — Oracle replays the redo to bring data files back to a consistent state."
  },
  {
    "id": "q33",
    "subject": "Oracle DBA",
    "topic": "Control Files & Redo Logs",
    "question": "Which Oracle dynamic performance view shows the status of each redo log group?",
    "options": ["V$LOG", "V$LOGFILE", "V$LOG_HISTORY", "V$DATABASE"],
    "answer": 0,
    "explanation": "V$LOG shows the status of each redo log group (CURRENT, ACTIVE, INACTIVE), while V$LOGFILE lists the individual member files of each group."
  },
  {
    "id": "q34",
    "subject": "Oracle DBA",
    "topic": "Undo and Redo",
    "question": "Which operation requires undo data?",
    "options": ["Committing a transaction", "Recording a transaction to redo log files", "Rolling back a transaction", "Rolling forward during instance recovery"],
    "answer": 2,
    "explanation": "Rolling back a transaction requires undo data, which allows a user to discard uncommitted changes and return the data to how it was before the transaction."
  },
  {
    "id": "q35",
    "subject": "Oracle DBA",
    "topic": "Undo and Redo",
    "question": "Where is redo data stored in Oracle?",
    "options": ["UNDO tablespace", "Redo log files", "SYSTEM tablespace", "TEMP tablespace"],
    "answer": 1,
    "explanation": "Redo, used to repeat changes during recovery, is stored in the redo log files. Undo, used to reverse changes, is stored in the UNDO tablespace."
  },
  {
    "id": "q36",
    "subject": "Oracle DBA",
    "topic": "Undo and Redo",
    "question": "What additional capability does undo data provide besides rollback?",
    "options": ["Faster query execution", "Read consistency, so a long-running query sees data as it was when the query began", "Automatic backups", "Data compression"],
    "answer": 1,
    "explanation": "Undo also provides read consistency, ensuring a long-running query sees the data exactly as it appeared at the moment the query began, regardless of subsequent changes."
  },
  {
    "id": "q37",
    "subject": "Oracle DBA",
    "topic": "Starting and Stopping the Instance",
    "question": "Which command is used to start an Oracle database instance?",
    "options": ["STARTUP", "OPEN", "BEGIN", "DBCA"],
    "answer": 0,
    "explanation": "The STARTUP command is used to start an Oracle database instance, moving it through the NOMOUNT, MOUNT, and OPEN states."
  },
  {
    "id": "q38",
    "subject": "Oracle DBA",
    "topic": "Starting and Stopping the Instance",
    "question": "In which state is the SGA allocated and background processes started, but no database files touched yet?",
    "options": ["OPEN", "MOUNT", "NOMOUNT", "SHUTDOWN"],
    "answer": 2,
    "explanation": "In the NOMOUNT state, the instance is started — the SGA is allocated and background processes start — and the parameter file is read, but no database files are touched yet."
  },
  {
    "id": "q39",
    "subject": "Oracle DBA",
    "topic": "Starting and Stopping the Instance",
    "question": "At which stage can a database be brought into archivelog mode?",
    "options": ["Open stage", "Closed stage", "Mount stage", "Nomount stage"],
    "answer": 2,
    "explanation": "Changing the database to archivelog mode is done at the MOUNT stage, because the control file must be available but the database must not be open."
  },
  {
    "id": "q40",
    "subject": "Oracle DBA",
    "topic": "Starting and Stopping the Instance",
    "question": "At which stage should a database be to perform a cold (offline) backup?",
    "options": ["Open stage", "No-mount stage", "Mount stage", "Shutdown stage"],
    "answer": 3,
    "explanation": "A cold backup is taken while the database is cleanly shut down, so it corresponds to the shutdown stage."
  },
  {
    "id": "q41",
    "subject": "Oracle DBA",
    "topic": "Starting and Stopping the Instance",
    "question": "What is a consequence of executing SHUTDOWN ABORT?",
    "options": ["The database files are synchronized cleanly", "Uncommitted changes are not rolled back", "The database closes but the instance remains started", "Database buffers are written cleanly to disk"],
    "answer": 1,
    "explanation": "SHUTDOWN ABORT terminates the instance immediately without a clean close. Uncommitted changes are not rolled back; SMON performs instance recovery on the next startup."
  },
  {
    "id": "q42",
    "subject": "Oracle DBA",
    "topic": "Parameter Files",
    "question": "In which Oracle version was the SPFILE introduced?",
    "options": ["8i", "9i", "10g", "12c"],
    "answer": 1,
    "explanation": "The SPFILE (Server Parameter File) was introduced in Oracle 9i, allowing parameters to be changed with ALTER SYSTEM and persist across restarts."
  },
  {
    "id": "q43",
    "subject": "Oracle DBA",
    "topic": "Parameter Files",
    "question": "What is the difference between PFILE and SPFILE?",
    "options": ["PFILE is binary; SPFILE is text", "PFILE is a plain text file edited by hand; SPFILE is binary and managed by the server", "They are identical", "PFILE is newer than SPFILE"],
    "answer": 1,
    "explanation": "PFILE (init.ora) is an older plain text file edited manually by the DBA. SPFILE is a binary file managed by the server, allowing dynamic parameter changes that persist."
  },
  {
    "id": "q44",
    "subject": "Oracle DBA",
    "topic": "Parameter Files",
    "question": "Which parameter is used to set the database name in the parameter file?",
    "options": ["dbname", "db_name", "database_name", "name"],
    "answer": 1,
    "explanation": "The db_name parameter sets the database name in the Oracle parameter file (PFILE/SPFILE)."
  },
  {
    "id": "q45",
    "subject": "Oracle DBA",
    "topic": "Parameter Files",
    "question": "Which Oracle parameter defines the maximum number of operating-system processes the instance may start?",
    "options": ["PROCESSES", "SESSIONS", "MAX_PROCESSES", "TRANSACTIONS"],
    "answer": 0,
    "explanation": "The PROCESSES parameter sets the maximum number of operating-system processes the instance may start. The related SESSIONS parameter limits concurrent sessions."
  },
  {
    "id": "q46",
    "subject": "Oracle DBA",
    "topic": "Database Creation & Tools",
    "question": "Which tool is the standard graphical utility used to create a database after installing Oracle?",
    "options": ["RMAN", "DBCA", "OUI", "OEM"],
    "answer": 1,
    "explanation": "The Database Configuration Assistant (DBCA) is the standard graphical utility used to create, configure, and remove databases after Oracle software installation."
  },
  {
    "id": "q47",
    "subject": "Oracle DBA",
    "topic": "Database Creation & Tools",
    "question": "Which tool is used for creating the listener and TNS entries?",
    "options": ["DBCA", "NETCA", "OUI", "RMAN"],
    "answer": 1,
    "explanation": "The Network Configuration Assistant (NETCA) is used to create the listener and the TNS (network naming) entries that clients use to find the database."
  },
  {
    "id": "q48",
    "subject": "Oracle DBA",
    "topic": "Database Creation & Tools",
    "question": "Which tool performs backup and recovery operations in Oracle?",
    "options": ["DBCA", "NETCA", "RMAN", "OEM"],
    "answer": 2,
    "explanation": "RMAN (Recovery Manager) is Oracle's dedicated tool for performing backup and recovery operations."
  },
  {
    "id": "q49",
    "subject": "Oracle DBA",
    "topic": "Database Creation & Tools",
    "question": "Which tool provides a web-based console for monitoring and administration?",
    "options": ["DBCA", "RMAN", "Oracle Enterprise Manager (OEM)", "NETCA"],
    "answer": 2,
    "explanation": "Oracle Enterprise Manager (OEM) provides a web-based console for monitoring and administering Oracle databases."
  },
  {
    "id": "q50",
    "subject": "Oracle DBA",
    "topic": "Users, Privileges & Roles",
    "question": "Which accounts are considered administrative users in Oracle?",
    "options": ["SYSTEM only", "SYS only", "HR only", "Both SYS and SYSTEM"],
    "answer": 3,
    "explanation": "SYS owns the data dictionary and is the most powerful account; SYSTEM is also an administrative account for routine DBA tasks. Both are administrative users."
  },
  {
    "id": "q51",
    "subject": "Oracle DBA",
    "topic": "Users, Privileges & Roles",
    "question": "Among CREATE USER, SELECT, CREATE TABLESPACE, and DROP ANY TABLE, which is an object privilege?",
    "options": ["CREATE USER", "SELECT", "CREATE TABLESPACE", "DROP ANY TABLE"],
    "answer": 1,
    "explanation": "SELECT is an object privilege (action on a specific object). CREATE USER, CREATE TABLESPACE, and DROP ANY TABLE are all system privileges (database-wide actions)."
  },
  {
    "id": "q52",
    "subject": "Oracle DBA",
    "topic": "Users, Privileges & Roles",
    "question": "A user can pass on a received object privilege to another user only if it was granted with which option?",
    "options": ["WITH ADMIN OPTION", "WITH GRANT OPTION", "WITH ROLES", "None of the above"],
    "answer": 1,
    "explanation": "When an object privilege is granted WITH GRANT OPTION, the receiving user may in turn grant that same object privilege to others. (WITH ADMIN OPTION is for system privileges.)"
  },
  {
    "id": "q53",
    "subject": "Oracle DBA",
    "topic": "Users, Privileges & Roles",
    "question": "Which of the following statements about Oracle roles is true?",
    "options": ["A role can be granted to itself", "Roles can be granted to other roles, and a role can contain both system and object privileges", "Roles cannot contain object privileges", "Roles can only be granted to one user at a time"],
    "answer": 1,
    "explanation": "Roles are flexible — they can contain both system and object privileges, and roles can be granted to other roles. However, a role cannot be granted to itself."
  },
  {
    "id": "q54",
    "subject": "Oracle DBA",
    "topic": "Data Dictionary & Dynamic Views",
    "question": "Where is the Oracle data dictionary stored?",
    "options": ["SYSAUX tablespace", "SYSTEM tablespace", "UNDO tablespace", "TEMP tablespace"],
    "answer": 1,
    "explanation": "The data dictionary is owned by SYS and stored in the SYSTEM tablespace, containing read-only reference tables and views describing the database."
  },
  {
    "id": "q55",
    "subject": "Oracle DBA",
    "topic": "Data Dictionary & Dynamic Views",
    "question": "Which prefix is commonly used for data dictionary views that list all database accounts?",
    "options": ["V$", "DBA_", "SYS_", "ALL_"],
    "answer": 1,
    "explanation": "Data dictionary views typically have prefixes such as DBA_, ALL_, and USER_. DBA_USERS, specifically, lists all database accounts."
  },
  {
    "id": "q56",
    "subject": "Oracle DBA",
    "topic": "Data Dictionary & Dynamic Views",
    "question": "Which Oracle view shows the sessions currently connected to the instance?",
    "options": ["V$SESSION", "DBA_USERS", "V$PROCESS", "V$INSTANCE"],
    "answer": 0,
    "explanation": "V$SESSION is the dynamic performance view that shows the sessions currently connected to the Oracle instance."
  },
  {
    "id": "q57",
    "subject": "Oracle DBA",
    "topic": "Data Dictionary & Dynamic Views",
    "question": "What naming convention do dynamic performance views follow in Oracle?",
    "options": ["They all start with DBA_", "They all start with V$", "They all start with USER_", "They have no consistent naming"],
    "answer": 1,
    "explanation": "Dynamic performance views' names start with V$. They reflect the live state of the instance and are continuously rebuilt while the database runs."
  },
  {
    "id": "q58",
    "subject": "Oracle DBA",
    "topic": "Backup and Recovery",
    "question": "For online backups to be performed, the database must be in which mode?",
    "options": ["Archivelog mode", "No-archivelog mode", "Open mode (alone is sufficient)", "Backup mode (alone is sufficient)"],
    "answer": 0,
    "explanation": "Online backups are only possible when the database is running in archivelog mode, because archived redo logs capture changes made during the backup process."
  },
  {
    "id": "q59",
    "subject": "Oracle DBA",
    "topic": "Backup and Recovery",
    "question": "Which Oracle backup mode allows the database to remain open during backup?",
    "options": ["Online (hot) backup", "Cold backup", "Offline backup", "Mount-mode backup"],
    "answer": 0,
    "explanation": "An online (hot) backup is taken while the database is open and in use, allowing the database to remain available during the backup process."
  },
  {
    "id": "q60",
    "subject": "Oracle DBA",
    "topic": "Backup and Recovery",
    "question": "Which Oracle feature is primarily used for disaster recovery via standby databases?",
    "options": ["Data Guard", "RMAN", "Flashback", "ASM"],
    "answer": 0,
    "explanation": "Data Guard maintains one or more standby databases on separate servers, allowing a standby to take over if the main site is lost — Oracle's primary disaster recovery feature."
  },
  {
    "id": "q61",
    "subject": "Oracle DBA",
    "topic": "Backup and Recovery",
    "question": "Which Oracle feature allows fast point-in-time recovery without a full restore?",
    "options": ["Flashback Database", "RMAN backup", "Data Guard", "ASM"],
    "answer": 0,
    "explanation": "Flashback Database lets you rewind the entire database to an earlier point in time quickly, providing point-in-time recovery without needing a full restore."
  },
  {
    "id": "q62",
    "subject": "Oracle DBA",
    "topic": "High Availability & Advanced Features",
    "question": "Which Oracle feature allows multiple instances on different servers to access a single shared database simultaneously?",
    "options": ["RAC (Real Application Clusters)", "ASM", "Data Guard", "Flashback"],
    "answer": 0,
    "explanation": "Real Application Clusters (RAC) lets multiple instances on different servers all access a single shared database simultaneously, providing scalability and high availability."
  },
  {
    "id": "q63",
    "subject": "Oracle DBA",
    "topic": "High Availability & Advanced Features",
    "question": "Which Oracle feature manages disk groups and spreads data automatically across disks?",
    "options": ["ASM (Automatic Storage Management)", "RAC", "Data Guard", "RMAN"],
    "answer": 0,
    "explanation": "Automatic Storage Management (ASM) is Oracle's volume manager and file system that organizes disks into disk groups and spreads data across them automatically."
  },
  {
    "id": "q64",
    "subject": "Oracle DBA",
    "topic": "High Availability & Advanced Features",
    "question": "What is the default historical AWR snapshot retention period (per the original source material)?",
    "options": ["8 days", "7 days", "10 days", "30 days"],
    "answer": 1,
    "explanation": "Historically, Oracle 10g used a default AWR retention period of 7 days; from 11g onward, the default became 8 days. The source notes this is version-dependent."
  },
  {
    "id": "q65",
    "subject": "Oracle DBA",
    "topic": "High Availability & Advanced Features",
    "question": "What does ADDM (Automatic Database Diagnostic Monitor) do?",
    "options": ["Performs backups", "Analyses successive AWR snapshots to diagnose problems and recommend fixes", "Creates new tablespaces", "Manages user privileges"],
    "answer": 1,
    "explanation": "ADDM analyses successive AWR (Automatic Workload Repository) snapshots to diagnose performance problems and recommend fixes."
  },
  {
    "id": "q66",
    "subject": "Oracle DBA",
    "topic": "High Availability & Advanced Features",
    "question": "Where does AWR store its performance snapshots?",
    "options": ["SYSTEM tablespace", "SYSAUX tablespace", "UNDO tablespace", "TEMP tablespace"],
    "answer": 1,
    "explanation": "The Automatic Workload Repository (AWR) periodically captures snapshots of performance statistics into the SYSAUX tablespace."
  },
  {
    "id": "q67",
    "subject": "Oracle DBA",
    "topic": "Server Architecture",
    "question": "Memory structures and background processes belong to which part of the Oracle server?",
    "options": ["The database", "The instance", "Neither", "Both equally with no distinction"],
    "answer": 1,
    "explanation": "Memory structures (SGA, PGA) and background processes belong to the instance, while data files, control files, and redo log files belong to the database."
  },
  {
    "id": "q68",
    "subject": "Oracle DBA",
    "topic": "RDBMS Fundamentals",
    "question": "What is the set of permitted values for a column called?",
    "options": ["Tuple", "Domain", "Relation", "Schema"],
    "answer": 1,
    "explanation": "The domain is the set of permitted values for a column in relational database terminology."
  },
  {
    "id": "q69",
    "subject": "Oracle DBA",
    "topic": "Memory Structures",
    "question": "Which SGA pool holds definitions of database objects and privileges, also called the row cache?",
    "options": ["Library cache", "Data dictionary cache", "Redo log buffer", "Database buffer cache"],
    "answer": 1,
    "explanation": "The data dictionary cache (also called the row cache) holds definitions of objects and privileges, residing within the shared pool of the SGA."
  },
  {
    "id": "q70",
    "subject": "Oracle DBA",
    "topic": "Memory Structures",
    "question": "What does the redo log buffer in the SGA temporarily hold?",
    "options": ["User session variables", "Change records (redo) describing every modification until written to redo log files", "The data dictionary", "Cursor execution plans"],
    "answer": 1,
    "explanation": "The redo log buffer temporarily holds the change records (redo) that describe every modification, until they are written to the redo log files."
  },
  {
    "id": "q71",
    "subject": "Oracle DBA",
    "topic": "Logical Storage & Tablespaces",
    "question": "What logical structure forms when a contiguous set of blocks is grouped together?",
    "options": ["Segment", "Extent", "Tablespace", "Schema"],
    "answer": 1,
    "explanation": "A contiguous set of blocks forms an extent. One or more extents form a segment, and segments live inside a tablespace."
  },
  {
    "id": "q72",
    "subject": "Oracle DBA",
    "topic": "Logical Storage & Tablespaces",
    "question": "A table or an index is stored as which logical structure in Oracle?",
    "options": ["Extent", "Tablespace", "Segment", "Block"],
    "answer": 2,
    "explanation": "A table or an index is stored as a segment, which is composed of one or more extents, which in turn are composed of data blocks."
  },
  {
    "id": "q73",
    "subject": "Oracle DBA",
    "topic": "Backup and Recovery",
    "question": "What characterizes a cold (offline) backup?",
    "options": ["Taken while the database is open and in use", "Taken while the database is cleanly shut down", "Requires archivelog mode", "Only includes redo log files"],
    "answer": 1,
    "explanation": "A cold (offline) backup is taken while the database is cleanly shut down, so the files are static and consistent during the backup."
  },
  {
    "id": "q74",
    "subject": "Oracle DBA",
    "topic": "DBA Role & Installation",
    "question": "What is the standard tool used to lay down Oracle software into an Oracle Home directory?",
    "options": ["DBCA", "Oracle Universal Installer (OUI)", "SQL*Plus", "RMAN"],
    "answer": 1,
    "explanation": "The Oracle Universal Installer (OUI) is a graphical tool that performs the installation, placing the software into an Oracle Home directory."
  },
  {
    "id": "q75",
    "subject": "Oracle DBA",
    "topic": "Control Files & Redo Logs",
    "question": "Why does Oracle typically multiplex (maintain multiple copies of) control files?",
    "options": ["To improve query speed", "Because losing the control file would be catastrophic, so multiple copies protect against loss", "To reduce disk space usage", "Because it is mandatory by SQL standard"],
    "answer": 1,
    "explanation": "Because losing the control file would be catastrophic, Oracle multiplexes several identical copies on different disks so that the loss of one does not stop the database."
  },
  {
    "id": "q76",
    "subject": "Oracle DBA",
    "topic": "Starting and Stopping the Instance",
    "question": "In the MOUNT state, what has the instance done that it had not done in NOMOUNT?",
    "options": ["Opened the data files", "Opened the control file, learning the database structure", "Opened the redo log files", "Allocated the SGA"],
    "answer": 1,
    "explanation": "In the MOUNT state, the control file is opened, so Oracle now knows the structure of the database but has not yet opened the data files."
  },
  {
    "id": "q77",
    "subject": "Oracle DBA",
    "topic": "Starting and Stopping the Instance",
    "question": "In which state is the database fully available to users, with data files and redo logs open?",
    "options": ["NOMOUNT", "MOUNT", "OPEN", "SHUTDOWN"],
    "answer": 2,
    "explanation": "In the OPEN state, the data files and redo log files are opened and the database is fully available to users."
  },
  {
    "id": "q78",
    "subject": "Oracle DBA",
    "topic": "Starting and Stopping the Instance",
    "question": "Which shutdown modes close the database cleanly (as opposed to SHUTDOWN ABORT)?",
    "options": ["ABORT only", "NORMAL, IMMEDIATE, and TRANSACTIONAL", "FORCE only", "EMERGENCY only"],
    "answer": 1,
    "explanation": "The gentle shutdown modes NORMAL, IMMEDIATE, and TRANSACTIONAL close the database cleanly, unlike SHUTDOWN ABORT which terminates instantly without a clean close."
  },
  {
    "id": "q79",
    "subject": "Oracle DBA",
    "topic": "Users, Privileges & Roles",
    "question": "What is the most powerful administrative account in Oracle, which owns the data dictionary?",
    "options": ["SYSTEM", "HR", "SYS", "PUBLIC"],
    "answer": 2,
    "explanation": "SYS owns the data dictionary and is the most powerful Oracle account, with full administrative privileges over the database."
  },
  {
    "id": "q80",
    "subject": "Oracle DBA",
    "topic": "Users, Privileges & Roles",
    "question": "What is a 'system privilege' in Oracle?",
    "options": ["An action allowed on a specific object only", "A database-wide action such as CREATE USER or CREATE TABLESPACE", "A type of role", "A network privilege only"],
    "answer": 1,
    "explanation": "A system privilege allows a database-wide action, such as CREATE USER or CREATE TABLESPACE, as opposed to an object privilege which targets a specific object."
  },
  {
    "id": "q81",
    "subject": "Oracle DBA",
    "topic": "Users, Privileges & Roles",
    "question": "What is the main purpose of using a role in Oracle security?",
    "options": ["To bypass authentication", "To simplify administration by bundling privileges and granting them collectively", "To replace passwords", "To encrypt data automatically"],
    "answer": 1,
    "explanation": "A role is a named bundle of privileges that simplifies administration — instead of granting many privileges to many users individually, you grant them to a role."
  },
  {
    "id": "q82",
    "subject": "Oracle DBA",
    "topic": "Data Dictionary & Dynamic Views",
    "question": "What is the key difference between the data dictionary and dynamic performance views?",
    "options": ["No difference; they are the same", "Data dictionary is static reference data; dynamic performance views reflect the live, continuously changing state of the instance", "Dynamic views are static; data dictionary changes constantly", "Data dictionary only exists in RAC environments"],
    "answer": 1,
    "explanation": "The data dictionary is static, read-only reference data describing the database structure. Dynamic performance views (V$) reflect the live, continuously rebuilt state of the instance."
  },
  {
    "id": "q83",
    "subject": "Oracle DBA",
    "topic": "Backup and Recovery",
    "question": "What database mode is a prerequisite for taking online (hot) backups?",
    "options": ["No-archivelog mode", "Archivelog mode", "Standby mode", "Read-only mode"],
    "answer": 1,
    "explanation": "Online backups require archivelog mode because the archived redo logs capture every change made during the backup, allowing reconstruction of a consistent state."
  },
  {
    "id": "q84",
    "subject": "Oracle DBA",
    "topic": "High Availability & Advanced Features",
    "question": "What benefit does RAC provide besides scalability?",
    "options": ["Reduced storage costs", "High availability — failure of one node does not bring down the database", "Faster compilation of PL/SQL", "Automatic encryption of all data"],
    "answer": 1,
    "explanation": "RAC provides both scalability and high availability. Since multiple instances access the shared database, the failure of one node does not bring down the database."
  },
  {
    "id": "q85",
    "subject": "Oracle DBA",
    "topic": "RDBMS Fundamentals",
    "question": "What does the DML (Data Manipulation Language) subset of SQL handle?",
    "options": ["Creating and altering database objects", "Inserting, updating, and deleting rows", "Granting and revoking privileges", "Managing transactions only"],
    "answer": 1,
    "explanation": "DML (Data Manipulation Language) inserts, updates, and deletes rows in database tables — operations like INSERT, UPDATE, and DELETE."
  },
  {
    "id": "q86",
    "subject": "Oracle DBA",
    "topic": "Physical Storage",
    "question": "What relationship exists between an Oracle data block and an operating-system block?",
    "options": ["They are always the same size", "An Oracle data block is made up of one or more OS blocks", "OS blocks are made up of multiple Oracle data blocks", "There is no relationship"],
    "answer": 1,
    "explanation": "Each Oracle data block is made up of one or more operating-system blocks. The Oracle block is the database's smallest unit of I/O."
  },
  {
    "id": "q87",
    "subject": "Oracle DBA",
    "topic": "Parameter Files",
    "question": "Why is SPFILE preferred over PFILE on modern Oracle systems?",
    "options": ["SPFILE is easier to edit manually with a text editor", "SPFILE persists parameter changes made with ALTER SYSTEM across restarts", "SPFILE is required for installation", "SPFILE does not require a database name parameter"],
    "answer": 1,
    "explanation": "Because the SPFILE persists changes made via ALTER SYSTEM safely across restarts, it is the preferred parameter file format on modern Oracle systems."
  },
  {
    "id": "q88",
    "subject": "Oracle DBA",
    "topic": "Server Architecture",
    "question": "What connects to the Oracle instance to perform work, reading from and writing to database files?",
    "options": ["Only the DBA manually", "User and server processes", "Only background processes", "Only the Listener"],
    "answer": 1,
    "explanation": "User and server processes connect to the instance to do work; the instance then reads from and writes to the database files on disk."
  },
  {
    "id": "q89",
    "subject": "Oracle DBA",
    "topic": "Control Files & Redo Logs",
    "question": "How does the instance write to redo log groups during normal operation?",
    "options": ["It writes to all groups simultaneously at all times", "It writes to one group at a time, switching to the next when the current one fills", "It writes randomly to any available group", "It writes only to the first group ever created"],
    "answer": 1,
    "explanation": "Redo logs are organized into groups, and the instance writes to one group at a time, switching to the next group when the current one fills up."
  },
  {
    "id": "q90",
    "subject": "Oracle DBA",
    "topic": "Undo and Redo",
    "question": "Which operation uses redo, not undo?",
    "options": ["Rolling back a transaction", "Committing a transaction or rolling forward during recovery", "Discarding uncommitted changes", "Providing read consistency for long queries"],
    "answer": 1,
    "explanation": "Committing a transaction or rolling forward during recovery uses redo, not undo. It is specifically the rollback operation that depends on undo data."
  },
  {
    "id": "q91",
    "subject": "Oracle DBA",
    "topic": "DBA Role & Installation",
    "question": "What is the role of a network listener in Oracle architecture?",
    "options": ["It stores the data dictionary", "It allows client programs to reach the database over the network", "It performs backups", "It manages tablespaces"],
    "answer": 1,
    "explanation": "Client programs reach the database through a network listener, which by default listens on TCP port 1521."
  },
  {
    "id": "q92",
    "subject": "Oracle DBA",
    "topic": "Logical Storage & Tablespaces",
    "question": "Where are ordinary user database objects (tables created by application users) usually placed?",
    "options": ["SYSTEM tablespace", "SYSAUX tablespace", "Dedicated application or USER tablespaces", "TEMP tablespace"],
    "answer": 2,
    "explanation": "Ordinary user objects are usually placed in dedicated application or USER tablespaces, separate from system-managed tablespaces like SYSTEM, SYSAUX, UNDO, and TEMP."
  },
  {
    "id": "q93",
    "subject": "Oracle DBA",
    "topic": "Background Processes",
    "question": "What general category of work do Oracle background processes perform?",
    "options": ["User interface rendering", "Housekeeping tasks for the instance (writing data, archiving logs, recovery, etc.)", "Compiling PL/SQL code", "Network packet routing only"],
    "answer": 1,
    "explanation": "Background processes are a number of processes that perform housekeeping tasks for the instance, such as DBWn writing dirty buffers and ARCH archiving redo logs."
  },
  {
    "id": "q94",
    "subject": "Oracle DBA",
    "topic": "High Availability & Advanced Features",
    "question": "Which of these features is specifically Oracle's volume manager and file system for database files?",
    "options": ["RAC", "ASM", "Data Guard", "ADDM"],
    "answer": 1,
    "explanation": "ASM (Automatic Storage Management) is specifically Oracle's volume manager and file system for database files, organizing disks into disk groups."
  },
  {
    "id": "q95",
    "subject": "Oracle DBA",
    "topic": "RDBMS Fundamentals",
    "question": "What term describes a table in relational database terminology?",
    "options": ["Tuple", "Attribute", "Relation", "Domain"],
    "answer": 2,
    "explanation": "In relational terminology, a table is also called a relation, while a row is a tuple and a column is an attribute."
  },
  {
    "id": "q96",
    "subject": "Oracle DBA",
    "topic": "Database Creation & Tools",
    "question": "Can a database be created manually instead of using DBCA?",
    "options": ["No, DBCA is the only possible method", "Yes, using the CREATE DATABASE statement in SQL*Plus, though DBCA is the usual choice", "Only RMAN can create a database", "Only NETCA can create a database"],
    "answer": 1,
    "explanation": "A database can be created manually with the CREATE DATABASE statement in SQL*Plus, but DBCA is the usual choice because it automates the many required steps."
  },
  {
    "id": "q97",
    "subject": "Oracle DBA",
    "topic": "Memory Structures",
    "question": "What does the database buffer cache hold?",
    "options": ["Compiled PL/SQL execution plans", "Copies of data blocks read from data files, so frequently used blocks can be served from memory", "User session credentials", "Redo log archive history"],
    "answer": 1,
    "explanation": "The database buffer cache holds copies of data blocks read from the data files, allowing frequently used blocks to be served from memory instead of disk, improving performance."
  },
  {
    "id": "q98",
    "subject": "Oracle DBA",
    "topic": "Starting and Stopping the Instance",
    "question": "At which stage, per the source material, is a database typically created (noting that modern Oracle actually requires NOMOUNT)?",
    "options": ["Open stage", "Mount stage (per the source answer key, though technically NOMOUNT is correct in current versions)", "Shutdown stage", "Archive stage"],
    "answer": 1,
    "explanation": "The source booklet's answer key states Mount mode, though it notes that in current Oracle versions, a database is actually created while the instance is in the NOMOUNT state, since the control and data files do not yet exist."
  },
  {
    "id": "q99",
    "subject": "Oracle DBA",
    "topic": "Backup and Recovery",
    "question": "Which tool is specifically dedicated to taking, managing, and restoring Oracle backups?",
    "options": ["DBCA", "RMAN (Recovery Manager)", "NETCA", "OEM"],
    "answer": 1,
    "explanation": "RMAN (Recovery Manager) is Oracle's dedicated tool for taking and managing backups and for restoring them during recovery operations."
  },
  {
    "id": "q100",
    "subject": "Oracle DBA",
    "topic": "Server Architecture",
    "question": "Which statement best summarizes the relationship between an Oracle 'server', 'instance', and 'database'?",
    "options": ["The server is just another name for the database", "An Oracle server = an instance (memory + background processes) plus the database (physical files)", "The instance and database are unrelated concepts", "A server can only have a database, never an instance"],
    "answer": 1,
    "explanation": "An Oracle server is composed of an instance (memory structures and background processes) plus the database (the physical files on disk that hold the data)."
  }
]
```
