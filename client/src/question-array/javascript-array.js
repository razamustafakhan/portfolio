const createQuestion = (number, id, title, description, extra = {}) => ({
  number,
  id,
  title,
  description: Array.isArray(description) ? description : [description],
  ...extra,
});

export const jsArrQuestions = [
  // =====================================================
  // SECTION 1: JAVASCRIPT FUNDAMENTALS (1–10)
  // =====================================================

  createQuestion(
    1,
    "what-is-javascript",
    "What is JavaScript?",
    [
      "JavaScript is a high-level, dynamically typed, prototype-based programming language. It is primarily used to create interactive web applications.",
      "JavaScript runs in browsers and outside browsers through runtimes such as Node.js.",
    ],
    {
      list: [
        "Frontend development and DOM manipulation",
        "Backend development using Node.js",
        "Building APIs and real-time applications",
        "Mobile and desktop application development",
      ],
      examples: [
        {
          id: "javascript-example-1",
          number: "Example",
          subtitle: "Basic JavaScript",
          code: `const message = "Hello JavaScript";
console.log(message);`,
        },
      ],
      tip: "In an interview, explain that JavaScript is a programming language, while Node.js is a runtime that allows JavaScript to execute outside the browser.",
    },
  ),

  createQuestion(
    2,
    "javascript-data-types",
    "What are JavaScript data types?",
    [
      "JavaScript has seven primitive data types and one non-primitive category called Object.",
    ],
    {
      table: {
        headers: ["Type", "Example"],
        rows: [
          ["String", '"Hello"'],
          ["Number", "100, 10.5"],
          ["BigInt", "12345678901234567890n"],
          ["Boolean", "true / false"],
          ["Undefined", "let value;"],
          ["Null", "let value = null;"],
          ["Symbol", "Symbol('id')"],
          ["Object", "{ name: 'John' }"],
        ],
      },
      tip: "Remember: typeof null returns 'object'. This is a historical JavaScript behavior.",
    },
  ),

  createQuestion(
    3,
    "var-let-const",
    "Difference between var, let and const?",
    [
      "var is function-scoped, while let and const are block-scoped. let allows reassignment, whereas const prevents reassignment.",
    ],
    {
      table: {
        headers: ["Feature", "var", "let", "const"],
        rows: [
          ["Scope", "Function", "Block", "Block"],
          ["Reassignment", "Yes", "Yes", "No"],
          ["Redeclaration in same scope", "Yes", "No", "No"],
          ["Hoisting", "Initialized as undefined", "TDZ", "TDZ"],
        ],
      },
      examples: [
        {
          id: "javascript-example-3",
          number: "Example",
          subtitle: "Variable declarations",
          code: `var age = 20;
let name = "Asha";
const country = "India";

age = 21;
name = "Rahul";

// country = "USA"; // TypeError`,
        },
      ],
    },
  ),

  createQuestion(
    4,
    "javascript-hoisting",
    "What is hoisting?",
    [
      "Hoisting is JavaScript's behavior of processing declarations before executing the code in their scope.",
      "Function declarations can be called before their declaration. var is initialized with undefined, while let and const remain in the temporal dead zone until initialized.",
    ],
    {
      examples: [
        {
          id: "javascript-example-4",
          number: "Example",
          subtitle: "Hoisting with var",
          code: `console.log(value); // undefined
var value = 10;

// Internally behaves approximately like:
// var value;
// console.log(value);
// value = 10;`,
        },
      ],
    },
  ),

  createQuestion(
    5,
    "temporal-dead-zone",
    "What is the temporal dead zone?",
    [
      "The temporal dead zone is the period between entering a scope and initializing a let or const variable.",
      "Accessing the variable during this period throws a ReferenceError.",
    ],
    {
      examples: [
        {
          id: "javascript-example-5",
          number: "Example",
          subtitle: "Temporal dead zone",
          code: `{
  // console.log(name); // ReferenceError
  let name = "Asha";
  console.log(name);
}`,
        },
      ],
    },
  ),

  createQuestion(
    6,
    "double-equal-vs-triple-equal",
    "Difference between == and ===?",
    [
      "The == operator compares values after performing type coercion when necessary.",
      "The === operator compares both value and type without performing type coercion.",
    ],
    {
      examples: [
        {
          id: "javascript-example-6",
          number: "Example",
          subtitle: "Equality comparison",
          code: `console.log(5 == "5");  // true
console.log(5 === "5"); // false`,
        },
      ],
      tip: "Prefer === in application code because it avoids unexpected type conversion.",
    },
  ),

  createQuestion(
    7,
    "truthy-and-falsy-values",
    "What are truthy and falsy values?",
    [
      "Truthy values become true when converted to Boolean. Falsy values become false.",
    ],
    {
      list: [
        "false",
        "0 and -0",
        "0n",
        '"" (empty string)',
        "null",
        "undefined",
        "NaN",
      ],
      examples: [
        {
          id: "javascript-example-7",
          number: "Example",
          subtitle: "Truthy and falsy",
          code: `console.log(Boolean(0));     // false
console.log(Boolean(""));    // false
console.log(Boolean([]));    // true
console.log(Boolean({}));    // true
console.log(Boolean("Hi"));  // true`,
        },
      ],
    },
  ),

  createQuestion(
    8,
    "null-vs-undefined",
    "Difference between null and undefined?",
    [
      "undefined usually means a variable has been declared but not assigned a value, or a property does not exist.",
      "null is an intentional representation of an empty or absent value.",
    ],
    {
      examples: [
        {
          id: "javascript-example-8",
          number: "Example",
          subtitle: "Null and undefined",
          code: `let firstName;
let lastName = null;

console.log(firstName); // undefined
console.log(lastName);  // null`,
        },
      ],
    },
  ),

  createQuestion(
    9,
    "what-is-nan",
    "What is NaN?",
    [
      "NaN stands for Not-a-Number. It is a special numeric value that represents an invalid numeric result.",
      "NaN is the only JavaScript value that is not equal to itself. Use Number.isNaN() to check it reliably.",
    ],
    {
      examples: [
        {
          id: "javascript-example-9",
          number: "Example",
          subtitle: "Checking NaN",
          code: `const result = Number("hello");

console.log(result); // NaN
console.log(Number.isNaN(result)); // true
console.log(NaN === NaN); // false`,
        },
      ],
    },
  ),

  createQuestion(
    10,
    "type-coercion",
    "What is type coercion?",
    [
      "Type coercion is the automatic or explicit conversion of a value from one data type to another.",
    ],
    {
      examples: [
        {
          id: "javascript-example-10",
          number: "Example",
          subtitle: "Type coercion",
          code: `console.log("5" + 1); // "51"
console.log("5" - 1); // 4
console.log(Boolean("hello")); // true
console.log(Number("20")); // 20`,
        },
      ],
    },
  ),

  // =====================================================
  // SECTION 2: SCOPE, FUNCTIONS AND OBJECTS (11–24)
  // =====================================================

  createQuestion(
    11,
    "javascript-scope",
    "What is scope?",
    [
      "Scope determines where variables and functions can be accessed in a program.",
    ],
    {
      list: [
        "Global scope: accessible throughout the available global environment.",
        "Function scope: accessible inside the function where declared.",
        "Block scope: accessible inside the block where declared.",
        "Lexical scope: inner functions can access variables from their outer scopes.",
      ],
    },
  ),

  createQuestion(
    12,
    "javascript-closure",
    "What is a closure?",
    [
      "A closure is created when a function retains access to variables from its lexical outer scope, even after the outer function has finished executing.",
    ],
    {
      examples: [
        {
          id: "javascript-example-12",
          number: "Example",
          subtitle: "Closure counter",
          code: `function makeCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter = makeCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3`,
        },
      ],
      tip: "Closures are commonly used for data privacy, function factories, callbacks and maintaining state.",
    },
  ),

  createQuestion(
    13,
    "lexical-scope",
    "What is lexical scope?",
    [
      "Lexical scope means that variable access is determined by where a function is written in the source code, not where it is called.",
    ],
    {
      examples: [
        {
          id: "javascript-example-13",
          number: "Example",
          subtitle: "Lexical scope",
          code: `const message = "Hello";

function outer() {
  const name = "Asha";

  function inner() {
    console.log(message);
    console.log(name);
  }

  inner();
}

outer();`,
        },
      ],
    },
  ),

  createQuestion(
    14,
    "this-keyword",
    "What is the this keyword?",
    [
      "The this keyword refers to the execution context of a function. Its value depends on how the function is called.",
      "In a regular object method call, this generally refers to the object before the dot. Arrow functions inherit this from their surrounding lexical scope.",
    ],
    {
      examples: [
        {
          id: "javascript-example-14",
          number: "Example",
          subtitle: "this in an object method",
          code: `const user = {
  name: "Rahul",
  showName() {
    console.log(this.name);
  },
};

user.showName(); // Rahul`,
        },
      ],
    },
  ),

  createQuestion(
    15,
    "arrow-vs-regular-function",
    "Arrow function vs regular function?",
    [
      "Arrow functions have lexical this, do not have their own arguments object, and cannot be used as constructors.",
      "Regular functions have this determined by invocation and can be used as constructors when appropriate.",
    ],
    {
      table: {
        headers: ["Feature", "Arrow Function", "Regular Function"],
        rows: [
          ["this", "Lexical", "Depends on invocation"],
          ["arguments", "No own arguments", "Own arguments"],
          ["Constructor", "Cannot use new", "Can use new"],
          ["Syntax", "Short syntax", "Function syntax"],
        ],
      },
    },
  ),

  createQuestion(
    16,
    "call-apply-bind",
    "What are call, apply and bind?",
    [
      "These methods allow you to control the this value when invoking or creating a function.",
    ],
    {
      table: {
        headers: ["Method", "Purpose"],
        rows: [
          ["call()", "Invokes immediately with individual arguments."],
          ["apply()", "Invokes immediately with an array-like argument list."],
          [
            "bind()",
            "Returns a new function with this and optional arguments preset.",
          ],
        ],
      },
      examples: [
        {
          id: "javascript-example-16",
          number: "Example",
          subtitle: "call, apply and bind",
          code: `const user = { name: "Asha" };

function greet(city) {
  console.log(this.name, city);
}

greet.call(user, "Delhi");
greet.apply(user, ["Mumbai"]);

const newGreet = greet.bind(user, "Pune");
newGreet();`,
        },
      ],
    },
  ),

  createQuestion(
    17,
    "callback-function",
    "What is a callback function?",
    [
      "A callback is a function passed as an argument to another function so that it can be executed later or after a particular operation.",
    ],
    {
      examples: [
        {
          id: "javascript-example-17",
          number: "Example",
          subtitle: "Callback function",
          code: `function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

function message() {
  console.log("Welcome!");
}

greet("Asha", message);`,
        },
      ],
    },
  ),

  createQuestion(
    18,
    "higher-order-function",
    "What is a higher-order function?",
    [
      "A higher-order function accepts another function as an argument, returns a function, or does both.",
      "Examples include map(), filter(), reduce() and custom function factories.",
    ],
  ),

  createQuestion(
    19,
    "map-filter-reduce",
    "What do map(), filter() and reduce() do?",
    [
      "map() transforms each array element and returns a new array.",
      "filter() returns a new array containing elements that pass a condition.",
      "reduce() combines array elements into a single accumulated result.",
    ],
    {
      examples: [
        {
          id: "javascript-example-19",
          number: "Example",
          subtitle: "Array methods",
          code: `const numbers = [1, 2, 3, 4];

const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);
const total = numbers.reduce((sum, n) => sum + n, 0);

console.log(doubled);
console.log(evens);
console.log(total);`,
        },
      ],
    },
  ),

  createQuestion(
    20,
    "foreach-vs-map",
    "Difference between forEach() and map()?",
    [
      "forEach() executes a callback for each element and returns undefined.",
      "map() creates and returns a new array containing the transformed elements.",
    ],
  ),

  createQuestion(
    21,
    "destructuring",
    "What is destructuring?",
    [
      "Destructuring is syntax that allows values from arrays or properties from objects to be unpacked into separate variables.",
    ],
    {
      examples: [
        {
          id: "javascript-example-21",
          number: "Example",
          subtitle: "Array and object destructuring",
          code: `const user = {
  name: "Rahul",
  age: 25,
};

const { name, age } = user;

const colors = ["red", "blue"];
const [first, second] = colors;

console.log(name, age);
console.log(first, second);`,
        },
      ],
    },
  ),

  createQuestion(
    22,
    "spread-vs-rest",
    "Difference between spread and rest operators?",
    [
      "Spread expands iterable or object values into individual elements or properties.",
      "Rest collects remaining values into an array or object.",
    ],
    {
      examples: [
        {
          id: "javascript-example-22",
          number: "Example",
          subtitle: "Spread and rest",
          code: `const first = [1, 2];
const second = [...first, 3, 4];

function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

console.log(second);
console.log(sum(1, 2, 3, 4));`,
        },
      ],
    },
  ),

  createQuestion(
    23,
    "optional-chaining",
    "What is optional chaining?",
    [
      "Optional chaining (?.) safely accesses a property, method or array element. It returns undefined when the value before ?. is null or undefined.",
    ],
    {
      examples: [
        {
          id: "javascript-example-23",
          number: "Example",
          subtitle: "Optional chaining",
          code: `const user = {
  profile: {
    name: "Asha",
  },
};

console.log(user.profile?.name);
console.log(user.address?.city);`,
        },
      ],
    },
  ),

  createQuestion(
    24,
    "nullish-coalescing",
    "What is nullish coalescing?",
    [
      "The nullish coalescing operator (??) returns the right-hand value only when the left-hand value is null or undefined.",
      "Unlike ||, it does not replace valid falsy values such as 0, false or an empty string.",
    ],
    {
      examples: [
        {
          id: "javascript-example-24",
          number: "Example",
          subtitle: "Nullish coalescing",
          code: `const count = 0;

console.log(count || 10); // 10
console.log(count ?? 10); // 0`,
        },
      ],
    },
  ),

  // =====================================================
  // SECTION 3: ASYNCHRONOUS JAVASCRIPT (25–32)
  // =====================================================

  createQuestion(
    25,
    "javascript-event-loop",
    "What is the event loop?",
    [
      "The event loop coordinates synchronous JavaScript execution with queued asynchronous jobs and host callbacks.",
      "It allows JavaScript to handle asynchronous operations without blocking the main execution thread while those operations are pending.",
    ],
    {
      list: [
        "Call stack executes synchronous code.",
        "Host APIs handle supported asynchronous operations.",
        "Task queues hold callbacks waiting to run.",
        "Microtasks are processed at microtask checkpoints.",
      ],
      tip: "Be prepared to explain the execution order of synchronous code, Promise callbacks and timers.",
    },
  ),

  createQuestion(
    26,
    "call-stack",
    "What is the call stack?",
    [
      "The call stack is a Last In, First Out (LIFO) structure that tracks function execution.",
      "When a function is called, a stack frame is added. When it returns, that frame is removed.",
    ],
    {
      examples: [
        {
          id: "javascript-example-26",
          number: "Example",
          subtitle: "Call stack",
          code: `function first() {
  second();
  console.log("First");
}

function second() {
  console.log("Second");
}

first();

// Second
// First`,
        },
      ],
    },
  ),

  createQuestion(
    27,
    "microtasks-vs-macrotasks",
    "Microtasks vs macrotasks?",
    [
      "Microtasks include Promise reactions and queueMicrotask callbacks. Tasks include callbacks scheduled by setTimeout and many browser events.",
      "After the current JavaScript task finishes, the microtask queue is drained before the next task is selected.",
    ],
    {
      examples: [
        {
          id: "javascript-example-27",
          number: "Example",
          subtitle: "Execution order",
          code: `console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");

// Start
// End
// Promise
// Timeout`,
        },
      ],
    },
  ),

  createQuestion(
    28,
    "javascript-promise",
    "What is a Promise?",
    [
      "A Promise is an object representing the eventual completion or failure of an asynchronous operation.",
    ],
    {
      list: [
        "Pending: initial state.",
        "Fulfilled: operation completed successfully.",
        "Rejected: operation failed.",
      ],
      examples: [
        {
          id: "javascript-example-28",
          number: "Example",
          subtitle: "Promise",
          code: `const myPromise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("Operation successful");
  } else {
    reject(new Error("Operation failed"));
  }
});

myPromise
  .then(result => console.log(result))
  .catch(error => console.error(error));`,
        },
      ],
    },
  ),

  createQuestion(
    29,
    "async-await",
    "What is async/await?",
    [
      "async/await is syntax built on Promises that makes asynchronous code easier to read.",
      "An async function always returns a Promise. await pauses that async function until the awaited Promise settles.",
    ],
    {
      examples: [
        {
          id: "javascript-example-29",
          number: "Example",
          subtitle: "Async and await",
          code: `async function getUsers() {
  try {
    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const users = await response.json();
    return users;
  } catch (error) {
    console.error(error);
  }
}

getUsers();`,
        },
      ],
    },
  ),

  createQuestion(
    30,
    "promise-all-vs-allsettled",
    "Promise.all() vs Promise.allSettled()?",
    [
      "Promise.all() fulfills when every input fulfills and rejects as soon as one input rejects.",
      "Promise.allSettled() waits for every input to settle and returns the status and result or reason for each one.",
    ],
    {
      table: {
        headers: ["Method", "Behavior"],
        rows: [
          ["Promise.all()", "Rejects if any input rejects."],
          ["Promise.allSettled()", "Waits for all inputs to settle."],
          ["Promise.race()", "Settles with the first settled input."],
          ["Promise.any()", "Fulfills with the first fulfilled input."],
        ],
      },
    },
  ),

  createQuestion(
    31,
    "promise-chaining",
    "What is Promise chaining?",
    [
      "Promise chaining connects multiple asynchronous operations using then(). Each then() returns a Promise, allowing the next operation to receive the previous result.",
    ],
    {
      examples: [
        {
          id: "javascript-example-31",
          number: "Example",
          subtitle: "Promise chaining",
          code: `Promise.resolve(5)
  .then(number => number * 2)
  .then(number => number + 10)
  .then(result => {
    console.log(result); // 20
  })
  .catch(error => console.error(error));`,
        },
      ],
    },
  ),

  createQuestion(
    32,
    "javascript-error-handling",
    "What is error handling in JavaScript?",
    [
      "Error handling allows an application to respond safely to unexpected situations.",
    ],
    {
      list: [
        "try/catch: handle synchronous exceptions and errors thrown while awaiting.",
        "finally: execute cleanup logic regardless of success or failure.",
        ".catch(): handle rejected Promises.",
        "throw: create and throw an error.",
      ],
      examples: [
        {
          id: "javascript-example-32",
          number: "Example",
          subtitle: "Error handling",
          code: `async function getData() {
  try {
    const response = await fetch("/api/data");

    if (!response.ok) {
      throw new Error("Unable to fetch data");
    }

    return await response.json();
  } catch (error) {
    console.error(error.message);
  } finally {
    console.log("Request completed");
  }
}`,
        },
      ],
    },
  ),

  // =====================================================
  // SECTION 4: DOM AND BROWSER CONCEPTS (33–37)
  // =====================================================

  createQuestion(
    33,
    "javascript-dom",
    "What is the DOM?",
    [
      "The Document Object Model is a programming interface that represents an HTML document as a tree of objects.",
      "JavaScript can use the DOM to read, modify, create and remove HTML elements.",
    ],
    {
      examples: [
        {
          id: "javascript-example-33",
          number: "Example",
          subtitle: "DOM manipulation",
          code: `const heading = document.querySelector("h1");

heading.textContent = "Welcome to JavaScript";
heading.style.color = "blue";`,
        },
      ],
    },
  ),

  createQuestion(
    34,
    "event-bubbling",
    "What is event bubbling?",
    [
      "Event bubbling is the process in which an event starts at the target element and propagates upward through its ancestors.",
    ],
    {
      examples: [
        {
          id: "javascript-example-34",
          number: "Example",
          subtitle: "Event bubbling",
          code: `document.querySelector(".parent")
  .addEventListener("click", () => {
    console.log("Parent clicked");
  });

document.querySelector(".child")
  .addEventListener("click", () => {
    console.log("Child clicked");
  });`,
        },
      ],
    },
  ),

  createQuestion(
    35,
    "event-delegation",
    "What is event delegation?",
    [
      "Event delegation attaches one event listener to a common parent instead of adding separate listeners to every child element.",
      "It uses event bubbling and is useful for dynamically created elements.",
    ],
    {
      examples: [
        {
          id: "javascript-example-35",
          number: "Example",
          subtitle: "Event delegation",
          code: `document.querySelector("#list").addEventListener("click", event => {
  const button = event.target.closest("button[data-id]");

  if (!button) return;

  console.log("Clicked ID:", button.dataset.id);
});`,
        },
      ],
    },
  ),

  createQuestion(
    36,
    "storage-comparison",
    "localStorage vs sessionStorage vs cookies?",
    [
      "These are browser storage mechanisms with different lifetimes, access patterns and security characteristics.",
    ],
    {
      table: {
        headers: ["Feature", "localStorage", "sessionStorage", "Cookies"],
        rows: [
          ["Lifetime", "Until cleared", "Tab session", "Configurable expiry"],
          ["Typical capacity", "Larger", "Larger", "Small"],
          ["Sent with HTTP requests", "No", "No", "When applicable"],
          ["JavaScript access", "Yes", "Yes", "Depends on HttpOnly"],
        ],
      },
      tip: "For authentication cookies, consider Secure, HttpOnly and SameSite settings. Avoid storing sensitive tokens in JavaScript-accessible storage when a safer architecture is available.",
    },
  ),

  createQuestion(
    37,
    "javascript-json",
    "What is JSON?",
    [
      "JSON stands for JavaScript Object Notation. It is a text format commonly used for exchanging data between clients and servers.",
    ],
    {
      examples: [
        {
          id: "javascript-example-37",
          number: "Example",
          subtitle: "JSON conversion",
          code: `const user = {
  name: "Asha",
  age: 24,
};

const jsonData = JSON.stringify(user);
const parsedData = JSON.parse(jsonData);

console.log(jsonData);
console.log(parsedData.name);`,
        },
      ],
    },
  ),

  // =====================================================
  // SECTION 5: OBJECTS AND ADVANCED JAVASCRIPT (38–55)
  // =====================================================

  createQuestion(38, "javascript-prototypes", "What are prototypes?", [
    "A prototype is an object from which another object can inherit properties and methods.",
    "JavaScript uses the prototype chain to look up properties that are not found directly on an object.",
  ]),

  createQuestion(
    39,
    "prototypal-inheritance",
    "What is prototypal inheritance?",
    [
      "Prototypal inheritance allows an object to access properties and methods from another object through its prototype chain.",
    ],
    {
      examples: [
        {
          id: "javascript-example-39",
          number: "Example",
          subtitle: "Prototypal inheritance",
          code: `const person = {
  greet() {
    console.log("Hello!");
  },
};

const user = Object.create(person);

user.name = "Rahul";
user.greet();`,
        },
      ],
    },
  ),

  createQuestion(
    40,
    "javascript-classes",
    "What are classes in JavaScript?",
    [
      "Classes provide syntax for creating objects and defining constructors and methods.",
      "JavaScript classes use prototype-based inheritance underneath.",
    ],
    {
      examples: [
        {
          id: "javascript-example-40",
          number: "Example",
          subtitle: "JavaScript class",
          code: `class Person {
  constructor(name) {
    this.name = name;
  }

  greet() {
    return "Hello " + this.name;
  }
}

const person = new Person("Asha");
console.log(person.greet());`,
        },
      ],
    },
  ),

  createQuestion(
    41,
    "shallow-vs-deep-copy",
    "Difference between shallow copy and deep copy?",
    [
      "A shallow copy creates a new outer object but keeps references to nested objects.",
      "A deep copy duplicates nested data as well, subject to the values supported by the chosen cloning method.",
    ],
    {
      examples: [
        {
          id: "javascript-example-41",
          number: "Example",
          subtitle: "Shallow and deep copy",
          code: `const original = {
  name: "Asha",
  address: {
    city: "Delhi",
  },
};

const shallow = { ...original };
const deep = structuredClone(original);

shallow.address.city = "Mumbai";

console.log(original.address.city); // Mumbai
console.log(deep.address.city); // Delhi`,
        },
      ],
      tip: "structuredClone() supports many built-in data types but not every JavaScript value, such as functions.",
    },
  ),

  createQuestion(
    42,
    "javascript-immutability",
    "What is immutability?",
    [
      "Immutability means treating existing data as unchanged and creating new values when updates are required.",
      "It helps make state updates predictable and is especially useful in React applications.",
    ],
    {
      examples: [
        {
          id: "javascript-example-42",
          number: "Example",
          subtitle: "Immutable update",
          code: `const user = {
  name: "Asha",
  age: 22,
};

const updatedUser = {
  ...user,
  age: 23,
};`,
        },
      ],
    },
  ),

  createQuestion(
    43,
    "javascript-modules",
    "What are JavaScript modules?",
    [
      "Modules divide an application into reusable files with explicit imports and exports.",
      "ES Modules use import and export. CommonJS uses require() and module.exports.",
    ],
    {
      examples: [
        {
          id: "javascript-example-43",
          number: "Example",
          subtitle: "ES Module",
          code: `// math.js
export function add(a, b) {
  return a + b;
}

// app.js
import { add } from "./math.js";

console.log(add(10, 20));`,
        },
      ],
    },
  ),

  createQuestion(
    44,
    "javascript-debouncing",
    "What is debouncing?",
    [
      "Debouncing delays function execution until a specified period has passed without another call.",
      "It is useful for search inputs, autocomplete and form validation.",
    ],
    {
      examples: [
        {
          id: "javascript-example-44",
          number: "Example",
          subtitle: "Debounce implementation",
          code: `function debounce(callback, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback.apply(this, args);
    }, delay);
  };
}

const search = debounce((value) => {
  console.log("Searching:", value);
}, 500);`,
        },
      ],
    },
  ),

  createQuestion(
    45,
    "javascript-throttling",
    "What is throttling?",
    [
      "Throttling limits how frequently a function can execute within a specified time interval.",
      "It is useful for scroll, resize and mouse-move handlers.",
    ],
    {
      examples: [
        {
          id: "javascript-example-45",
          number: "Example",
          subtitle: "Throttle implementation",
          code: `function throttle(callback, delay) {
  let lastCall = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastCall >= delay) {
      lastCall = now;
      callback.apply(this, args);
    }
  };
}`,
        },
      ],
    },
  ),

  createQuestion(
    46,
    "sync-vs-async",
    "Synchronous vs asynchronous JavaScript?",
    [
      "Synchronous code executes in sequence and the current operation must finish before the next statement proceeds.",
      "Asynchronous operations allow other work to continue while an operation is pending, with results handled later.",
    ],
  ),

  createQuestion(
    47,
    "settimeout-vs-setinterval",
    "setTimeout() vs setInterval()?",
    [
      "setTimeout() schedules a callback to run once after a delay.",
      "setInterval() schedules repeated callbacks until the interval is cleared.",
    ],
    {
      examples: [
        {
          id: "javascript-example-47",
          number: "Example",
          subtitle: "Timer methods",
          code: `const timeoutId = setTimeout(() => {
  console.log("Runs once");
}, 1000);

const intervalId = setInterval(() => {
  console.log("Runs repeatedly");
}, 1000);

// clearTimeout(timeoutId);
// clearInterval(intervalId);`,
        },
      ],
    },
  ),

  createQuestion(
    48,
    "javascript-memory-leak",
    "What is a memory leak?",
    [
      "A memory leak occurs when memory that is no longer needed remains reachable and therefore cannot be reclaimed.",
    ],
    {
      list: [
        "Forgotten event listeners",
        "Uncleared timers and intervals",
        "Unintentionally retained references",
        "Large caches without eviction",
        "Closures retaining unnecessary data",
      ],
    },
  ),

  createQuestion(
    49,
    "javascript-strict-mode",
    "What is strict mode?",
    [
      "Strict mode enables stricter JavaScript parsing and runtime behavior. It catches certain common mistakes and prevents some unsafe actions.",
    ],
    {
      examples: [
        {
          id: "javascript-example-49",
          number: "Example",
          subtitle: "Strict mode",
          code: `"use strict";

const name = "Asha";

// accidentalGlobal = 10;
// ReferenceError`,
        },
      ],
    },
  ),

  createQuestion(
    50,
    "double-equal-null",
    "Difference between == null and === null?",
    [
      "The expression value == null matches both null and undefined.",
      "The expression value === null matches only null.",
    ],
    {
      examples: [
        {
          id: "javascript-example-50",
          number: "Example",
          subtitle: "Null comparison",
          code: `console.log(null == undefined);  // true
console.log(null === undefined); // false

console.log(null == null);  // true
console.log(undefined == null); // true`,
        },
      ],
    },
  ),

  createQuestion(
    51,
    "generator-function",
    "What is a generator function?",
    [
      "A generator is declared using function*. It can pause execution with yield and resume later using its iterator.",
    ],
    {
      examples: [
        {
          id: "javascript-example-51",
          number: "Example",
          subtitle: "Generator",
          code: `function* numbers() {
  yield 1;
  yield 2;
  yield 3;
}

const iterator = numbers();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());`,
        },
      ],
    },
  ),

  createQuestion(52, "javascript-iterator", "What is an iterator?", [
    "An iterator is an object that follows the iterator protocol by providing a next() method.",
    "next() returns an object containing value and done properties.",
  ]),

  createQuestion(
    53,
    "javascript-bigint",
    "What is BigInt?",
    [
      "BigInt is a primitive type used to represent integers larger than Number.MAX_SAFE_INTEGER.",
      "BigInt literals use the n suffix.",
    ],
    {
      examples: [
        {
          id: "javascript-example-53",
          number: "Example",
          subtitle: "BigInt",
          code: `const bigNumber = 12345678901234567890n;

console.log(bigNumber);
console.log(bigNumber + 10n);`,
        },
      ],
    },
  ),

  createQuestion(
    54,
    "javascript-symbol",
    "What is Symbol?",
    [
      "Symbol is a primitive data type used to create unique values, commonly used as object property keys.",
    ],
    {
      examples: [
        {
          id: "javascript-example-54",
          number: "Example",
          subtitle: "Symbol",
          code: `const id1 = Symbol("id");
const id2 = Symbol("id");

console.log(id1 === id2); // false`,
        },
      ],
    },
  ),

  createQuestion(
    55,
    "object-freeze-vs-const",
    "Object.freeze() vs const?",
    [
      "const prevents reassignment of a variable binding. It does not make an object immutable.",
      "Object.freeze() prevents changes to an object's own properties at the top level. It is shallow, not a deep freeze.",
    ],
    {
      examples: [
        {
          id: "javascript-example-55",
          number: "Example",
          subtitle: "const and Object.freeze",
          code: `const user = {
  name: "Asha",
};

user.name = "Rahul"; // Allowed

Object.freeze(user);

// user.name = "John"; // Fails or is ignored`,
        },
      ],
    },
  ),

  // =====================================================
  // SECTION 6: COMMON JAVASCRIPT QUESTIONS (56–65)
  // =====================================================

  createQuestion(
    56,
    "remove-duplicates-array",
    "How do you remove duplicates from an array?",
    [
      "For primitive values, Set provides a simple way to remove duplicates while preserving insertion order.",
    ],
    {
      examples: [
        {
          id: "javascript-example-56",
          number: "Example",
          subtitle: "Remove duplicates",
          code: `const numbers = [1, 2, 2, 3, 3, 4];

const uniqueNumbers = [...new Set(numbers)];

console.log(uniqueNumbers); // [1, 2, 3, 4]`,
        },
      ],
    },
  ),

  createQuestion(
    57,
    "reverse-string",
    "How do you reverse a string?",
    [
      "For many basic string problems, spread syntax, reverse() and join() provide a concise solution.",
      "For full Unicode grapheme support, consider Intl.Segmenter because some visible characters contain multiple code points.",
    ],
    {
      examples: [
        {
          id: "javascript-example-57",
          number: "Example",
          subtitle: "Reverse a string",
          code: `const text = "JavaScript";

const reversed = [...text].reverse().join("");

console.log(reversed);`,
        },
      ],
    },
  ),

  createQuestion(
    58,
    "check-array-javascript",
    "How do you check if a value is an array?",
    [
      "Use Array.isArray(value). The typeof operator returns object for arrays, so it is not a reliable array check.",
    ],
    {
      examples: [
        {
          id: "javascript-example-58",
          number: "Example",
          subtitle: "Array check",
          code: `console.log(Array.isArray([1, 2])); // true
console.log(Array.isArray({})); // false
console.log(typeof []); // object`,
        },
      ],
    },
  ),

  createQuestion(
    59,
    "slice-vs-splice",
    "Difference between slice() and splice()?",
    [
      "slice() returns a shallow copy of a portion of an array without changing the original.",
      "splice() changes the original array by removing, replacing or inserting elements.",
    ],
    {
      examples: [
        {
          id: "javascript-example-59",
          number: "Example",
          subtitle: "slice and splice",
          code: `const numbers = [10, 20, 30, 40];

const selected = numbers.slice(1, 3);
console.log(selected); // [20, 30]

numbers.splice(1, 1);
console.log(numbers); // [10, 30, 40]`,
        },
      ],
    },
  ),

  createQuestion(
    60,
    "find-vs-filter",
    "Difference between find() and filter()?",
    [
      "find() returns the first matching element or undefined.",
      "filter() returns a new array containing all matching elements.",
    ],
  ),

  createQuestion(
    61,
    "some-vs-every",
    "Difference between some() and every()?",
    [
      "some() checks whether at least one element passes a condition.",
      "every() checks whether all elements pass a condition.",
    ],
  ),

  createQuestion(
    62,
    "fetch-error-handling",
    "How do you handle fetch() errors?",
    [
      "fetch() rejects for network-level failures, but an HTTP error status such as 404 or 500 does not automatically reject the Promise.",
      "Check response.ok and throw an error when the HTTP response is unsuccessful.",
    ],
    {
      examples: [
        {
          id: "javascript-example-62",
          number: "Example",
          subtitle: "Fetch error handling",
          code: `async function getData() {
  try {
    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error("HTTP error: " + response.status);
    }

    return await response.json();
  } catch (error) {
    console.error(error.message);
  }
}`,
        },
      ],
    },
  ),

  createQuestion(
    63,
    "cors-browser-javascript",
    "What is CORS in browser JavaScript?",
    [
      "Cross-Origin Resource Sharing is a browser-enforced mechanism that uses HTTP headers to determine whether a web page can read a response from another origin.",
      "The server must provide the appropriate CORS headers. It is not a security mechanism that authenticates the user.",
    ],
  ),

  createQuestion(
    64,
    "cross-site-scripting",
    "What is XSS?",
    [
      "Cross-Site Scripting is a security vulnerability where an attacker causes malicious scripts to execute in another user's browser.",
    ],
    {
      list: [
        "Stored XSS: malicious content is saved and later served to users.",
        "Reflected XSS: malicious input is reflected in a response.",
        "DOM-based XSS: unsafe client-side code creates the vulnerability.",
      ],
      tip: "Use safe DOM APIs, context-aware output encoding, careful sanitization of HTML and Content Security Policy where appropriate.",
    },
  ),

  createQuestion(
    65,
    "json-parse-vs-eval",
    "Difference between JSON.parse() and eval()?",
    [
      "JSON.parse() parses valid JSON text into JavaScript values.",
      "eval() executes JavaScript code and can execute malicious input. Never use eval() to parse untrusted JSON.",
    ],
    {
      examples: [
        {
          id: "javascript-example-65",
          number: "Example",
          subtitle: "Safe JSON parsing",
          code: `const json = '{"name":"Asha","age":25}';

const user = JSON.parse(json);

console.log(user.name);`,
        },
      ],
    },
  ),

  // =====================================================
  // SECTION 7: MOST ASKED JAVASCRIPT CODING PROBLEMS (66–90)
  // =====================================================

  createQuestion(
    66,
    "reverse-string-coding",
    "Coding Problem: Reverse a String",
    [
      "Write a function that reverses a given string without using a built-in reverse helper.",
      "Interviewers use this problem to test loops, string handling and basic problem-solving.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-66",
          number: "Solution",
          subtitle: "Reverse string using a loop",
          code: `function reverseString(str) {
  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }

  return reversed;
}

console.log(reverseString("hello"));
// "olleh"`,
          description:
            "Time complexity: O(n). Space complexity: O(n) for the returned string.",
        },
      ],
      tip: "Try solving this first with a for loop, then compare it with [...str].reverse().join('').",
    },
  ),

  createQuestion(
    67,
    "palindrome-string-coding",
    "Coding Problem: Check Whether a String Is a Palindrome",
    [
      "A palindrome reads the same forward and backward. Write a function to check whether a given string is a palindrome.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-67",
          number: "Solution",
          subtitle: "Palindrome check",
          code: `function isPalindrome(str) {
  const cleaned = str
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  let left = 0;
  let right = cleaned.length - 1;

  while (left < right) {
    if (cleaned[left] !== cleaned[right]) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

console.log(isPalindrome("Madam")); // true
console.log(isPalindrome("Hello")); // false`,
          description:
            "Time complexity: O(n). The two-pointer approach avoids creating a second reversed string.",
        },
      ],
    },
  ),

  createQuestion(
    68,
    "factorial-coding",
    "Coding Problem: Find the Factorial of a Number",
    [
      "The factorial of n is the product of all positive integers from 1 to n. By definition, 0! is 1.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-68",
          number: "Solution",
          subtitle: "Factorial using a loop",
          code: `function factorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("Enter a non-negative integer");
  }

  let result = 1;

  for (let i = 2; i <= n; i++) {
    result *= i;
  }

  return result;
}

console.log(factorial(5)); // 120`,
          description:
            "Time complexity: O(n). For very large values, consider BigInt to avoid Number precision and range limitations.",
        },
      ],
    },
  ),

  createQuestion(
    69,
    "fibonacci-series-coding",
    "Coding Problem: Print the Fibonacci Series",
    [
      "The Fibonacci sequence starts with 0 and 1. Every next number is the sum of the previous two numbers.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-69",
          number: "Solution",
          subtitle: "Fibonacci series",
          code: `function fibonacci(n) {
  const result = [];
  let a = 0;
  let b = 1;

  for (let i = 0; i < n; i++) {
    result.push(a);

    const next = a + b;
    a = b;
    b = next;
  }

  return result;
}

console.log(fibonacci(7));
// [0, 1, 1, 2, 3, 5, 8]`,
          description:
            "Time complexity: O(n). Space complexity: O(n) for storing the result.",
        },
      ],
    },
  ),

  createQuestion(
    70,
    "find-largest-number-array",
    "Coding Problem: Find the Largest Number in an Array",
    ["Find the maximum value in an array without using Math.max()."],
    {
      examples: [
        {
          id: "javascript-coding-70",
          number: "Solution",
          subtitle: "Find maximum using a loop",
          code: `function findLargest(arr) {
  if (arr.length === 0) return undefined;

  let largest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }

  return largest;
}

console.log(findLargest([10, 50, 20, 90, 30]));
// 90`,
          description: "Time complexity: O(n).",
        },
      ],
    },
  ),

  createQuestion(
    71,
    "find-smallest-number-array",
    "Coding Problem: Find the Smallest Number in an Array",
    ["Find the minimum value in an array using iteration."],
    {
      examples: [
        {
          id: "javascript-coding-71",
          number: "Solution",
          subtitle: "Find minimum",
          code: `function findSmallest(arr) {
  if (arr.length === 0) return undefined;

  let smallest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < smallest) {
      smallest = arr[i];
    }
  }

  return smallest;
}

console.log(findSmallest([10, 5, 20, 2, 30]));
// 2`,
          description: "Time complexity: O(n).",
        },
      ],
    },
  ),

  createQuestion(
    72,
    "second-largest-number",
    "Coding Problem: Find the Second Largest Number",
    [
      "Find the second distinct largest number in an array. Handle arrays with duplicate values and arrays that do not contain two distinct values.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-72",
          number: "Solution",
          subtitle: "Second largest distinct number",
          code: `function secondLargest(arr) {
  let largest = -Infinity;
  let second = -Infinity;

  for (const num of arr) {
    if (num > largest) {
      second = largest;
      largest = num;
    } else if (num < largest && num > second) {
      second = num;
    }
  }

  return second === -Infinity ? undefined : second;
}

console.log(secondLargest([10, 20, 20, 5, 15]));
// 15`,
          description: "Time complexity: O(n). Space complexity: O(1).",
        },
      ],
    },
  ),

  createQuestion(
    73,
    "remove-duplicates-without-set",
    "Coding Problem: Remove Duplicates Without Using Set",
    ["Create a new array containing only unique values without using Set."],
    {
      examples: [
        {
          id: "javascript-coding-73",
          number: "Solution",
          subtitle: "Remove duplicates using includes",
          code: `function removeDuplicates(arr) {
  const result = [];

  for (const item of arr) {
    if (!result.includes(item)) {
      result.push(item);
    }
  }

  return result;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));
// [1, 2, 3, 4]`,
          description:
            "This straightforward solution can take O(n²) time because includes() scans the result array.",
        },
      ],
    },
  ),

  createQuestion(
    74,
    "count-character-occurrences",
    "Coding Problem: Count Character Occurrences in a String",
    ["Count how many times each character appears in a string."],
    {
      examples: [
        {
          id: "javascript-coding-74",
          number: "Solution",
          subtitle: "Character frequency",
          code: `function countCharacters(str) {
  const frequency = {};

  for (const char of str) {
    frequency[char] = (frequency[char] || 0) + 1;
  }

  return frequency;
}

console.log(countCharacters("hello"));
// { h: 1, e: 1, l: 2, o: 1 }`,
          description: "Time complexity: O(n) on average.",
        },
      ],
    },
  ),

  createQuestion(
    75,
    "count-vowels-string",
    "Coding Problem: Count Vowels in a String",
    ["Write a function that counts the vowels a, e, i, o and u in a string."],
    {
      examples: [
        {
          id: "javascript-coding-75",
          number: "Solution",
          subtitle: "Count vowels",
          code: `function countVowels(str) {
  const vowels = "aeiou";
  let count = 0;

  for (const char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("JavaScript"));
// 3`,
          description:
            "Time complexity: O(n) because the vowel lookup set is constant-sized.",
        },
      ],
    },
  ),

  createQuestion(
    76,
    "anagram-check-coding",
    "Coding Problem: Check Whether Two Strings Are Anagrams",
    [
      "Two strings are anagrams when they contain the same characters with the same frequencies, regardless of order.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-76",
          number: "Solution",
          subtitle: "Anagram check using sorting",
          code: `function isAnagram(first, second) {
  const normalize = (str) =>
    str.toLowerCase().replace(/\\s/g, "").split("").sort().join("");

  return normalize(first) === normalize(second);
}

console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("hello", "world")); // false`,
          description: "Time complexity: O(n log n) because of sorting.",
        },
      ],
    },
  ),

  createQuestion(
    77,
    "two-sum-problem",
    "Coding Problem: Two Sum",
    [
      "Given an array of numbers and a target, return the indices of two numbers whose sum equals the target.",
      "This is one of the most common array and HashMap interview problems.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-77",
          number: "Solution",
          subtitle: "Two Sum using Map",
          code: `function twoSum(nums, target) {
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    const needed = target - nums[i];

    if (seen.has(needed)) {
      return [seen.get(needed), i];
    }

    seen.set(nums[i], i);
  }

  return [];
}

console.log(twoSum([2, 7, 11, 15], 9));
// [0, 1]`,
          description: "Time complexity: O(n) average. Space complexity: O(n).",
        },
      ],
      tip: "Explain why the Map approach is faster than checking every pair with nested loops.",
    },
  ),

  createQuestion(
    78,
    "missing-number-array",
    "Coding Problem: Find the Missing Number",
    [
      "An array contains distinct numbers from 0 to n, with one number missing. Find the missing number.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-78",
          number: "Solution",
          subtitle: "Missing number using sum",
          code: `function missingNumber(nums) {
  const n = nums.length;
  const expected = (n * (n + 1)) / 2;

  const actual = nums.reduce((sum, num) => sum + num, 0);

  return expected - actual;
}

console.log(missingNumber([3, 0, 1]));
// 2`,
          description:
            "Time complexity: O(n). Space complexity: O(1), excluding the input.",
        },
      ],
    },
  ),

  createQuestion(
    79,
    "move-zeros-array",
    "Coding Problem: Move All Zeros to the End",
    [
      "Move all zero values to the end of an array while maintaining the relative order of non-zero elements.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-79",
          number: "Solution",
          subtitle: "Move zeros in place",
          code: `function moveZeros(nums) {
  let position = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      nums[position] = nums[i];
      position++;
    }
  }

  while (position < nums.length) {
    nums[position] = 0;
    position++;
  }

  return nums;
}

console.log(moveZeros([0, 1, 0, 3, 12]));
// [1, 3, 12, 0, 0]`,
          description: "Time complexity: O(n). Space complexity: O(1).",
        },
      ],
    },
  ),

  createQuestion(
    80,
    "flatten-nested-array",
    "Coding Problem: Flatten a Nested Array",
    [
      "Convert a nested array into a single-level array. This tests recursion and array handling.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-80",
          number: "Solution",
          subtitle: "Flatten using recursion",
          code: `function flattenArray(arr) {
  const result = [];

  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flattenArray(item));
    } else {
      result.push(item);
    }
  }

  return result;
}

console.log(flattenArray([1, [2, [3, 4]], 5]));
// [1, 2, 3, 4, 5]`,
          description:
            "Time complexity: O(n), where n is the total number of values across all nested arrays.",
        },
      ],
    },
  ),

  createQuestion(
    81,
    "array-chunking-problem",
    "Coding Problem: Split an Array Into Chunks",
    [
      "Write a function that splits an array into smaller arrays of a specified size.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-81",
          number: "Solution",
          subtitle: "Chunk array",
          code: `function chunkArray(arr, size) {
  if (size <= 0) {
    throw new Error("Size must be greater than zero");
  }

  const result = [];

  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }

  return result;
}

console.log(chunkArray([1, 2, 3, 4, 5], 2));
// [[1, 2], [3, 4], [5]]`,
          description: "Time complexity: O(n) for copying all array elements.",
        },
      ],
    },
  ),

  createQuestion(
    82,
    "merge-two-sorted-arrays",
    "Coding Problem: Merge Two Sorted Arrays",
    ["Given two sorted arrays, merge them into a single sorted array."],
    {
      examples: [
        {
          id: "javascript-coding-82",
          number: "Solution",
          subtitle: "Two-pointer merge",
          code: `function mergeSortedArrays(a, b) {
  const result = [];
  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i++]);
    } else {
      result.push(b[j++]);
    }
  }

  while (i < a.length) result.push(a[i++]);
  while (j < b.length) result.push(b[j++]);

  return result;
}

console.log(mergeSortedArrays([1, 3, 5], [2, 4, 6]));
// [1, 2, 3, 4, 5, 6]`,
          description: "Time complexity: O(n + m).",
        },
      ],
    },
  ),

  createQuestion(
    83,
    "find-common-array-elements",
    "Coding Problem: Find Common Elements Between Two Arrays",
    [
      "Find the values that appear in both arrays. This problem tests Set operations and lookup efficiency.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-83",
          number: "Solution",
          subtitle: "Common elements using Set",
          code: `function findCommon(a, b) {
  const values = new Set(a);

  return [...new Set(b.filter(item => values.has(item)))];
}

console.log(findCommon([1, 2, 3, 4], [3, 4, 5, 6]));
// [3, 4]`,
          description: "Time complexity: O(n + m) average.",
        },
      ],
    },
  ),

  createQuestion(
    84,
    "group-array-of-objects",
    "Coding Problem: Group Array of Objects by Property",
    [
      "Given an array of objects, group them based on a common property such as department or category.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-84",
          number: "Solution",
          subtitle: "Group objects by department",
          code: `const employees = [
  { name: "Asha", department: "IT" },
  { name: "Rahul", department: "HR" },
  { name: "John", department: "IT" },
];

function groupBy(arr, key) {
  return arr.reduce((result, item) => {
    const group = item[key];

    if (!result[group]) {
      result[group] = [];
    }

    result[group].push(item);
    return result;
  }, {});
}

console.log(groupBy(employees, "department"));`,
          description: "Time complexity: O(n) average.",
        },
      ],
    },
  ),

  createQuestion(
    85,
    "sort-array-without-sort",
    "Coding Problem: Sort an Array Without Using sort()",
    [
      "Implement Bubble Sort to arrange numbers in ascending order. This tests nested loops and sorting fundamentals.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-85",
          number: "Solution",
          subtitle: "Bubble sort",
          code: `function bubbleSort(arr) {
  const result = [...arr];

  for (let i = 0; i < result.length; i++) {
    for (let j = 0; j < result.length - i - 1; j++) {
      if (result[j] > result[j + 1]) {
        [result[j], result[j + 1]] =
          [result[j + 1], result[j]];
      }
    }
  }

  return result;
}

console.log(bubbleSort([5, 2, 8, 1, 3]));
// [1, 2, 3, 5, 8]`,
          description:
            "Time complexity: O(n²) average and worst case. This is useful for learning, but built-in sorting or more efficient algorithms are preferable for production.",
        },
      ],
    },
  ),

  createQuestion(
    86,
    "binary-search-coding",
    "Coding Problem: Implement Binary Search",
    [
      "Search for a target value in a sorted array using binary search.",
      "Binary search repeatedly divides the search range into halves.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-86",
          number: "Solution",
          subtitle: "Binary search",
          code: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    }

    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}

