export const pythonArrQuestions = [
  // ==========================================
  // PYTHON FUNDAMENTALS
  // ==========================================

  {
    id: "python-introduction",
    number: 1,
    title: "What is Python and why is it used?",

    description: [
      "Python is a high-level, interpreted, general-purpose programming language known for its simple syntax, readability and large collection of libraries.",

      "Python is widely used in web development, automation, artificial intelligence, machine learning, data science, scripting and backend development.",

      "Python supports multiple programming approaches, including procedural, object-oriented and functional programming.",
    ],

    list: [
      "Easy-to-read and beginner-friendly syntax.",
      "Dynamically typed programming language.",
      "Large standard library and third-party packages.",
      "Supports object-oriented programming.",
      "Cross-platform compatibility.",
      "Automatic memory management.",
    ],

    tip: "In an interview, explain Python as a high-level, general-purpose language. CPython is its most widely used implementation.",
  },

  {
    id: "python-data-types",
    number: 2,
    title: "What are the different data types in Python?",

    description: [
      "Data types define the kind of value a variable can store. Python provides several built-in data types.",
    ],

    table: {
      headers: ["Category", "Data Types", "Example"],
      rows: [
        ["Numeric", "int, float, complex", "10, 10.5, 2+3j"],
        ["Boolean", "bool", "True, False"],
        ["Text", "str", '"Hello"'],
        ["Sequence", "list, tuple, range", "[1, 2], (1, 2)"],
        ["Mapping", "dict", "{'name': 'Aman'}"],
        ["Set", "set, frozenset", "{1, 2, 3}"],
        ["Binary", "bytes, bytearray", "b'Hello'"],
        ["None", "NoneType", "None"],
      ],
    },

    examples: [
      {
        id: "python-data-types-example",
        number: "2.1",
        subtitle: "Examples of Python data types",

        code: `
name = "Krishna"
age = 22
salary = 25000.50
is_active = True

skills = ["Python", "JavaScript"]
coordinates = (10, 20)
student = {"name": "Krishna", "age": 22}
unique_numbers = {1, 2, 3}

print(type(name))
print(type(age))
print(type(salary))
print(type(is_active))
print(type(skills))
print(type(coordinates))
print(type(student))
print(type(unique_numbers))
        `,
      },
    ],
  },

  {
    id: "python-list-tuple-set-dictionary",
    number: 3,
    title: "What is the difference between List, Tuple, Set and Dictionary?",

    description: [
      "Python provides four commonly used collection data types. They store multiple values, but their properties and use cases are different.",
    ],

    table: {
      headers: ["Feature", "List", "Tuple", "Set", "Dictionary"],
      rows: [
        ["Syntax", "[]", "()", "{}", "{key: value}"],
        ["Ordered", "Yes", "Yes", "No guaranteed order", "Yes"],
        ["Mutable", "Yes", "No", "Yes", "Yes"],
        [
          "Duplicates",
          "Allowed",
          "Allowed",
          "Not allowed",
          "Keys cannot duplicate",
        ],
        ["Indexing", "Yes", "Yes", "No", "By key"],
      ],
    },

    examples: [
      {
        id: "python-collections-example",
        number: "3.1",
        subtitle: "Collection examples",

        code: `
# List
numbers = [10, 20, 30, 10]

# Tuple
coordinates = (10, 20, 30)

# Set
unique_numbers = {10, 20, 30}

# Dictionary
student = {
    "name": "Krishna",
    "age": 22
}

print(numbers)
print(coordinates)
print(unique_numbers)
print(student)
        `,
      },
    ],

    tip: "Use a list when you need a mutable ordered collection, a tuple for an immutable collection, a set for unique values and a dictionary for key-value data.",
  },

  {
    id: "python-mutable-immutable",
    number: 4,
    title: "What are Mutable and Immutable data types?",

    description: [
      "Mutable objects can be modified after they are created. Immutable objects cannot be changed after creation.",
    ],

    table: {
      headers: ["Mutable", "Immutable"],
      rows: [
        ["list", "int"],
        ["dict", "float"],
        ["set", "str"],
        ["bytearray", "tuple"],
        ["", "frozenset"],
        ["", "bool"],
      ],
    },

    examples: [
      {
        id: "python-mutable-example",
        number: "4.1",
        subtitle: "Mutable object example",

        code: `
numbers = [10, 20, 30]

numbers.append(40)

print(numbers)

# Output:
# [10, 20, 30, 40]
        `,
      },
      {
        id: "python-immutable-example",
        number: "4.2",
        subtitle: "Immutable object example",

        code: `
name = "Python"

name = name + " Programming"

print(name)

# A new string object is created.
        `,
      },
    ],
  },

  {
    id: "python-variable",
    number: 5,
    title: "What is a variable in Python?",

    description: [
      "A variable is a name that refers to an object in memory. Python does not require explicit variable type declarations because it uses dynamic typing.",
    ],

    examples: [
      {
        id: "python-variable-example",
        number: "5.1",
        subtitle: "Variable example",

        code: `
name = "Krishna"
age = 22
salary = 30000

print(name)
print(age)
print(salary)

age = 23

print(age)
        `,
      },
    ],
  },

  {
    id: "python-type-casting",
    number: 6,
    title: "What is Type Casting in Python?",

    description: [
      "Type casting means converting one data type into another. Python provides built-in conversion functions such as int(), float(), str(), list() and tuple().",
    ],

    examples: [
      {
        id: "python-type-casting-example",
        number: "6.1",
        subtitle: "Type conversion example",

        code: `
number = "100"

converted_number = int(number)

price = 99

converted_price = float(price)

age = 22

converted_age = str(age)

print(converted_number)
print(converted_price)
print(converted_age)
        `,
      },
    ],

    tip: "Remember that int('hello') raises a ValueError because the string cannot be converted into an integer.",
  },

  {
    id: "python-operators",
    number: 7,
    title: "What are the different types of operators in Python?",

    description: [
      "Operators are symbols or keywords used to perform operations on variables and values.",
    ],

    table: {
      headers: ["Operator Type", "Operators", "Purpose"],
      rows: [
        ["Arithmetic", "+, -, *, /, %, //, **", "Mathematical operations"],
        ["Comparison", "==, !=, >, <, >=, <=", "Compare values"],
        ["Logical", "and, or, not", "Combine conditions"],
        ["Assignment", "=, +=, -=, *=", "Assign values"],
        ["Membership", "in, not in", "Check membership"],
        ["Identity", "is, is not", "Check object identity"],
        ["Bitwise", "&, |, ^, ~, <<, >>", "Bit-level operations"],
      ],
    },

    examples: [
      {
        id: "python-operators-example",
        number: "7.1",
        subtitle: "Operator examples",

        code: `
a = 10
b = 3

print(a + b)
print(a - b)
print(a * b)
print(a / b)
print(a // b)
print(a % b)
print(a ** b)
        `,
      },
    ],
  },

  {
    id: "python-if-else",
    number: 8,
    title: "Explain if, elif and else statements in Python.",

    description: [
      "Conditional statements execute different blocks of code depending on whether a condition is true or false.",
    ],

    examples: [
      {
        id: "python-if-else-example",
        number: "8.1",
        subtitle: "Conditional example",

        code: `
marks = 85

if marks >= 90:
    print("Grade A")

elif marks >= 75:
    print("Grade B")

elif marks >= 50:
    print("Grade C")

else:
    print("Fail")
        `,
      },
    ],
  },

  {
    id: "python-loops",
    number: 9,
    title: "What is the difference between for loop and while loop?",

    description: [
      "A for loop iterates over a sequence or iterable. A while loop repeatedly executes as long as its condition remains true.",
    ],

    examples: [
      {
        id: "python-for-loop-example",
        number: "9.1",
        subtitle: "For loop",

        code: `
for number in range(1, 6):
    print(number)
        `,
      },
      {
        id: "python-while-loop-example",
        number: "9.2",
        subtitle: "While loop",

        code: `
number = 1

while number <= 5:
    print(number)
    number += 1
        `,
      },
    ],
  },

  // ==========================================
  // FUNCTIONS AND ADVANCED PYTHON
  // ==========================================

  {
    id: "python-functions",
    number: 10,
    title: "What is a function in Python?",

    description: [
      "A function is a reusable block of code that performs a specific task. Functions help organise code, avoid repetition and improve maintainability.",
    ],

    examples: [
      {
        id: "python-function-example",
        number: "10.1",
        subtitle: "Function example",

        code: `
def add_numbers(a, b):
    return a + b

result = add_numbers(10, 20)

print(result)

# Output: 30
        `,
      },
    ],
  },

  {
    id: "python-args-kwargs",
    number: 11,
    title: "What are *args and **kwargs in Python?",

    description: [
      "*args collects additional positional arguments into a tuple, while **kwargs collects additional keyword arguments into a dictionary.",
      "They are useful when a function needs to accept a flexible number of arguments.",
    ],

    examples: [
      {
        id: "python-args-example",
        number: "11.1",
        subtitle: "Using *args",

        code: `
def add_numbers(*args):
    total = 0

    for number in args:
        total += number

    return total

print(add_numbers(10, 20, 30, 40))
        `,
      },
      {
        id: "python-kwargs-example",
        number: "11.2",
        subtitle: "Using **kwargs",

        code: `
def show_details(**kwargs):
    for key, value in kwargs.items():
        print(key, value)

show_details(
    name="Krishna",
    age=22,
    city="Bareilly"
)
        `,
      },
    ],

    tip: "The names args and kwargs are conventions. The important parts are the * and ** operators.",
  },

  {
    id: "python-lambda",
    number: 12,
    title: "What is a Lambda function in Python?",

    description: [
      "A lambda function is a small anonymous function defined using the lambda keyword. It can contain only one expression and is commonly used for short operations.",
    ],

    examples: [
      {
        id: "python-lambda-example",
        number: "12.1",
        subtitle: "Lambda function example",

        code: `
square = lambda number: number * number

print(square(5))

# Output: 25
        `,
      },
    ],
  },

  {
    id: "python-map-filter-reduce",
    number: 13,
    title: "Explain map(), filter() and reduce() in Python.",

    description: [
      "These functions are commonly used for functional-style operations on iterables.",
    ],

    list: [
      "map() applies a function to each item.",
      "filter() keeps items that satisfy a condition.",
      "reduce() repeatedly combines items into a single result and is available from functools.",
    ],

    examples: [
      {
        id: "python-map-example",
        number: "13.1",
        subtitle: "Using map()",

        code: `
numbers = [1, 2, 3, 4, 5]

squares = list(
    map(lambda number: number ** 2, numbers)
)

print(squares)

# [1, 4, 9, 16, 25]
        `,
      },
      {
        id: "python-filter-example",
        number: "13.2",
        subtitle: "Using filter()",

        code: `
numbers = [1, 2, 3, 4, 5, 6]

even_numbers = list(
    filter(lambda number: number % 2 == 0, numbers)
)

print(even_numbers)

# [2, 4, 6]
        `,
      },
      {
        id: "python-reduce-example",
        number: "13.3",
        subtitle: "Using reduce()",

        code: `
from functools import reduce

numbers = [1, 2, 3, 4, 5]

total = reduce(
    lambda a, b: a + b,
    numbers
)

print(total)

# 15
        `,
      },
    ],
  },

  {
    id: "python-list-comprehension",
    number: 14,
    title: "What is List Comprehension in Python?",

    description: [
      "List comprehension provides a concise way to create a new list from an iterable. It can include an expression, a loop and an optional condition.",
    ],

    examples: [
      {
        id: "python-list-comprehension-example",
        number: "14.1",
        subtitle: "List comprehension example",

        code: `
numbers = [1, 2, 3, 4, 5]

squares = [
    number ** 2
    for number in numbers
]

print(squares)
        `,
      },
      {
        id: "python-list-comprehension-filter-example",
        number: "14.2",
        subtitle: "List comprehension with condition",

        code: `
numbers = [1, 2, 3, 4, 5, 6]

even_numbers = [
    number
    for number in numbers
    if number % 2 == 0
]

print(even_numbers)
        `,
      },
    ],
  },

  {
    id: "python-decorators",
    number: 15,
    title: "What are Decorators in Python?",

    description: [
      "A decorator is a callable that takes another function or class and extends or modifies its behaviour without changing its original source code.",
      "Decorators are commonly used for logging, authentication, timing, caching and access control.",
    ],

    examples: [
      {
        id: "python-decorator-example",
        number: "15.1",
        subtitle: "Creating a decorator",

        code: `
def my_decorator(func):

    def wrapper():
        print("Before function execution")

        func()

        print("After function execution")

    return wrapper


@my_decorator
def greet():
    print("Hello Krishna")


greet()
        `,
      },
    ],

    note: "For production decorators, use functools.wraps(func) to preserve the wrapped function's metadata.",

    tip: "When Python sees @my_decorator, it effectively applies my_decorator to the function being defined.",
  },

  {
    id: "python-generators",
    number: 16,
    title: "What are Generators in Python?",

    description: [
      "A generator is a special type of iterator that produces values one at a time instead of storing all values in memory.",
      "Generators use the yield keyword and are useful when working with large datasets or streams of data.",
    ],

    examples: [
      {
        id: "python-generator-example",
        number: "16.1",
        subtitle: "Generator function",

        code: `
def generate_numbers():

    yield 1
    yield 2
    yield 3


numbers = generate_numbers()

print(next(numbers))
print(next(numbers))
print(next(numbers))
        `,
      },
    ],

    tip: "Use return to finish a function and yield to produce a value while preserving the generator's execution state.",
  },

  {
    id: "python-iterator",
    number: 17,
    title: "What is an Iterator in Python?",

    description: [
      "An iterator is an object that implements the __iter__() and __next__() methods.",
      "The __iter__() method returns the iterator itself, while __next__() returns the next value. When values are exhausted, it raises StopIteration.",
    ],

    examples: [
      {
        id: "python-iterator-example",
        number: "17.1",
        subtitle: "Iterator example",

        code: `
numbers = [10, 20, 30]

iterator = iter(numbers)

print(next(iterator))
print(next(iterator))
print(next(iterator))
        `,
      },
    ],
  },

  {
    id: "python-oop",
    number: 18,
    title: "What is OOP in Python? Explain its four pillars.",

    description: [
      "Object-Oriented Programming is a programming approach that organises code using classes and objects.",
      "Python supports the four major OOP concepts.",
    ],

    list: [
      "Encapsulation: combining data and related methods while controlling access.",
      "Inheritance: creating a class based on another class.",
      "Polymorphism: allowing different objects to respond to the same interface.",
      "Abstraction: exposing essential behaviour while hiding implementation details.",
    ],

    examples: [
      {
        id: "python-oop-example",
        number: "18.1",
        subtitle: "Class, object and inheritance",

        code: `
class Animal:

    def speak(self):
        return "Animal makes a sound"


class Dog(Animal):

    def speak(self):
        return "Dog barks"


dog = Dog()

print(dog.speak())

# Output: Dog barks
        `,
      },
    ],
  },

  {
    id: "python-self-cls",
    number: 19,
    title: "What are self and cls in Python?",

    description: [
      "self refers to the current instance of a class and is used inside instance methods to access instance attributes and methods.",
      "cls refers to the class itself and is conventionally used as the first parameter of a class method.",
    ],

    examples: [
      {
        id: "python-self-cls-example",
        number: "19.1",
        subtitle: "self and cls example",

        code: `
class Student:

    school = "ABC School"

    def __init__(self, name):
        self.name = name

    def show_name(self):
        return self.name

    @classmethod
    def show_school(cls):
        return cls.school


student = Student("Krishna")

print(student.show_name())
print(Student.show_school())
        `,
      },
    ],
  },

  {
    id: "python-instance-class-static-method",
    number: 20,
    title: "What is the difference between Instance, Class and Static methods?",

    description: [
      "Python supports three common method types. They differ in what is automatically passed as the first argument.",
    ],

    table: {
      headers: ["Method", "First Argument", "Purpose"],
      rows: [
        ["Instance method", "self", "Works with an object"],
        ["Class method", "cls", "Works with class-level data"],
        ["Static method", "None automatically", "Related utility operation"],
      ],
    },

    examples: [
      {
        id: "python-method-types-example",
        number: "20.1",
        subtitle: "All three method types",

        code: `
class Employee:

    company = "ABC"

    def __init__(self, name):
        self.name = name

    def show_name(self):
        return self.name

    @classmethod
    def show_company(cls):
        return cls.company

    @staticmethod
    def is_adult(age):
        return age >= 18


employee = Employee("Krishna")

print(employee.show_name())
print(Employee.show_company())
print(Employee.is_adult(22))
        `,
      },
    ],
  },

  // ==========================================
  // EXCEPTION HANDLING AND MEMORY
  // ==========================================

  {
    id: "python-exception-handling",
    number: 21,
    title: "Explain Exception Handling in Python.",

    description: [
      "Exception handling allows a program to handle runtime errors without terminating unexpectedly.",
      "Python provides try, except, else and finally blocks for handling exceptions.",
    ],

    list: [
      "try: contains code that may raise an exception.",
      "except: handles a matching exception.",
      "else: executes when the try block completes without an exception.",
      "finally: executes whether an exception occurs or not.",
    ],

    examples: [
      {
        id: "python-exception-example",
        number: "21.1",
        subtitle: "Exception handling example",

        code: `
try:

    number = int(input("Enter a number: "))

    result = 100 / number

except ValueError:

    print("Please enter a valid number")

except ZeroDivisionError:

    print("Cannot divide by zero")

else:

    print("Result:", result)

finally:

    print("Program completed")
        `,
      },
    ],

    tip: "Catch specific exceptions instead of using a broad except clause that can hide unexpected programming errors.",
  },

  {
    id: "python-file-handling",
    number: 22,
    title: "How does File Handling work in Python?",

    description: [
      "Python provides the open() function to create, read, write and append files.",
      "The with statement is recommended because it automatically closes the file after the block finishes.",
    ],

    table: {
      headers: ["Mode", "Purpose"],
      rows: [
        ["r", "Read a file"],
        ["w", "Write and overwrite a file"],
        ["a", "Append data to a file"],
        ["x", "Create a new file; fail if it exists"],
        ["rb", "Read binary data"],
        ["wb", "Write binary data"],
      ],
    },

    examples: [
      {
        id: "python-file-example",
        number: "22.1",
        subtitle: "Write and read a file",

        code: `
# Write into a file

with open("example.txt", "w") as file:
    file.write("Hello Python")


# Read the file

with open("example.txt", "r") as file:
    content = file.read()

print(content)
        `,
      },
    ],
  },

  {
    id: "python-shallow-deep-copy",
    number: 23,
    title: "What is the difference between Shallow Copy and Deep Copy?",

    description: [
      "A shallow copy creates a new outer object but keeps references to nested objects.",
      "A deep copy recursively copies nested objects, so changes to nested objects in the original do not affect the deep copy.",
    ],

    examples: [
      {
        id: "python-copy-example",
        number: "23.1",
        subtitle: "Shallow copy and deep copy",

        code: `
import copy

original = [[1, 2], [3, 4]]

shallow = copy.copy(original)

deep = copy.deepcopy(original)

original[0].append(99)

print("Original:", original)
print("Shallow:", shallow)
print("Deep:", deep)
        `,
      },
    ],

    tip: "Remember that copy.copy() performs a shallow copy, while copy.deepcopy() recursively copies nested objects.",
  },

  {
    id: "python-modules-packages",
    number: 24,
    title: "What are Modules and Packages in Python?",

    description: [
      "A module is a Python file containing reusable code such as functions, variables and classes.",
      "A package is a way to organise related modules into a directory structure. Regular packages commonly contain an __init__.py file.",
    ],

    examples: [
      {
        id: "python-module-example",
        number: "24.1",
        subtitle: "Importing a module",

        code: `
import math

print(math.sqrt(25))
print(math.pi)


from datetime import date

today = date.today()

print(today)
        `,
      },
    ],
  },

  {
    id: "python-memory-management",
    number: 25,
    title: "How does Memory Management work in Python?",

    description: [
      "Python manages memory automatically. In CPython, reference counting is used along with a cyclic garbage collector to help reclaim objects that are no longer reachable.",
      "Programmers generally do not manually allocate and free ordinary Python objects.",
    ],

    list: [
      "Objects are allocated in Python-managed memory.",
      "Reference counting tracks references to objects in CPython.",
      "The cyclic garbage collector detects reference cycles.",
      "The del statement removes a reference; it does not guarantee immediate destruction of an object.",
    ],

    tip: "Avoid saying that Python memory management is only garbage collection. CPython also uses reference counting.",
  },

  // ==========================================
  // PYTHON CODING INTERVIEW PROBLEMS
  // ==========================================

  {
    id: "python-reverse-string",
    number: 26,
    title:
      "Coding Problem: Reverse a String without using reverse() or slicing.",

    description: [
      "This is a common beginner-level coding problem. The goal is to reverse a string by iterating through its characters.",
    ],

    examples: [
      {
        id: "python-reverse-string-solution",
        number: "26.1",
        subtitle: "Using a for loop",

        code: `
def reverse_string(text):

    result = ""

    for index in range(len(text) - 1, -1, -1):

        result += text[index]

    return result


print(reverse_string("python"))

# Output: nohtyp
        `,
      },
      {
        id: "python-reverse-string-method-two",
        number: "26.2",
        subtitle: "Using a while loop",

        code: `
def reverse_string(text):

    result = ""
    index = len(text) - 1

    while index >= 0:

        result += text[index]
        index -= 1

    return result


print(reverse_string("hello"))
        `,
      },
    ],

    tip: "For long strings, collect characters in a list and use join() once to avoid repeated string concatenation.",
  },

  {
    id: "python-palindrome",
    number: 27,
    title: "Coding Problem: Check whether a String is a Palindrome.",

    description: [
      "A palindrome is a word, number or sequence that reads the same forward and backward.",
    ],

    examples: [
      {
        id: "python-palindrome-solution",
        number: "27.1",
        subtitle: "Palindrome using two pointers",

        code: `
def is_palindrome(text):

    left = 0
    right = len(text) - 1

    while left < right:

        if text[left] != text[right]:
            return False

        left += 1
        right -= 1

    return True


print(is_palindrome("madam"))
print(is_palindrome("hello"))
        `,
      },
      {
        id: "python-palindrome-cleaned",
        number: "27.2",
        subtitle: "Ignore spaces and punctuation",

        code: `
def is_palindrome(text):

    cleaned = ""

    for char in text.lower():

        if char.isalnum():
            cleaned += char

    return cleaned == cleaned[::-1]


print(is_palindrome("A man, a plan, a canal: Panama"))
        `,
      },
    ],
  },

  {
    id: "python-even-odd",
    number: 28,
    title: "Coding Problem: Check whether a Number is Even or Odd.",

    description: [
      "A number is even if it is completely divisible by 2. Otherwise, it is odd.",
    ],

    examples: [
      {
        id: "python-even-odd-solution",
        number: "28.1",
        subtitle: "Even or odd program",

        code: `
def check_even_odd(number):

    if number % 2 == 0:
        return "Even"

    return "Odd"


print(check_even_odd(10))
print(check_even_odd(7))
        `,
      },
    ],
  },

  {
    id: "python-prime-number",
    number: 29,
    title: "Coding Problem: Check whether a Number is Prime.",

    description: [
      "A prime number is a number greater than 1 that has exactly two positive factors: 1 and itself.",
    ],

    examples: [
      {
        id: "python-prime-solution",
        number: "29.1",
        subtitle: "Prime number program",

        code: `
def is_prime(number):

    if number <= 1:
        return False

    for i in range(2, int(number ** 0.5) + 1):

        if number % i == 0:
            return False

    return True


print(is_prime(7))
print(is_prime(10))
        `,
      },
    ],

    tip: "Checking divisors only up to the square root of the number is more efficient than checking every number up to n - 1.",
  },

  {
    id: "python-factorial",
    number: 30,
    title: "Coding Problem: Find the Factorial of a Number.",

    description: [
      "The factorial of a non-negative integer n is the product of all positive integers from 1 through n. The factorial of 0 is 1.",
    ],

    examples: [
      {
        id: "python-factorial-solution",
        number: "30.1",
        subtitle: "Factorial using a loop",

        code: `
def factorial(number):

    if number < 0:
        return "Factorial is not defined for negative numbers"

    result = 1

    for i in range(1, number + 1):
        result *= i

    return result


print(factorial(5))

# Output: 120
        `,
      },
      {
        id: "python-factorial-recursion",
        number: "30.2",
        subtitle: "Factorial using recursion",

        code: `
def factorial(number):

    if number == 0 or number == 1:
        return 1

    return number * factorial(number - 1)


print(factorial(5))
        `,
      },
    ],
  },

  {
    id: "python-fibonacci",
    number: 31,
    title: "Coding Problem: Print the Fibonacci Series.",

    description: [
      "The Fibonacci series is a sequence in which each number is the sum of the previous two numbers. A common starting sequence is 0, 1, 1, 2, 3, 5, 8.",
    ],

    examples: [
      {
        id: "python-fibonacci-solution",
        number: "31.1",
        subtitle: "Fibonacci using a loop",

        code: `
def fibonacci(n):

    first = 0
    second = 1

    for i in range(n):

        print(first, end=" ")

        first, second = second, first + second


fibonacci(8)

# Output:
# 0 1 1 2 3 5 8 13
        `,
      },
    ],
  },

  {
    id: "python-second-largest",
    number: 32,
    title: "Coding Problem: Find the Second Largest Number in a List.",

    description: [
      "Find the second-largest distinct value in a list. A correct solution should handle duplicate values and lists with fewer than two distinct numbers.",
    ],

    examples: [
      {
        id: "python-second-largest-solution",
        number: "32.1",
        subtitle: "Using set and sorting",

        code: `
def second_largest(numbers):

    unique_numbers = sorted(set(numbers))

    if len(unique_numbers) < 2:
        return None

    return unique_numbers[-2]


numbers = [10, 20, 30, 40, 40]

print(second_largest(numbers))

# Output: 30
        `,
      },
      {
        id: "python-second-largest-loop",
        number: "32.2",
        subtitle: "Without sorting",

        code: `
def second_largest(numbers):

    largest = None
    second = None

    for number in numbers:

        if largest is None or number > largest:

            if number != largest:
                second = largest

            largest = number

        elif number != largest and (
            second is None or number > second
        ):

            second = number

    return second


print(second_largest([10, 20, 30, 40, 40]))
        `,
      },
    ],
  },

  {
    id: "python-duplicates-list",
    number: 33,
    title: "Coding Problem: Find Duplicate Elements in a List.",

    description: [
      "The task is to identify values that appear more than once. A set can track values that have already been encountered.",
    ],

    examples: [
      {
        id: "python-duplicates-solution",
        number: "33.1",
        subtitle: "Find duplicate elements",

        code: `
def find_duplicates(numbers):

    seen = set()
    duplicates = set()

    for number in numbers:

        if number in seen:
            duplicates.add(number)

        else:
            seen.add(number)

    return list(duplicates)


numbers = [1, 2, 3, 2, 4, 5, 1]

print(find_duplicates(numbers))

# Output may be [1, 2]
        `,
      },
    ],
  },

  {
    id: "python-character-frequency",
    number: 34,
    title: "Coding Problem: Count the Frequency of Each Character in a String.",

    description: [
      "Use a dictionary to store each character as a key and its occurrence count as the value.",
    ],

    examples: [
      {
        id: "python-character-frequency-solution",
        number: "34.1",
        subtitle: "Character frequency using a dictionary",

        code: `
def character_frequency(text):

    frequency = {}

    for char in text:

        frequency[char] = frequency.get(char, 0) + 1

    return frequency


print(character_frequency("banana"))

# {'b': 1, 'a': 3, 'n': 2}
        `,
      },
    ],
  },

  {
    id: "python-anagram",
    number: 35,
    title: "Coding Problem: Check whether Two Strings are Anagrams.",

    description: [
      "Two strings are anagrams if they contain the same characters with the same frequencies, regardless of their order.",
    ],

    examples: [
      {
        id: "python-anagram-solution",
        number: "35.1",
        subtitle: "Using sorted()",

        code: `
def are_anagrams(first, second):

    first = first.replace(" ", "").lower()
    second = second.replace(" ", "").lower()

    return sorted(first) == sorted(second)


print(are_anagrams("listen", "silent"))
        `,
      },
      {
        id: "python-anagram-frequency",
        number: "35.2",
        subtitle: "Using character frequency",

        code: `
from collections import Counter

def are_anagrams(first, second):

    first = first.replace(" ", "").lower()
    second = second.replace(" ", "").lower()

    return Counter(first) == Counter(second)


print(are_anagrams("triangle", "integral"))
        `,
      },
    ],
  },

  {
    id: "python-missing-number",
    number: 36,
    title: "Coding Problem: Find the Missing Number in an Array.",

    description: [
      "An array contains distinct numbers from 1 to n, but one number is missing. Find the missing number.",
    ],

    examples: [
      {
        id: "python-missing-number-solution",
        number: "36.1",
        subtitle: "Using the sum formula",

        code: `
def missing_number(numbers, n):

    expected_sum = n * (n + 1) // 2

    actual_sum = sum(numbers)

    return expected_sum - actual_sum


numbers = [1, 2, 4, 5]

print(missing_number(numbers, 5))

# Output: 3
        `,
      },
    ],

    note: "This approach assumes the array contains distinct values from 1 through n, with exactly one value missing.",
  },

  {
    id: "python-sum-list",
    number: 37,
    title: "Coding Problem: Find the Sum of All Elements in a List.",

    description: [
      "Iterate through the list and accumulate each value into a running total.",
    ],

    examples: [
      {
        id: "python-sum-list-solution",
        number: "37.1",
        subtitle: "Using a loop",

        code: `
def find_sum(numbers):

    total = 0

    for number in numbers:
        total += number

    return total


print(find_sum([10, 20, 30, 40]))

# Output: 100
        `,
      },
    ],
  },

  {
    id: "python-flatten-list",
    number: 38,
    title: "Coding Problem: Flatten a Nested List.",

    description: [
      "Flattening a list means combining nested lists into a single list. The following solution flattens a list by one level.",
    ],

    examples: [
      {
        id: "python-flatten-list-solution",
        number: "38.1",
        subtitle: "Using nested list comprehension",

        code: `
nested = [
    [1, 2],
    [3, 4],
    [5, 6]
]

flat = [
    item
    for group in nested
    for item in group
]

print(flat)

# [1, 2, 3, 4, 5, 6]
        `,
      },
    ],
  },

  {
    id: "python-sort-dictionary",
    number: 39,
    title: "Coding Problem: Sort a Dictionary by its Values.",

    description: [
      "Use sorted() with dictionary items and a key function to sort the dictionary based on its values.",
    ],

    examples: [
      {
        id: "python-sort-dictionary-solution",
        number: "39.1",
        subtitle: "Sort dictionary in ascending order",

        code: `
scores = {
    "Aman": 75,
    "Riya": 95,
    "Dev": 85
}

sorted_scores = dict(
    sorted(
        scores.items(),
        key=lambda item: item[1]
    )
)

print(sorted_scores)
        `,
      },
      {
        id: "python-sort-dictionary-desc",
        number: "39.2",
        subtitle: "Sort dictionary in descending order",

        code: `
sorted_scores = dict(
    sorted(
        scores.items(),
        key=lambda item: item[1],
        reverse=True
    )
)

print(sorted_scores)
        `,
      },
    ],
  },

  {
    id: "python-remove-duplicates",
    number: 40,
    title: "Coding Problem: Remove Duplicates from a List.",

    description: [
      "Remove repeated values while keeping the first occurrence of each value. Using a set for membership checks preserves the original order in the output list.",
    ],

    examples: [
      {
        id: "python-remove-duplicates-solution",
        number: "40.1",
        subtitle: "Remove duplicates while preserving order",

        code: `
def remove_duplicates(numbers):

    result = []
    seen = set()

    for number in numbers:

        if number not in seen:

            result.append(number)
            seen.add(number)

    return result


print(remove_duplicates([1, 2, 2, 3, 1, 4]))

# [1, 2, 3, 4]
        `,
      },
    ],
  },

  {
    id: "python-count-vowels",
    number: 41,
    title: "Coding Problem: Count Vowels in a String.",

    description: [
      "Count the occurrences of a, e, i, o and u in a string. Convert the input to lowercase to handle uppercase characters.",
    ],

    examples: [
      {
        id: "python-count-vowels-solution",
        number: "41.1",
        subtitle: "Count vowels",

        code: `
def count_vowels(text):

    vowels = "aeiou"
    count = 0

    for char in text.lower():

        if char in vowels:
            count += 1

    return count


print(count_vowels("Python Programming"))

# Output: 4
        `,
      },
    ],
  },

  {
    id: "python-armstrong-number",
    number: 42,
    title: "Coding Problem: Check whether a Number is an Armstrong Number.",

    description: [
      "An Armstrong number is equal to the sum of its digits, each raised to the power of the number of digits. For example, 153 = 1³ + 5³ + 3³.",
    ],

    examples: [
      {
        id: "python-armstrong-solution",
        number: "42.1",
        subtitle: "Armstrong number program",

        code: `
def is_armstrong(number):

    if number < 0:
        return False

    digits = str(number)
    power = len(digits)

    total = sum(
        int(digit) ** power
        for digit in digits
    )

    return total == number


print(is_armstrong(153))
print(is_armstrong(123))
        `,
      },
    ],
  },

  {
    id: "python-swap-numbers",
    number: 43,
    title: "Coding Problem: Swap Two Variables Without a Third Variable.",

    description: [
      "Python supports multiple assignment, allowing two variables to exchange their values in one statement.",
    ],

    examples: [
      {
        id: "python-swap-solution",
        number: "43.1",
        subtitle: "Swap using multiple assignment",

        code: `
a = 10
b = 20

a, b = b, a

print("a =", a)
print("b =", b)
        `,
      },
    ],
  },

  {
    id: "python-list-intersection",
    number: 44,
    title: "Coding Problem: Find Common Elements Between Two Lists.",

    description: [
      "Find values that appear in both lists. A set can be used for efficient membership checks.",
    ],

    examples: [
      {
        id: "python-list-intersection-solution",
        number: "44.1",
        subtitle: "Using sets",

        code: `
def common_elements(first, second):

    return list(set(first) & set(second))


list1 = [1, 2, 3, 4]
list2 = [3, 4, 5, 6]

print(common_elements(list1, list2))
        `,
      },
    ],

    note: "A set-based solution does not guarantee the original ordering. If order matters, iterate over the first list and check membership in a set made from the second list.",
  },

  {
    id: "python-output-questions",
    number: 45,
    title: "What are some important Python Output-Based Interview Questions?",

    description: [
      "Output-based questions test your understanding of mutability, references, operators, loops and Python execution.",
    ],

    examples: [
      {
        id: "python-output-one",
        number: "45.1",
        subtitle: "Mutable list behaviour",

        code: `
a = [1, 2, 3]
b = a

b.append(4)

print(a)
print(b)

# Output:
# [1, 2, 3, 4]
# [1, 2, 3, 4]
        `,
      },
      {
        id: "python-output-two",
        number: "45.2",
        subtitle: "String immutability",

        code: `
a = "Python"
b = a

a = a + " Developer"

print(a)
print(b)

# Output:
# Python Developer
# Python
        `,
      },
      {
        id: "python-output-three",
        number: "45.3",
        subtitle: "Range behaviour",

        code: `
for i in range(1, 5):
    print(i, end=" ")

# Output:
# 1 2 3 4
        `,
      },
      {
        id: "python-output-four",
        number: "45.4",
        subtitle: "Boolean and comparison",

        code: `
print(bool([]))
print(bool("Python"))
print(10 == 10.0)
print(10 is 10.0)

# Output:
# False
# True
# True
# False
        `,
      },
    ],

    tip: "Before answering an output question, trace variable references, data types and execution order carefully. Avoid relying on object identity for numeric or string values.",
  },
];

export default pythonArrQuestions;
