export const sqlArrQuestions = [
  // =====================================================
  // 1. SQL FUNDAMENTALS
  // =====================================================

  {
    id: "what-is-sql",
    number: 1,
    title: "What is SQL, and why is it used?",
    description: [
      "SQL stands for Structured Query Language. It is a standard language used to communicate with relational database management systems (RDBMS).",
      "SQL allows developers to create databases and tables, insert records, retrieve data, update existing records, delete records, and manage database permissions.",
      "Popular relational database systems include MySQL, PostgreSQL, SQL Server, Oracle Database, and SQLite.",
    ],
    list: [
      "Create and manage database structures.",
      "Insert, update, delete, and retrieve records.",
      "Filter and sort data.",
      "Combine data from multiple tables.",
      "Manage transactions and database permissions.",
      "Create indexes and optimize queries.",
    ],
    examples: [
      {
        id: "sql-basic-select",
        number: "Example",
        subtitle: "Retrieve data from a table",
        code: `
SELECT *
FROM employees;
`,
        description:
          "This query retrieves all columns and rows from the employees table.",
      },
    ],
    tip: "SQL is a language; MySQL, PostgreSQL, and SQL Server are database management systems that support SQL.",
  },

  {
    id: "sql-vs-mysql",
    number: 2,
    title: "What is the difference between SQL and MySQL?",
    description: [
      "SQL is a structured query language used to interact with relational databases.",
      "MySQL is a relational database management system that uses SQL to store, manage, and retrieve data.",
    ],
    table: {
      headers: ["SQL", "MySQL"],
      rows: [
        ["A query language.", "A relational database management system."],
        [
          "Defines commands and syntax.",
          "Implements SQL commands and database features.",
        ],
        [
          "Used with multiple database systems.",
          "One particular database product.",
        ],
        ["Not a database itself.", "Stores and manages relational data."],
      ],
    },
    tip: "A useful interview answer: SQL is the language, whereas MySQL is software that uses SQL.",
  },

  {
    id: "what-is-database",
    number: 3,
    title: "What is a database and what is an RDBMS?",
    description: [
      "A database is an organized collection of data that can be stored, accessed, managed, and updated.",
      "An RDBMS stands for Relational Database Management System. It stores data in related tables consisting of rows and columns.",
      "Relationships between tables are commonly established using primary keys and foreign keys.",
    ],
    list: [
      "Database: An organized collection of information.",
      "Table: A structure containing rows and columns.",
      "Row: A single record.",
      "Column: An attribute or field.",
      "Primary Key: Uniquely identifies a record.",
      "Foreign Key: References a key in another table.",
    ],
    examples: [
      {
        id: "sql-create-database",
        number: "Example",
        subtitle: "Create a database and table",
        code: `
CREATE DATABASE company_db;

CREATE TABLE employees (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  salary DECIMAL(10, 2),
  department_id INT
);
`,
      },
    ],
    tip: "Understand the relationship between databases, tables, rows, columns, and keys.",
  },

  {
    id: "sql-command-types",
    number: 4,
    title: "What are the different types of SQL commands?",
    description: [
      "SQL commands are commonly grouped into five categories based on their purpose.",
    ],
    table: {
      headers: ["Category", "Full Form", "Purpose", "Examples"],
      rows: [
        [
          "DDL",
          "Data Definition Language",
          "Defines database structures.",
          "CREATE, ALTER, DROP, TRUNCATE",
        ],
        [
          "DML",
          "Data Manipulation Language",
          "Changes table data.",
          "INSERT, UPDATE, DELETE",
        ],
        ["DQL", "Data Query Language", "Retrieves data.", "SELECT"],
        [
          "DCL",
          "Data Control Language",
          "Manages permissions.",
          "GRANT, REVOKE",
        ],
        [
          "TCL",
          "Transaction Control Language",
          "Manages transactions.",
          "COMMIT, ROLLBACK, SAVEPOINT",
        ],
      ],
    },
    examples: [
      {
        id: "sql-command-types-example",
        number: "Example",
        subtitle: "Examples of SQL commands",
        code: `
-- DDL
CREATE TABLE students (
  id INT,
  name VARCHAR(100)
);

-- DML
INSERT INTO students (id, name)
VALUES (1, 'Krishna');

-- DQL
SELECT * FROM students;

-- DML
UPDATE students
SET name = 'Rahul'
WHERE id = 1;

-- DML
DELETE FROM students
WHERE id = 1;

-- TCL
COMMIT;
`,
      },
    ],
    tip: "Remember the five categories: DDL, DML, DQL, DCL, and TCL.",
  },

  {
    id: "sql-data-types",
    number: 5,
    title: "What are SQL data types?",
    description: [
      "Data types define what kind of values a database column can store.",
      "Choosing an appropriate data type helps maintain data integrity and can improve storage efficiency.",
    ],
    table: {
      headers: ["Data Type", "Purpose", "Example"],
      rows: [
        ["INT", "Whole numbers.", "100"],
        ["BIGINT", "Large whole numbers.", "9000000000"],
        ["DECIMAL(p,s)", "Exact decimal values.", "1250.50"],
        ["FLOAT", "Approximate floating-point values.", "12.5"],
        ["CHAR(n)", "Fixed-length character data.", "'IN'"],
        ["VARCHAR(n)", "Variable-length character data.", "'Krishna'"],
        ["DATE", "Calendar date.", "'2026-12-01'"],
        ["TIME", "Time of day.", "'10:30:00'"],
        ["TIMESTAMP", "Date and time value.", "2026-12-01 10:30:00"],
        [
          "BOOLEAN",
          "Logical true/false values; representation varies by database.",
          "TRUE",
        ],
      ],
    },
    note: "Exact data types and their behavior differ between MySQL, PostgreSQL, SQL Server, Oracle, and other database systems.",
    tip: "Use DECIMAL for financial values when exact decimal precision is required. FLOAT is approximate.",
  },

  {
    id: "sql-primary-key",
    number: 6,
    title: "What is a Primary Key in SQL?",
    description: [
      "A Primary Key is a column or combination of columns that uniquely identifies each row in a table.",
      "A primary key must contain unique values and cannot contain NULL values.",
    ],
    list: [
      "Uniquely identifies each record.",
      "Does not allow duplicate key values.",
      "Does not allow NULL values.",
      "A table has one primary key constraint, which may contain multiple columns.",
    ],
    examples: [
      {
        id: "sql-primary-key-example",
        number: "Example",
        subtitle: "Creating a primary key",
        code: `
CREATE TABLE students (
  student_id INT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(150)
);
`,
      },
    ],
    tip: "A primary key can be a single column or a composite key made from multiple columns.",
  },

  {
    id: "sql-foreign-key",
    number: 7,
    title: "What is a Foreign Key in SQL?",
    description: [
      "A Foreign Key is a column or group of columns that references a candidate key, usually a primary key, in another table.",
      "It helps maintain referential integrity by ensuring that referenced records exist, subject to the configured constraint rules.",
    ],
    examples: [
      {
        id: "sql-foreign-key-example",
        number: "Example",
        subtitle: "Creating a foreign key",
        code: `
CREATE TABLE departments (
  department_id INT PRIMARY KEY,
  department_name VARCHAR(100)
);

CREATE TABLE employees (
  employee_id INT PRIMARY KEY,
  employee_name VARCHAR(100),
  department_id INT,

  FOREIGN KEY (department_id)
  REFERENCES departments(department_id)
);
`,
      },
    ],
    note: "Foreign keys can also define actions such as ON DELETE CASCADE or ON UPDATE CASCADE. Choose these actions carefully because they affect related records.",
    tip: "Primary Key identifies a record; Foreign Key establishes a relationship between tables.",
  },

  {
    id: "sql-types-of-keys",
    number: 8,
    title: "What are the different types of keys in SQL?",
    description: [
      "Keys are used to identify records, enforce uniqueness, and create relationships between database tables.",
    ],
    table: {
      headers: ["Key", "Meaning"],
      rows: [
        ["Primary Key", "Uniquely identifies a row and cannot be NULL."],
        [
          "Foreign Key",
          "References a candidate key in another or the same table.",
        ],
        [
          "Candidate Key",
          "A minimal set of columns capable of uniquely identifying a row.",
        ],
        ["Super Key", "Any set of columns that uniquely identifies a row."],
        ["Alternate Key", "A candidate key not selected as the primary key."],
        ["Composite Key", "A key made from two or more columns."],
        [
          "Unique Key",
          "A uniqueness constraint; NULL handling depends on the database.",
        ],
      ],
    },
    tip: "Understand the difference between candidate, super, alternate, primary, and composite keys.",
  },

  {
    id: "sql-constraints",
    number: 9,
    title: "What are SQL constraints?",
    description: [
      "Constraints are rules applied to database columns or tables to maintain data accuracy and integrity.",
    ],
    table: {
      headers: ["Constraint", "Purpose"],
      rows: [
        ["NOT NULL", "Prevents a column from storing NULL."],
        ["UNIQUE", "Prevents duplicate values according to database rules."],
        ["PRIMARY KEY", "Uniquely identifies each row."],
        ["FOREIGN KEY", "Maintains referential integrity."],
        ["CHECK", "Validates a condition on inserted or updated values."],
        ["DEFAULT", "Supplies a default value when one is not provided."],
      ],
    },
    examples: [
      {
        id: "sql-constraints-example",
        number: "Example",
        subtitle: "Using constraints",
        code: `
CREATE TABLE employees (
  id INT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE,
  salary DECIMAL(10, 2) CHECK (salary >= 0),
  status VARCHAR(20) DEFAULT 'Active'
);
`,
      },
    ],
    tip: "Constraints enforce rules at the database level, even when data is inserted from different applications.",
  },

  {
    id: "sql-null",
    number: 10,
    title:
      "What is NULL in SQL? How is it different from 0 and an empty string?",
    description: [
      "NULL represents missing, unknown, or unavailable information. It is not the same as zero or an empty string.",
      "SQL uses three-valued logic: conditions involving NULL can evaluate to TRUE, FALSE, or UNKNOWN.",
    ],
    table: {
      headers: ["Value", "Meaning"],
      rows: [
        ["NULL", "Missing or unknown value."],
        ["0", "A numeric value equal to zero."],
        ["''", "An empty string."],
        ["'NULL'", "Ordinary text containing the word NULL."],
      ],
    },
    examples: [
      {
        id: "sql-null-example",
        number: "Example",
        subtitle: "Checking NULL values",
        code: `
-- Correct
SELECT *
FROM employees
WHERE department_id IS NULL;

-- Correct
SELECT *
FROM employees
WHERE department_id IS NOT NULL;

-- Incorrect way to check NULL
SELECT *
FROM employees
WHERE department_id = NULL;
`,
      },
    ],
    tip: "Always use IS NULL or IS NOT NULL to test for NULL values.",
  },

  // =====================================================
  // 2. FILTERING, GROUPING AND AGGREGATION
  // =====================================================

  {
    id: "sql-select-where",
    number: 11,
    title: "What is the difference between SELECT and WHERE?",
    description: [
      "SELECT specifies which columns should be returned in a query.",
      "WHERE filters rows based on a condition before the grouped result is calculated.",
    ],
    examples: [
      {
        id: "sql-select-where-example",
        number: "Example",
        subtitle: "Selecting and filtering employees",
        code: `
SELECT name, salary
FROM employees
WHERE salary > 50000;
`,
      },
    ],
    tip: "SELECT chooses columns; WHERE chooses rows.",
  },

  {
    id: "sql-order-by",
    number: 12,
    title: "What is ORDER BY in SQL?",
    description: [
      "ORDER BY sorts query results using one or more columns.",
      "ASC sorts in ascending order, while DESC sorts in descending order. ASC is generally the default.",
    ],
    examples: [
      {
        id: "sql-order-by-example",
        number: "Example",
        subtitle: "Sorting employees by salary",
        code: `
-- Lowest salary first
SELECT *
FROM employees
ORDER BY salary ASC;

-- Highest salary first
SELECT *
FROM employees
ORDER BY salary DESC;

-- Sort by department and then salary
SELECT *
FROM employees
ORDER BY department_id ASC, salary DESC;
`,
      },
    ],
    tip: "Use ORDER BY salary DESC to display the highest salaries first.",
  },

  {
    id: "sql-group-by",
    number: 13,
    title: "What is GROUP BY in SQL?",
    description: [
      "GROUP BY combines rows that have the same values in specified columns into groups.",
      "It is commonly used with aggregate functions such as COUNT, SUM, AVG, MIN, and MAX.",
    ],
    examples: [
      {
        id: "sql-group-by-example",
        number: "Example",
        subtitle: "Count employees in each department",
        code: `
SELECT
  department_id,
  COUNT(*) AS total_employees
FROM employees
GROUP BY department_id;
`,
      },
    ],
    tip: "GROUP BY is commonly used for reports and department-wise calculations.",
  },

  {
    id: "sql-having-vs-where",
    number: 14,
    title: "What is the difference between WHERE and HAVING?",
    description: [
      "WHERE filters individual rows before grouping.",
      "HAVING filters groups after GROUP BY has created them. It is commonly used with aggregate conditions.",
    ],
    table: {
      headers: ["WHERE", "HAVING"],
      rows: [
        ["Filters rows.", "Filters groups."],
        ["Applied before grouping.", "Applied after grouping."],
        [
          "Cannot directly use aggregate conditions in the same query level.",
          "Can filter using aggregate expressions.",
        ],
        [
          "Can be used without GROUP BY.",
          "Often used with GROUP BY, but can also filter a single aggregate group.",
        ],
      ],
    },
    examples: [
      {
        id: "sql-having-example",
        number: "Example",
        subtitle: "Departments with more than five employees",
        code: `
SELECT
  department_id,
  COUNT(*) AS total_employees
FROM employees
WHERE salary > 30000
GROUP BY department_id
HAVING COUNT(*) > 5;
`,
      },
    ],
    tip: "WHERE filters rows; HAVING filters grouped results.",
  },

  {
    id: "sql-aggregate-functions",
    number: 15,
    title: "What are aggregate functions in SQL?",
    description: [
      "Aggregate functions perform calculations on a set of rows and return a single result for each group or for the complete result set.",
    ],
    table: {
      headers: ["Function", "Purpose"],
      rows: [
        [
          "COUNT()",
          "Counts rows or non-NULL values, depending on the expression.",
        ],
        ["SUM()", "Calculates the total of numeric values."],
        ["AVG()", "Calculates the average of non-NULL numeric values."],
        ["MIN()", "Returns the minimum value."],
        ["MAX()", "Returns the maximum value."],
      ],
    },
    examples: [
      {
        id: "sql-aggregate-example",
        number: "Example",
        subtitle: "Using aggregate functions",
        code: `
SELECT
  COUNT(*) AS total_employees,
  SUM(salary) AS total_salary,
  AVG(salary) AS average_salary,
  MIN(salary) AS minimum_salary,
  MAX(salary) AS maximum_salary
FROM employees;
`,
      },
    ],
    note: "COUNT(*) counts rows. COUNT(column_name) counts only rows where that column is not NULL.",
  },

  {
    id: "sql-distinct",
    number: 16,
    title: "What is DISTINCT in SQL?",
    description: [
      "DISTINCT removes duplicate rows from the selected result columns.",
      "When multiple columns are selected, DISTINCT considers the combination of all selected column values.",
    ],
    examples: [
      {
        id: "sql-distinct-example",
        number: "Example",
        subtitle: "Finding unique departments",
        code: `
SELECT DISTINCT department_id
FROM employees;

-- Unique combinations
SELECT DISTINCT department_id, job_title
FROM employees;
`,
      },
    ],
    tip: "DISTINCT applies to the selected combination of columns, not independently to each column.",
  },

  {
    id: "sql-like-between-in",
    number: 17,
    title: "Explain LIKE, BETWEEN, and IN operators.",
    description: [
      "These operators help filter records using patterns, ranges, and a list of possible values.",
    ],
    table: {
      headers: ["Operator", "Purpose"],
      rows: [
        ["LIKE", "Matches a text pattern."],
        ["BETWEEN", "Checks whether a value falls within an inclusive range."],
        [
          "IN",
          "Checks whether a value matches any value in a list or subquery.",
        ],
      ],
    },
    examples: [
      {
        id: "sql-filter-operators-example",
        number: "Example",
        subtitle: "Using filtering operators",
        code: `
-- Names beginning with K
SELECT *
FROM employees
WHERE name LIKE 'K%';

-- Salaries between 30000 and 60000
SELECT *
FROM employees
WHERE salary BETWEEN 30000 AND 60000;

-- Employees from selected departments
SELECT *
FROM employees
WHERE department_id IN (1, 2, 3);
`,
      },
    ],
    tip: "In LIKE patterns, % matches zero or more characters and _ matches one character. Pattern matching behavior can vary by database and collation.",
  },

  // =====================================================
  // 3. JOINS AND SUBQUERIES
  // =====================================================

  {
    id: "sql-joins",
    number: 18,
    title: "What are Joins in SQL?",
    description: [
      "Joins combine rows from two or more tables using a related column or a join condition.",
      "They are used when related information is stored in separate normalized tables.",
    ],
    list: [
      "INNER JOIN",
      "LEFT JOIN or LEFT OUTER JOIN",
      "RIGHT JOIN or RIGHT OUTER JOIN",
      "FULL OUTER JOIN",
      "CROSS JOIN",
      "SELF JOIN",
    ],
    examples: [
      {
        id: "sql-inner-join-example",
        number: "Example",
        subtitle: "Joining employees and departments",
        code: `
SELECT
  employees.name,
  departments.department_name
FROM employees
INNER JOIN departments
  ON employees.department_id = departments.department_id;
`,
      },
    ],
    tip: "Learn the result of each join using small sample tables. Interviewers frequently ask you to predict the output.",
  },

  {
    id: "sql-inner-join",
    number: 19,
    title: "What is INNER JOIN?",
    description: [
      "INNER JOIN returns only the rows that satisfy the join condition in both tables.",
      "Rows without a matching record on either side are excluded from the result.",
    ],
    examples: [
      {
        id: "sql-inner-join-code",
        number: "Example",
        subtitle: "INNER JOIN query",
        code: `
SELECT
  e.name,
  d.department_name
FROM employees e
INNER JOIN departments d
  ON e.department_id = d.department_id;
`,
      },
    ],
    tip: "INNER JOIN returns matching records from both tables.",
  },

  {
    id: "sql-left-right-join",
    number: 20,
    title: "What is the difference between LEFT JOIN and RIGHT JOIN?",
    description: [
      "LEFT JOIN returns all rows from the left table and matching rows from the right table. When no match exists, right-side columns contain NULL.",
      "RIGHT JOIN returns all rows from the right table and matching rows from the left table. When no match exists, left-side columns contain NULL.",
    ],
    table: {
      headers: ["LEFT JOIN", "RIGHT JOIN"],
      rows: [
        [
          "Preserves every row from the left table.",
          "Preserves every row from the right table.",
        ],
        [
          "Unmatched right-side values become NULL.",
          "Unmatched left-side values become NULL.",
        ],
        [
          "Can often be rewritten by reversing table order.",
          "Can often be rewritten as a LEFT JOIN with reversed table order.",
        ],
      ],
    },
    examples: [
      {
        id: "sql-left-join-example",
        number: "Example 1",
        subtitle: "LEFT JOIN",
        code: `
SELECT
  e.name,
  d.department_name
FROM employees e
LEFT JOIN departments d
  ON e.department_id = d.department_id;
`,
      },
      {
        id: "sql-right-join-example",
        number: "Example 2",
        subtitle: "RIGHT JOIN",
        code: `
SELECT
  e.name,
  d.department_name
FROM employees e
RIGHT JOIN departments d
  ON e.department_id = d.department_id;
`,
      },
    ],
    tip: "LEFT JOIN preserves the left table; RIGHT JOIN preserves the right table.",
  },

  {
    id: "sql-full-outer-join",
    number: 21,
    title: "What is FULL OUTER JOIN?",
    description: [
      "FULL OUTER JOIN returns matching rows from both tables and also preserves unmatched rows from either side.",
      "Columns from the side without a matching row contain NULL.",
    ],
    examples: [
      {
        id: "sql-full-join-example",
        number: "Example",
        subtitle: "FULL OUTER JOIN",
        code: `
SELECT
  e.name,
  d.department_name
FROM employees e
FULL OUTER JOIN departments d
  ON e.department_id = d.department_id;
`,
      },
    ],
    note: "PostgreSQL and SQL Server support FULL OUTER JOIN. MySQL does not provide native FULL OUTER JOIN syntax; a common workaround combines LEFT JOIN and RIGHT JOIN results using UNION.",
  },

  {
    id: "sql-cross-self-join",
    number: 22,
    title: "What are CROSS JOIN and SELF JOIN?",
    description: [
      "CROSS JOIN returns the Cartesian product of two tables, combining every row from the first table with every row from the second.",
      "SELF JOIN joins a table with itself. It is useful for hierarchical relationships, such as employees and their managers.",
    ],
    examples: [
      {
        id: "sql-cross-join-example",
        number: "Example 1",
        subtitle: "CROSS JOIN",
        code: `
SELECT
  colors.color_name,
  sizes.size_name
FROM colors
CROSS JOIN sizes;
`,
      },
      {
        id: "sql-self-join-example",
        number: "Example 2",
        subtitle: "SELF JOIN",
        code: `
SELECT
  e.name AS employee_name,
  m.name AS manager_name
FROM employees e
LEFT JOIN employees m
  ON e.manager_id = m.id;
`,
      },
    ],
    tip: "A CROSS JOIN creates every possible combination; a SELF JOIN relates rows within the same table.",
  },

  {
    id: "sql-subquery",
    number: 23,
    title: "What is a Subquery in SQL?",
    description: [
      "A subquery is a query written inside another SQL query.",
      "It can be used in SELECT, FROM, WHERE, and HAVING clauses, depending on the query and database.",
    ],
    examples: [
      {
        id: "sql-subquery-example",
        number: "Example",
        subtitle: "Employees earning more than the average salary",
        code: `
SELECT *
FROM employees
WHERE salary > (
  SELECT AVG(salary)
  FROM employees
);
`,
      },
    ],
    tip: "A subquery provides a result that the outer query can use for filtering, calculation, or joining.",
  },

  {
    id: "sql-correlated-subquery",
    number: 24,
    title: "What is a Correlated Subquery?",
    description: [
      "A correlated subquery refers to a column from the outer query.",
      "Conceptually, it is evaluated using values from the current outer row, although database optimizers may transform it into a more efficient execution plan.",
    ],
    examples: [
      {
        id: "sql-correlated-example",
        number: "Example",
        subtitle: "Employees earning more than their department average",
        code: `
SELECT
  e.name,
  e.salary,
  e.department_id
FROM employees e
WHERE e.salary > (
  SELECT AVG(e2.salary)
  FROM employees e2
  WHERE e2.department_id = e.department_id
);
`,
      },
    ],
    tip: "A correlated subquery depends on values from the outer query.",
  },

  {
    id: "sql-exists-in",
    number: 25,
    title: "What is the difference between EXISTS and IN?",
    description: [
      "IN checks whether a value matches a value in a list or the result of a subquery.",
      "EXISTS checks whether a subquery returns at least one row.",
      "The best choice depends on the query, data, and database optimizer. Neither is universally faster.",
    ],
    examples: [
      {
        id: "sql-in-example",
        number: "Example 1",
        subtitle: "Using IN",
        code: `
SELECT *
FROM employees
WHERE department_id IN (
  SELECT department_id
  FROM departments
  WHERE location = 'Delhi'
);
`,
      },
      {
        id: "sql-exists-example",
        number: "Example 2",
        subtitle: "Using EXISTS",
        code: `
SELECT *
FROM departments d
WHERE EXISTS (
  SELECT 1
  FROM employees e
  WHERE e.department_id = d.department_id
);
`,
      },
    ],
    warning:
      "Be careful with NOT IN when the subquery can return NULL. NULL can cause the comparison to evaluate as UNKNOWN. NOT EXISTS is often a safer alternative for anti-join logic.",
  },

  {
    id: "sql-union-union-all",
    number: 26,
    title: "What is the difference between UNION and UNION ALL?",
    description: [
      "UNION combines the results of multiple SELECT statements and removes duplicate result rows.",
      "UNION ALL combines the results and keeps duplicates.",
    ],
    table: {
      headers: ["UNION", "UNION ALL"],
      rows: [
        ["Removes duplicate rows.", "Keeps duplicate rows."],
        [
          "May require extra duplicate-removal work.",
          "Usually avoids duplicate-removal work.",
        ],
        [
          "Requires compatible column counts and types.",
          "Requires compatible column counts and types.",
        ],
      ],
    },
    examples: [
      {
        id: "sql-union-example",
        number: "Example 1",
        subtitle: "UNION",
        code: `
SELECT city FROM customers
UNION
SELECT city FROM suppliers;
`,
      },
      {
        id: "sql-union-all-example",
        number: "Example 2",
        subtitle: "UNION ALL",
        code: `
SELECT city FROM customers
UNION ALL
SELECT city FROM suppliers;
`,
      },
    ],
    tip: "Use UNION when duplicate removal is required; use UNION ALL when you want to preserve every result row.",
  },

  // =====================================================
  // 4. DATABASE DESIGN AND PERFORMANCE
  // =====================================================

  {
    id: "sql-normalization",
    number: 27,
    title: "What is Normalization in SQL?",
    description: [
      "Normalization is the process of organizing database tables to reduce unnecessary data duplication and improve data integrity.",
      "It commonly involves splitting data into related tables and defining appropriate keys and relationships.",
    ],
    list: [
      "Reduces redundant data.",
      "Helps prevent update anomalies.",
      "Helps prevent insertion anomalies.",
      "Helps prevent deletion anomalies.",
      "Makes relationships and dependencies clearer.",
    ],
    tip: "Normalization organizes data to reduce duplication and maintain consistency.",
  },

  {
    id: "sql-normal-forms",
    number: 28,
    title: "Explain 1NF, 2NF, 3NF, and BCNF.",
    description: [
      "Normal forms are rules used to evaluate and improve relational database design.",
    ],
    table: {
      headers: ["Normal Form", "Meaning"],
      rows: [
        [
          "1NF",
          "Each column contains atomic values, with no repeating groups.",
        ],
        [
          "2NF",
          "In 1NF, and every non-prime attribute is fully functionally dependent on every candidate key; no partial dependency on a proper subset of a candidate key.",
        ],
        [
          "3NF",
          "In 2NF, and no non-prime attribute is transitively dependent on a candidate key.",
        ],
        [
          "BCNF",
          "For every non-trivial functional dependency X → Y, X must be a superkey.",
        ],
      ],
    },
    note: "Formal definitions use functional dependencies and candidate keys. Real-world normalization decisions should consider the actual data model and workload.",
    tip: "Learn the progression: 1NF removes repeating groups, 2NF addresses partial dependencies, 3NF addresses transitive dependencies, and BCNF strengthens determinant requirements.",
  },

  {
    id: "sql-denormalization",
    number: 29,
    title: "What is Denormalization?",
    description: [
      "Denormalization is the intentional introduction of redundant or precomputed data to improve read performance or simplify queries.",
      "It can reduce the number of joins or expensive calculations required for frequently accessed data.",
    ],
    list: [
      "Can improve read performance.",
      "Can simplify reporting queries.",
      "May increase storage requirements.",
      "Can make updates more complicated.",
      "Requires careful consistency management.",
    ],
    tip: "Normalization is mainly about reducing redundancy; denormalization intentionally introduces some redundancy for performance or simplicity.",
  },

  {
    id: "sql-indexes",
    number: 30,
    title: "What is an Index in SQL?",
    description: [
      "An index is a database structure that helps the database locate rows more efficiently without scanning the entire table in many situations.",
      "Indexes are commonly created on columns used frequently in filtering, joining, and sorting.",
    ],
    examples: [
      {
        id: "sql-index-example",
        number: "Example",
        subtitle: "Creating an index",
        code: `
CREATE INDEX idx_employee_email
ON employees(email);

-- Query that may benefit from the index
SELECT *
FROM employees
WHERE email = 'user@example.com';
`,
      },
    ],
    list: [
      "Can speed up suitable SELECT queries.",
      "Can support efficient lookups and joins.",
      "Consumes additional storage.",
      "Can slow down INSERT, UPDATE, and DELETE operations because indexes may need maintenance.",
      "Should be designed according to actual query workloads.",
    ],
    tip: "Indexes improve some reads but add storage and write overhead. Do not create indexes blindly.",
  },

  {
    id: "sql-clustered-nonclustered-index",
    number: 31,
    title:
      "What is the difference between clustered and non-clustered indexes?",
    description: [
      "A clustered index determines how table rows are organized or stored according to the database engine's storage model.",
      "A non-clustered index is a separate index structure that contains indexed values and references to the corresponding rows.",
    ],
    table: {
      headers: ["Clustered Index", "Non-Clustered Index"],
      rows: [
        [
          "Defines the table's row organization in systems that support clustered storage.",
          "Separate structure with references to table rows.",
        ],
        [
          "Usually one clustered organization per table.",
          "Multiple non-clustered indexes may be created.",
        ],
        [
          "Can be efficient for range access on the indexed key.",
          "Can speed up lookups on additional columns.",
        ],
        [
          "Exact implementation varies by database.",
          "Exact implementation varies by database.",
        ],
      ],
    },
    note: "The terminology and implementation differ across database engines. For example, SQL Server explicitly distinguishes clustered and non-clustered indexes.",
  },

  {
    id: "sql-views",
    number: 32,
    title: "What is a View in SQL?",
    description: [
      "A View is a named query that presents data from one or more tables as a virtual table.",
      "A regular view usually stores the query definition rather than a separate copy of its result data.",
    ],
    examples: [
      {
        id: "sql-view-example",
        number: "Example",
        subtitle: "Creating and using a view",
        code: `
CREATE VIEW high_salary_employees AS
SELECT
  id,
  name,
  salary
FROM employees
WHERE salary > 60000;

-- Use the view
SELECT *
FROM high_salary_employees;
`,
      },
    ],
    tip: "Views can simplify complex queries and provide a controlled way to expose selected columns or rows.",
  },

  {
    id: "sql-stored-procedure",
    number: 33,
    title: "What is a Stored Procedure?",
    description: [
      "A Stored Procedure is a named collection of SQL statements and procedural logic stored in the database.",
      "It can be executed when needed and may accept input or output parameters depending on the database system.",
    ],
    examples: [
      {
        id: "sql-procedure-example",
        number: "Example",
        subtitle: "Stored procedure in MySQL",
        code: `
DELIMITER //

CREATE PROCEDURE GetEmployees()
BEGIN
  SELECT *
  FROM employees;
END //

DELIMITER ;

CALL GetEmployees();
`,
      },
    ],
    note: "Stored procedure syntax, parameter handling, and procedural features differ between MySQL, PostgreSQL, SQL Server, and Oracle.",
  },

  {
    id: "sql-trigger",
    number: 34,
    title: "What is a Trigger in SQL?",
    description: [
      "A Trigger is a database routine that executes automatically in response to specified events on a table or database.",
      "Common trigger events include INSERT, UPDATE, and DELETE.",
    ],
    examples: [
      {
        id: "sql-trigger-example",
        number: "Example",
        subtitle: "MySQL trigger example",
        code: `
CREATE TRIGGER before_employee_insert
BEFORE INSERT ON employees
FOR EACH ROW
BEGIN
  SET NEW.name = TRIM(NEW.name);
END;
`,
      },
    ],
    note: "Trigger syntax and supported timing vary by database. Some engines require different delimiter, function, or trigger-body syntax.",
    warning:
      "Triggers can introduce hidden side effects. Keep them understandable and document any automatic changes they perform.",
  },

  // =====================================================
  // 5. TRANSACTIONS AND ADVANCED SQL
  // =====================================================

  {
    id: "sql-transactions",
    number: 35,
    title: "What is a Transaction in SQL?",
    description: [
      "A transaction is a logical unit of database work that may contain one or more SQL statements.",
      "Transactions help ensure that related operations succeed or fail together according to the database's transaction rules.",
    ],
    examples: [
      {
        id: "sql-transaction-example",
        number: "Example",
        subtitle: "Bank transfer transaction",
        code: `
BEGIN;

UPDATE accounts
SET balance = balance - 1000
WHERE account_id = 1;

UPDATE accounts
SET balance = balance + 1000
WHERE account_id = 2;

COMMIT;
`,
      },
    ],
    note: "BEGIN, START TRANSACTION, and transaction syntax vary across database systems. Ensure the statements use transactional tables and that the application checks affected rows and errors.",
  },

  {
    id: "sql-acid-properties",
    number: 36,
    title: "What are ACID properties in SQL?",
    description: [
      "ACID describes four important properties used to explain reliable database transactions.",
    ],
    table: {
      headers: ["Property", "Meaning"],
      rows: [
        ["Atomicity", "A transaction is treated as an all-or-nothing unit."],
        [
          "Consistency",
          "A transaction preserves defined database rules and constraints.",
        ],
        [
          "Isolation",
          "Concurrent transactions are controlled to prevent unacceptable interference.",
        ],
        [
          "Durability",
          "Committed changes are designed to survive failures according to the database's durability guarantees.",
        ],
      ],
    },
    tip: "Remember ACID: Atomicity, Consistency, Isolation, and Durability.",
  },

  {
    id: "sql-commit-rollback-savepoint",
    number: 37,
    title: "What are COMMIT, ROLLBACK, and SAVEPOINT?",
    description: [
      "These are transaction control operations used to manage database changes.",
    ],
    table: {
      headers: ["Command", "Purpose"],
      rows: [
        ["COMMIT", "Makes the current transaction's changes permanent."],
        ["ROLLBACK", "Undoes uncommitted changes in the current transaction."],
        [
          "SAVEPOINT",
          "Creates a point inside a transaction to which a partial rollback can be made.",
        ],
      ],
    },
    examples: [
      {
        id: "sql-savepoint-example",
        number: "Example",
        subtitle: "Using SAVEPOINT",
        code: `
BEGIN;

UPDATE employees
SET salary = salary + 1000
WHERE id = 1;

SAVEPOINT salary_updated;

UPDATE employees
SET salary = salary + 5000
WHERE id = 2;

ROLLBACK TO SAVEPOINT salary_updated;

COMMIT;
`,
      },
    ],
    note: "The exact syntax and transaction behavior can differ between database systems. Some commands also cause implicit commits in certain engines.",
  },

  {
    id: "sql-delete-truncate-drop",
    number: 38,
    title: "What is the difference between DELETE, TRUNCATE, and DROP?",
    description: [
      "DELETE removes selected rows from a table.",
      "TRUNCATE removes all rows from a table using a database-specific operation.",
      "DROP removes the database object itself, such as a table.",
    ],
    table: {
      headers: ["DELETE", "TRUNCATE", "DROP"],
      rows: [
        [
          "Removes rows.",
          "Removes all table rows.",
          "Removes the table or other database object.",
        ],
        ["Can use WHERE.", "Does not use WHERE.", "Does not use WHERE."],
        [
          "Table structure remains.",
          "Table structure generally remains.",
          "Object structure is removed.",
        ],
        [
          "Can be transactional depending on the database and conditions.",
          "Transactional behavior varies by database.",
          "Transactional behavior varies by database.",
        ],
      ],
    },
    examples: [
      {
        id: "sql-delete-truncate-drop-example",
        number: "Example",
        subtitle: "DELETE, TRUNCATE, and DROP",
        code: `
-- Delete selected records
DELETE FROM employees
WHERE salary < 20000;

-- Remove all rows
TRUNCATE TABLE employees;

-- Remove the table itself
DROP TABLE employees;
`,
      },
    ],
    warning:
      "These operations have different effects and recovery behavior. Check the database engine and transaction context before running destructive commands.",
  },

  {
    id: "sql-cte",
    number: 39,
    title: "What is a CTE in SQL?",
    description: [
      "CTE stands for Common Table Expression. It is a named temporary result set defined using the WITH clause and available to the statement that follows it.",
      "CTEs can make complex queries easier to read and organize. Recursive CTEs can also be used for hierarchical data.",
    ],
    examples: [
      {
        id: "sql-cte-example",
        number: "Example",
        subtitle: "Using a CTE",
        code: `
WITH high_salary AS (
  SELECT *
  FROM employees
  WHERE salary > 50000
)
SELECT *
FROM high_salary;
`,
      },
    ],
    tip: "Use CTEs to break complex SQL queries into understandable steps.",
  },

  {
    id: "sql-window-functions",
    number: 40,
    title: "What are Window Functions in SQL?",
    description: [
      "Window functions perform calculations across a set of related rows while keeping the individual rows in the result.",
      "Unlike ordinary aggregate functions with GROUP BY, window functions do not collapse the rows into one result per group.",
    ],
    table: {
      headers: ["Function", "Purpose"],
      rows: [
        ["ROW_NUMBER()", "Assigns a unique sequential number within a window."],
        ["RANK()", "Assigns ranks and leaves gaps after ties."],
        ["DENSE_RANK()", "Assigns ranks without gaps after ties."],
        ["LAG()", "Reads a value from a previous row."],
        ["LEAD()", "Reads a value from a following row."],
        ["SUM() OVER()", "Calculates a windowed sum."],
        ["AVG() OVER()", "Calculates a windowed average."],
      ],
    },
    examples: [
      {
        id: "sql-window-example",
        number: "Example",
        subtitle: "Ranking employees by salary",
        code: `
SELECT
  name,
  department_id,
  salary,
  ROW_NUMBER() OVER (
    PARTITION BY department_id
    ORDER BY salary DESC
  ) AS row_num
FROM employees;
`,
      },
    ],
    tip: "Understand OVER, PARTITION BY, and ORDER BY. They are essential parts of window-function queries.",
  },

  {
    id: "sql-query-execution-order",
    number: 41,
    title: "What is the logical execution order of a SELECT query?",
    description: [
      "SQL statements are written in one order, but the logical processing of a SELECT query follows a different order.",
      "Understanding this order helps explain why aliases and aggregate functions behave differently in different clauses.",
    ],
    orderedList: [
      "FROM and JOIN",
      "ON",
      "WHERE",
      "GROUP BY",
      "HAVING",
      "SELECT",
      "DISTINCT",
      "ORDER BY",
      "LIMIT or the database-specific row limiting clause",
    ],
    examples: [
      {
        id: "sql-execution-order-example",
        number: "Example",
        subtitle: "A query using multiple clauses",
        code: `
SELECT
  department_id,
  AVG(salary) AS average_salary
FROM employees
WHERE salary > 20000
GROUP BY department_id
HAVING AVG(salary) > 40000
ORDER BY average_salary DESC;
`,
      },
    ],
    note: "This is a simplified logical processing order. The database optimizer may use a different physical execution plan.",
  },

  {
    id: "sql-query-optimization",
    number: 42,
    title: "How do you optimize SQL queries?",
    description: [
      "SQL query optimization means improving query performance while preserving the correct result.",
      "Optimization involves understanding the query plan, table structure, indexes, data volume, and workload.",
    ],
    list: [
      "Use EXPLAIN or the database's execution-plan tools.",
      "Create indexes based on real query patterns.",
      "Select only the required columns instead of using SELECT * unnecessarily.",
      "Avoid unnecessary joins and repeated subqueries.",
      "Filter data as early as appropriate.",
      "Use appropriate data types.",
      "Avoid applying functions to indexed columns in ways that prevent efficient index use.",
      "Use pagination for large result sets.",
      "Monitor slow queries and actual execution statistics.",
      "Review index usage and write overhead.",
    ],
    tip: "Do not guess that an index will help. Inspect the query plan and measure performance.",
  },

  {
    id: "sql-injection",
    number: 43,
    title: "What is SQL Injection, and how can you prevent it?",
    description: [
      "SQL Injection is a security vulnerability in which untrusted input changes the meaning of a SQL query.",
      "It commonly occurs when applications concatenate user input directly into SQL statements.",
    ],
    examples: [
      {
        id: "sql-injection-bad-example",
        number: "Example 1",
        subtitle: "Unsafe query construction",
        code: `
-- Unsafe: user input is concatenated into SQL
query = "SELECT * FROM users WHERE email = '" + email + "'";
`,
      },
      {
        id: "sql-injection-safe-example",
        number: "Example 2",
        subtitle: "Parameterized query pattern",
        code: `
-- PostgreSQL-style parameter placeholder
SELECT *
FROM users
WHERE email = $1;

-- MySQL-style parameter placeholder
SELECT *
FROM users
WHERE email = ?;
`,
      },
    ],
    list: [
      "Use parameterized queries or prepared statements.",
      "Avoid building SQL by concatenating untrusted input.",
      "Validate input according to the application's requirements.",
      "Use least-privilege database accounts.",
      "Avoid exposing detailed database errors to users.",
    ],
    warning:
      "Input validation alone does not prevent SQL injection. Parameterized queries are the primary defense for values.",
  },

  // =====================================================
  // 6. PRACTICAL SQL INTERVIEW QUESTIONS
  // =====================================================

  {
    id: "sql-second-highest-salary",
    number: 44,
    title: "How do you find the second-highest salary in SQL?",
    description: [
      "This is one of the most frequently asked SQL interview questions.",
      "There are multiple approaches. The correct choice depends on whether the interviewer wants the second distinct salary or the employee rows belonging to that salary.",
    ],
    examples: [
      {
        id: "sql-second-highest-subquery",
        number: "Solution 1",
        subtitle: "Using a subquery",
        code: `
SELECT MAX(salary) AS second_highest_salary
FROM employees
WHERE salary < (
  SELECT MAX(salary)
  FROM employees
);
`,
        description:
          "Finds the largest salary that is lower than the overall maximum salary. It returns NULL if no second distinct salary exists.",
      },
      {
        id: "sql-second-highest-offset",
        number: "Solution 2",
        subtitle: "Using DISTINCT and OFFSET",
        code: `
SELECT DISTINCT salary
FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET 1;
`,
        description:
          "This syntax is supported by MySQL and PostgreSQL. Other databases use different row-limiting syntax.",
      },
      {
        id: "sql-second-highest-dense-rank",
        number: "Solution 3",
        subtitle: "Using DENSE_RANK",
        code: `
SELECT salary
FROM (
  SELECT
    salary,
    DENSE_RANK() OVER (
      ORDER BY salary DESC
    ) AS salary_rank
  FROM employees
) ranked
WHERE salary_rank = 2;
`,
        description:
          "DENSE_RANK handles duplicate salaries by assigning the same rank to equal salary values.",
      },
    ],
    tip: "Always clarify whether the question asks for the second distinct salary or the second employee row.",
  },

  {
    id: "sql-nth-highest-salary",
    number: 45,
    title: "How do you find the Nth-highest salary in SQL?",
    description: [
      "DENSE_RANK is a useful approach when the requirement is to find the Nth distinct salary.",
      "The query ranks salary values in descending order and selects the requested rank.",
    ],
    examples: [
      {
        id: "sql-nth-highest-example",
        number: "Solution",
        subtitle: "Find the third-highest distinct salary",
        code: `
SELECT salary
FROM (
  SELECT
    salary,
    DENSE_RANK() OVER (
      ORDER BY salary DESC
    ) AS salary_rank
  FROM employees
) ranked
WHERE salary_rank = 3;
`,
      },
    ],
    tip: "Use DENSE_RANK for the Nth distinct salary. RANK and ROW_NUMBER answer different ranking requirements.",
  },

  {
    id: "sql-find-duplicate-records",
    number: 46,
    title: "How do you find duplicate records in SQL?",
    description: [
      "GROUP BY and HAVING can identify values that appear more than once.",
      "You should decide which column or combination of columns defines a duplicate.",
    ],
    examples: [
      {
        id: "sql-duplicate-records-example",
        number: "Example",
        subtitle: "Find duplicate email addresses",
        code: `
SELECT
  email,
  COUNT(*) AS duplicate_count
FROM employees
GROUP BY email
HAVING COUNT(*) > 1;
`,
      },
    ],
    tip: "GROUP BY identifies repeated values, and HAVING COUNT(*) > 1 filters groups with duplicates.",
  },

  {
    id: "sql-delete-duplicate-records",
    number: 47,
    title: "How do you delete duplicate records while keeping one row?",
    description: [
      "A common solution uses ROW_NUMBER to assign a sequence number to rows within each duplicate group.",
      "Rows with a sequence number greater than one are considered duplicates and can be deleted.",
      "Use a stable unique identifier to determine which record should be retained.",
    ],
    examples: [
      {
        id: "sql-delete-duplicates-example",
        number: "Example",
        subtitle: "Identify duplicate rows",
        code: `
WITH ranked AS (
  SELECT
    id,
    email,
    ROW_NUMBER() OVER (
      PARTITION BY email
      ORDER BY id
    ) AS row_num
  FROM employees
)
SELECT *
FROM ranked
WHERE row_num > 1;
`,
      },
    ],
    note: "The example identifies rows to remove but does not delete them. Actual DELETE syntax using a CTE or joined subquery differs by database. Preview the rows, back up the data, and use a transaction where supported before deleting.",
    tip: "First identify duplicate rows with SELECT. Only then write and test the DELETE statement.",
  },

  {
    id: "sql-highest-salary-department",
    number: 48,
    title: "How do you find the highest-paid employee in each department?",
    description: [
      "This problem can be solved with a window function using PARTITION BY department_id.",
      "DENSE_RANK assigns the same rank to employees with equal salaries, so it returns all employees tied for the highest salary in each department.",
    ],
    examples: [
      {
        id: "sql-highest-department-example",
        number: "Example",
        subtitle: "Highest salary in each department",
        code: `
SELECT
  name,
  department_id,
  salary
FROM (
  SELECT
    name,
    department_id,
    salary,
    DENSE_RANK() OVER (
      PARTITION BY department_id
      ORDER BY salary DESC
    ) AS salary_rank
  FROM employees
) ranked
WHERE salary_rank = 1;
`,
      },
    ],
    tip: "PARTITION BY creates a separate ranking group for each department.",
  },

  {
    id: "sql-employees-above-average",
    number: 49,
    title: "How do you find employees earning more than the company average?",
    description: [
      "Use a scalar subquery to calculate the overall average salary, then compare each employee's salary with that result.",
    ],
    examples: [
      {
        id: "sql-above-average-example",
        number: "Example",
        subtitle: "Employees above average salary",
        code: `
SELECT
  name,
  salary
FROM employees
WHERE salary > (
  SELECT AVG(salary)
  FROM employees
);
`,
      },
    ],
    tip: "The inner query calculates one value, and the outer query compares every employee against it.",
  },

  {
    id: "sql-employees-without-department",
    number: 50,
    title: "How do you find employees who do not belong to any department?",
    description: [
      "You can use IS NULL when the department_id column is NULL, or use NOT EXISTS when checking whether a related department record exists.",
    ],
    examples: [
      {
        id: "sql-no-department-example",
        number: "Example 1",
        subtitle: "Find employees with NULL department",
        code: `
SELECT *
FROM employees
WHERE department_id IS NULL;
`,
      },
      {
        id: "sql-no-department-exists",
        number: "Example 2",
        subtitle: "Find employees without a matching department",
        code: `
SELECT e.*
FROM employees e
WHERE NOT EXISTS (
  SELECT 1
  FROM departments d
  WHERE d.department_id = e.department_id
);
`,
      },
    ],
    note: "The second query also finds employees whose department_id is non-NULL but references no existing department.",
  },

  {
    id: "sql-department-employee-count",
    number: 51,
    title: "How do you count employees in each department?",
    description: [
      "Use GROUP BY to group employees by department and COUNT to calculate the number of employees in each group.",
      "If departments with zero employees must also appear, start from the departments table and use LEFT JOIN.",
    ],
    examples: [
      {
        id: "sql-department-count-example",
        number: "Example",
        subtitle: "Include departments with zero employees",
        code: `
SELECT
  d.department_id,
  d.department_name,
  COUNT(e.id) AS total_employees
FROM departments d
LEFT JOIN employees e
  ON d.department_id = e.department_id
GROUP BY
  d.department_id,
  d.department_name;
`,
      },
    ],
    tip: "Use COUNT(e.id), not COUNT(*), when counting matching employees after a LEFT JOIN.",
  },

  {
    id: "sql-running-total",
    number: 52,
    title: "How do you calculate a running total in SQL?",
    description: [
      "A running total calculates a cumulative sum across ordered rows.",
      "A windowed SUM with ORDER BY is commonly used for this task.",
    ],
    examples: [
      {
        id: "sql-running-total-example",
        number: "Example",
        subtitle: "Calculate cumulative sales",
        code: `
SELECT
  sale_date,
  amount,
  SUM(amount) OVER (
    ORDER BY sale_date
    ROWS BETWEEN UNBOUNDED PRECEDING
    AND CURRENT ROW
  ) AS running_total
FROM sales;
`,
      },
    ],
    tip: "Understand the window frame. An explicit ROWS frame makes the intended cumulative calculation clear.",
  },

  {
    id: "sql-row-number-rank-dense-rank",
    number: 53,
    title: "What is the difference between ROW_NUMBER, RANK, and DENSE_RANK?",
    description: [
      "These are ranking window functions. They differ in how they handle tied values.",
    ],
    table: {
      headers: ["Salary", "ROW_NUMBER", "RANK", "DENSE_RANK"],
      rows: [
        ["90000", "1", "1", "1"],
        ["80000", "2", "2", "2"],
        ["80000", "3", "2", "2"],
        ["70000", "4", "4", "3"],
      ],
    },
    description: [
      "ROW_NUMBER assigns a different sequential number to every row.",
      "RANK assigns the same rank to tied values and leaves gaps after ties.",
      "DENSE_RANK assigns the same rank to tied values without leaving gaps.",
    ],
    examples: [
      {
        id: "sql-ranking-example",
        number: "Example",
        subtitle: "Compare ranking functions",
        code: `
SELECT
  name,
  salary,
  ROW_NUMBER() OVER (ORDER BY salary DESC) AS row_num,
  RANK() OVER (ORDER BY salary DESC) AS salary_rank,
  DENSE_RANK() OVER (ORDER BY salary DESC) AS dense_rank
FROM employees;
`,
      },
    ],
    tip: "For distinct salary rankings, DENSE_RANK is often the most useful choice.",
  },

  {
    id: "sql-pagination",
    number: 54,
    title: "How do you implement pagination in SQL?",
    description: [
      "Pagination retrieves a limited number of rows at a time instead of returning the entire dataset.",
      "LIMIT and OFFSET are commonly used in MySQL and PostgreSQL. Other database systems use different syntax.",
    ],
    examples: [
      {
        id: "sql-pagination-example",
        number: "Example 1",
        subtitle: "MySQL and PostgreSQL pagination",
        code: `
SELECT *
FROM employees
ORDER BY id
LIMIT 10 OFFSET 20;
`,
      },
      {
        id: "sql-pagination-sqlserver",
        number: "Example 2",
        subtitle: "SQL Server pagination",
        code: `
SELECT *
FROM employees
ORDER BY id
OFFSET 20 ROWS
FETCH NEXT 10 ROWS ONLY;
`,
      },
    ],
    note: "Always use a deterministic ORDER BY for pagination. For very large datasets, keyset pagination may perform better than large OFFSET values.",
  },

  {
    id: "sql-employee-manager",
    number: 55,
    title: "How do you find employees earning more than their managers?",
    description: [
      "This problem uses a SELF JOIN because employee and manager records are stored in the same employees table.",
      "The employee's manager_id references the manager's id.",
    ],
    examples: [
      {
        id: "sql-employee-manager-example",
        number: "Example",
        subtitle: "Employees earning more than their managers",
        code: `
SELECT
  e.name AS employee_name,
  e.salary AS employee_salary,
  m.name AS manager_name,
  m.salary AS manager_salary
FROM employees e
INNER JOIN employees m
  ON e.manager_id = m.id
WHERE e.salary > m.salary;
`,
      },
    ],
    tip: "Use table aliases such as e and m to distinguish the employee and manager records.",
  },

  {
    id: "sql-find-common-records",
    number: 56,
    title: "How do you find common records between two tables?",
    description: [
      "You can use INNER JOIN or EXISTS to find records that have a matching value in both tables.",
      "Use the join condition that represents the actual relationship between the tables.",
    ],
    examples: [
      {
        id: "sql-common-records-example",
        number: "Example",
        subtitle: "Find customers who have placed orders",
        code: `
SELECT DISTINCT
  c.customer_id,
  c.customer_name
FROM customers c
INNER JOIN orders o
  ON c.customer_id = o.customer_id;
`,
      },
    ],
    tip: "Use INNER JOIN when you need columns from both tables; use EXISTS when you only need to check for a match.",
  },

  {
    id: "sql-consecutive-records",
    number: 57,
    title: "How do you find consecutive records using SQL?",
    description: [
      "Window functions such as LAG and LEAD can compare a row with a previous or following row.",
      "For consecutive dates, numeric sequences, or activity records, the required condition depends on what consecutive means in the problem.",
    ],
    examples: [
      {
        id: "sql-consecutive-example",
        number: "Example",
        subtitle: "Compare each date with the previous date",
        code: `
SELECT
  order_date,
  LAG(order_date) OVER (
    ORDER BY order_date
  ) AS previous_date
FROM orders;
`,
      },
    ],
    note: "This query displays the previous date; it does not by itself identify every consecutive-date group. Use date arithmetic and grouping logic for a complete gaps-and-islands solution.",
  },
];

export default sqlArrQuestions;