console.log(binarySearch([1, 3, 5, 7, 9], 7));
// 3`,
          description: "Time complexity: O(log n). The array must be sorted.",
        },
      ],
    },
  ),

  createQuestion(
    87,
    "valid-parentheses-coding",
    "Coding Problem: Check Valid Parentheses",
    [
      "Given a string containing brackets, determine whether the opening and closing brackets are correctly matched and nested.",
      "This is a common stack-based interview problem.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-87",
          number: "Solution",
          subtitle: "Valid parentheses using stack",
          code: `function isValid(str) {
  const stack = [];
  const pairs = {
    ")": "(",
    "]": "[",
    "}": "{",
  };

  for (const char of str) {
    if (char === "(" || char === "[" || char === "{") {
      stack.push(char);
    } else {
      if (stack.pop() !== pairs[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

console.log(isValid("({[]})")); // true
console.log(isValid("([)]")); // false`,
          description: "Time complexity: O(n). Space complexity: O(n).",
        },
      ],
    },
  ),

  createQuestion(
    88,
    "implement-custom-map",
    "Coding Problem: Implement Your Own map() Function",
    [
      "Create a custom array method that behaves like map() without using the built-in map().",
    ],
    {
      examples: [
        {
          id: "javascript-coding-88",
          number: "Solution",
          subtitle: "Custom map implementation",
          code: `function customMap(arr, callback) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (i in arr) {
      result.push(callback(arr[i], i, arr));
    }
  }

  return result;
}

const numbers = [1, 2, 3];

const doubled = customMap(numbers, num => num * 2);

console.log(doubled); // [2, 4, 6]`,
          description:
            "Time complexity: O(n). A complete polyfill would also need to reproduce native method behavior for sparse arrays and callback validation.",
        },
      ],
    },
  ),

  createQuestion(
    89,
    "implement-custom-filter",
    "Coding Problem: Implement Your Own filter() Function",
    [
      "Create a custom filter function that returns a new array containing only elements that satisfy a condition.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-89",
          number: "Solution",
          subtitle: "Custom filter implementation",
          code: `function customFilter(arr, callback) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (i in arr && callback(arr[i], i, arr)) {
      result.push(arr[i]);
    }
  }

  return result;
}

const numbers = [1, 2, 3, 4, 5];

const evenNumbers = customFilter(
  numbers,
  num => num % 2 === 0
);

console.log(evenNumbers); // [2, 4]`,
          description: "Time complexity: O(n).",
        },
      ],
    },
  ),

  createQuestion(
    90,
    "implement-custom-promise",
    "Coding Problem: Implement a Basic Promise",
    [
      "Interviewers sometimes ask how Promises work internally. A complete Promise/A+ implementation is complex, but you should understand the basic states and executor behavior.",
      "The following simplified example demonstrates a basic Promise-like implementation. It is for learning and is not a replacement for the native Promise API.",
    ],
    {
      examples: [
        {
          id: "javascript-coding-90",
          number: "Solution",
          subtitle: "Simplified Promise-like class",
          code: `class SimplePromise {
  constructor(executor) {
    this.state = "pending";
    this.value = undefined;
    this.handlers = [];

    const resolve = (value) => {
      if (this.state !== "pending") return;

      this.state = "fulfilled";
      this.value = value;

      this.handlers.forEach(handler => handler(value));
    };

    try {
      executor(resolve);
    } catch (error) {
      this.state = "rejected";
      this.value = error;
    }
  }

  then(callback) {
    if (this.state === "fulfilled") {
      callback(this.value);
    } else if (this.state === "pending") {
      this.handlers.push(callback);
    }

    return this;
  }
}

const promise = new SimplePromise(resolve => {
  resolve("Success");
});

promise.then(value => console.log(value));`,
          description:
            "This intentionally simplified example does not implement rejection handlers, chaining semantics, thenable assimilation, or asynchronous scheduling. Explain those limitations in an interview.",
        },
      ],
      warning:
        "Do not claim this is a full Promise implementation. A production-quality Promise must follow the Promise/A+ behavior and handle many additional cases.",
    },
  ),
];

export default jsArrQuestions;
