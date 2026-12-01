const nodeArrQuestions = [
  // 01. Node.js Overview
  {
    number: 1,
    id: "node-overview",
    title: "What is Node.js?",
    description: [
      "Node.js is an open-source, cross-platform JavaScript runtime environment that runs JavaScript outside a web browser. It uses the V8 JavaScript engine and provides APIs for server-side and general-purpose development.",
      "Node.js is not a programming language and it is not a JavaScript framework.",
    ],
    tip: "Interview answer: Node.js allows us to use JavaScript on the server and build network applications, APIs, command-line tools and other applications.",
  },

  // 02. Main Features
  {
    number: 2,
    id: "node-features",
    title: "What are the main features of Node.js?",
    list: [
      "Asynchronous I/O: Supports non-blocking operations.",
      "Event-driven: Uses events and callbacks to coordinate work.",
      "V8 engine: Executes JavaScript.",
      "Cross-platform: Runs on major operating systems.",
      "Package ecosystem: npm provides a large collection of packages.",
      "Scalable networking: Well suited to many I/O-intensive workloads.",
    ],
    tip: "Node.js is often a good fit for I/O-heavy applications. CPU-intensive work needs care so it does not block the event loop.",
  },

  // 03. Node.js vs Browser JavaScript
  {
    number: 3,
    id: "node-vs-browser",
    title:
      "What is the difference between Node.js and JavaScript in the browser?",
    table: {
      headers: ["Browser JavaScript", "Node.js"],
      rows: [
        ["Runs in a browser environment", "Runs in the Node.js runtime"],
        [
          "Can access browser APIs such as DOM",
          "Provides runtime APIs such as fs and process",
        ],
        [
          "Often interacts with web page UI",
          "Often builds servers, tools and scripts",
        ],
        [
          "Uses browser-provided environment",
          "Uses Node.js-provided environment",
        ],
      ],
    },
    description: [
      "Both execute JavaScript, but the available APIs and runtime environment are different.",
    ],
  },

  // 04. Event Loop
  {
    number: 4,
    id: "event-loop",
    title: "What is the Event Loop in Node.js?",
    description: [
      "The Event Loop is part of Node.js's mechanism for coordinating asynchronous callbacks and other scheduled work. It allows Node.js to handle I/O operations without blocking JavaScript execution while those operations are pending.",
    ],
    list: [
      "Timers",
      "Pending callbacks",
      "Idle and prepare (internal phases)",
      "Poll",
      "Check",
      "Close callbacks",
    ],
    note: "The event loop does not make JavaScript execute multiple lines of JavaScript simultaneously on the main thread. It coordinates when callbacks are processed.",
  },

  // 05. Blocking vs Non-blocking I/O
  {
    number: 5,
    id: "blocking-vs-nonblocking",
    title: "What is the difference between Blocking and Non-blocking I/O?",
    description: [
      "Blocking I/O holds up the executing thread until an operation completes. Non-blocking I/O allows the program to continue while the operation is handled asynchronously.",
    ],
    examples: [
      {
        id: "blocking-nonblocking-example",
        subtitle: "Blocking and Non-blocking File Reading",
        code: `const fs = require("node:fs");

// Synchronous: blocks until the read completes
const text = fs.readFileSync("notes.txt", "utf8");
console.log(text);

// Asynchronous: callback runs when read completes
fs.readFile("notes.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});

console.log("This can run before the async callback");`,
      },
    ],
  },

  // 06. Synchronous vs Asynchronous
  {
    number: 6,
    id: "sync-vs-async",
    title:
      "What is the difference between Synchronous and Asynchronous programming?",
    table: {
      headers: ["Synchronous", "Asynchronous"],
      rows: [
        [
          "Operations run in sequence and wait for completion",
          "Program can continue while an operation is pending",
        ],
        ["Can block execution", "Often avoids blocking during I/O"],
        [
          "Straightforward flow for small tasks",
          "Useful for network, file and database I/O",
        ],
      ],
    },
    description: [
      "Asynchronous code is commonly written using callbacks, Promises or async/await.",
    ],
  },

  // 07. Modules
  {
    number: 7,
    id: "node-modules",
    title: "What are Modules in Node.js?",
    description: [
      "A module is a reusable unit of code. Node.js provides built-in modules, and developers can create local modules or install third-party packages.",
    ],
    list: [
      "Core modules: Built into Node.js, such as fs, http, path and os.",
      "Local modules: Files created within your project.",
      "Third-party modules: Packages installed from npm.",
    ],
    examples: [
      {
        id: "node-modules-example",
        subtitle: "Creating and Importing a Local Module",
        code: `// math.js
function add(a, b) {
  return a + b;
}

module.exports = { add };

// app.js
const { add } = require("./math");

console.log(add(5, 3)); // 8`,
      },
    ],
  },

  // 08. CommonJS vs ES Modules
  {
    number: 8,
    id: "commonjs-vs-esm",
    title: "What is the difference between CommonJS and ES Modules?",
    table: {
      headers: ["CommonJS", "ES Modules"],
      rows: [
        ["Uses require() to import", "Uses import to import"],
        ["Uses module.exports / exports", "Uses export / export default"],
        [
          "Traditional Node.js module system",
          "JavaScript standard module system",
        ],
        ["const fs = require('node:fs')", "import fs from 'node:fs'"],
      ],
    },
    examples: [
      {
        id: "commonjs-esm-example",
        subtitle: "CommonJS and ES Module Syntax",
        code: `// CommonJS
const path = require("node:path");
module.exports = path;

// ES Modules
import path from "node:path";
export default path;`,
      },
    ],
    note: "Node.js supports both systems. Project configuration and file extensions determine how files are interpreted.",
  },

  // 09. npm and package.json
  {
    number: 9,
    id: "npm-package-json",
    title: "What are npm and package.json?",
    description: [
      "npm is the default package manager commonly distributed with Node.js. It helps install dependencies and run project scripts.",
      "package.json stores project metadata, scripts and dependency declarations.",
    ],
    examples: [
      {
        id: "npm-example",
        subtitle: "Initializing and Installing Packages",
        code: `npm init -y
npm install express
npm install --save-dev nodemon

// Example package.json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}`,
      },
    ],
    tip: "dependencies are packages required by the application; devDependencies are packages used during development or tooling.",
  },

  // 10. Callbacks, Promises and async/await
  {
    number: 10,
    id: "callbacks-promises-async",
    title: "What are Callbacks, Promises and async/await?",
    description: [
      "These are common ways to handle asynchronous operations in JavaScript.",
      "A Promise represents the eventual completion or failure of an asynchronous operation. async/await provides readable syntax for working with Promises.",
    ],
    examples: [
      {
        id: "callback-example",
        subtitle: "Callback",
        code: `fs.readFile("file.txt", "utf8", (err, data) => {
  if (err) return console.error(err);
  console.log(data);
});`,
      },
      {
        id: "promise-example",
        subtitle: "Promise",
        code: `fetchData()
  .then(result => console.log(result))
  .catch(error => console.error(error));`,
      },
      {
        id: "async-await-example",
        subtitle: "async/await",
        code: `async function loadData() {
  try {
    const result = await fetchData();
    console.log(result);
  } catch (error) {
    console.error(error);
  }
}`,
      },
    ],
  },

  // 11. EventEmitter
  {
    number: 11,
    id: "event-emitter",
    title: "What is EventEmitter in Node.js?",
    description: [
      "EventEmitter is a class in Node.js's events module. It lets objects emit named events and register listener functions for those events.",
    ],
    examples: [
      {
        id: "event-emitter-example",
        subtitle: "EventEmitter Example",
        code: `const EventEmitter = require("node:events");
const emitter = new EventEmitter();

emitter.on("message", text => {
  console.log("Received:", text);
});

emitter.emit("message", "Hello Node.js");`,
      },
    ],
  },

  // 12. Streams
  {
    number: 12,
    id: "node-streams",
    title: "What are Streams in Node.js?",
    description: [
      "Streams process data piece by piece instead of requiring the entire data set to be loaded into memory at once. They are useful for large files and continuous data.",
    ],
    table: {
      headers: ["Stream Type", "Purpose"],
      rows: [
        ["Readable", "Read data"],
        ["Writable", "Write data"],
        ["Duplex", "Read and write data"],
        ["Transform", "Modify data while reading and writing"],
      ],
    },
    examples: [
      {
        id: "streams-example",
        subtitle: "Readable Stream",
        code: `const fs = require("node:fs");

const readStream = fs.createReadStream("input.txt", "utf8");

readStream.on("data", chunk => {
  console.log("Chunk:", chunk);
});

readStream.on("end", () => {
  console.log("Reading complete");
});`,
      },
    ],
  },

  // 13. Buffer
  {
    number: 13,
    id: "node-buffer",
    title: "What is a Buffer in Node.js?",
    description: [
      "A Buffer is used to work with binary data directly. It is useful when handling files, network packets and streams.",
      "Buffers represent raw bytes; they are not the same as JavaScript strings.",
    ],
    examples: [
      {
        id: "buffer-example",
        subtitle: "Buffer Example",
        code: `const buffer = Buffer.from("Hello");

console.log(buffer);
console.log(buffer.toString()); // Hello
console.log(buffer.length);`,
      },
    ],
  },

  // 14. Process Object
  {
    number: 14,
    id: "process-object",
    title: "What is the process object in Node.js?",
    description: [
      "The global process object provides information about and control over the current Node.js process.",
    ],
    list: [
      "process.argv — command-line arguments.",
      "process.env — environment variables.",
      "process.cwd() — current working directory.",
      "process.exit() — exits the process.",
      "process.pid — process ID.",
    ],
    examples: [
      {
        id: "process-example",
        subtitle: "Process Object Example",
        code: `console.log("Process ID:", process.pid);
console.log("Current folder:", process.cwd());
console.log("Environment:", process.env.NODE_ENV);`,
      },
    ],
  },

  // 15. HTTP Server
  {
    number: 15,
    id: "http-server",
    title: "How do you create a basic HTTP server in Node.js?",
    description: [
      "Node.js includes the built-in http module, which can create an HTTP server without an additional framework.",
    ],
    examples: [
      {
        id: "http-server-example",
        subtitle: "Creating an HTTP Server",
        code: `const http = require("node:http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain"
  });

  res.end("Hello from Node.js server!");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});`,
      },
    ],
    tip: "Express.js builds on Node.js capabilities and provides convenient routing and middleware abstractions. The built-in http module is still available underneath.",
  },

  // 16. nextTick vs setImmediate
  {
    number: 16,
    id: "nexttick-vs-setimmediate",
    title:
      "What is the difference between process.nextTick() and setImmediate()?",
    description: [
      "process.nextTick() schedules a callback to run after the current operation completes and before the event loop continues. setImmediate() schedules a callback for the check phase.",
      "Their ordering relative to timers can depend on context.",
    ],
    examples: [
      {
        id: "nexttick-example",
        subtitle: "Scheduling Callbacks",
        code: `console.log("Start");

process.nextTick(() => {
  console.log("nextTick callback");
});

setImmediate(() => {
  console.log("setImmediate callback");
});

console.log("End");`,
      },
    ],
  },

  // 17. setTimeout vs setImmediate
  {
    number: 17,
    id: "settimeout-vs-setimmediate",
    title: "What is the difference between setTimeout() and setImmediate()?",
    description: [
      "setTimeout(fn, 0) schedules a timer callback after a minimum threshold, while setImmediate(fn) schedules work for the check phase.",
      "Inside an I/O callback, setImmediate is generally processed before timers scheduled there.",
    ],
  },

  // 18. Promise Combinators
  {
    number: 18,
    id: "promise-combinators",
    title:
      "What is the difference between Promise.all(), allSettled(), race() and any()?",
    table: {
      headers: ["Method", "Behavior"],
      rows: [
        [
          "Promise.all()",
          "Fulfills when all fulfill; rejects on first rejection",
        ],
        ["Promise.allSettled()", "Waits for every promise to settle"],
        ["Promise.race()", "Settles with the first promise to settle"],
        [
          "Promise.any()",
          "Fulfills with first fulfillment; rejects if all reject",
        ],
      ],
    },
  },

  // 19. Error-first Callback
  {
    number: 19,
    id: "error-first-callback",
    title: "What is the error-first callback pattern?",
    description: [
      "In Node.js callback APIs, the first callback argument conventionally contains an error or null, followed by result values.",
    ],
    examples: [
      {
        id: "error-first-example",
        subtitle: "Error-first Callback Example",
        code: `fs.readFile("notes.txt", "utf8", (err, data) => {
  if (err) return console.error(err);

  console.log(data);
});`,
      },
    ],
  },

  // 20. Middleware
  {
    number: 20,
    id: "node-middleware",
    title: "What is middleware in a Node.js application?",
    description: [
      "Middleware is a function that runs during the request-response lifecycle. In Express, middleware can inspect or modify the request and response, end the response, or call next() to pass control onward.",
    ],
    examples: [
      {
        id: "middleware-example",
        subtitle: "Express Middleware Example",
        code: `const express = require("express");
const app = express();

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.get("/", (req, res) => {
  res.send("Hello World");
});`,
      },
    ],
  },

  // 21. CORS
  {
    number: 21,
    id: "node-cors",
    title: "What is CORS?",
    description: [
      "Cross-Origin Resource Sharing is a browser-enforced mechanism that uses HTTP headers to let a server declare which origins may read its responses.",
      "Configure allowed origins and methods narrowly rather than allowing every origin by default for sensitive APIs.",
    ],
  },

  // 22. Authentication vs Authorization
  {
    number: 22,
    id: "authentication-authorization",
    title: "What is the difference between authentication and authorization?",
    table: {
      headers: ["Authentication", "Authorization"],
      rows: [
        [
          "Verifies who a user is",
          "Determines what an authenticated user may do",
        ],
        [
          "Example: validating a login or token",
          "Example: checking an admin role before deleting records",
        ],
      ],
    },
  },

  // 23. Environment Variables
  {
    number: 23,
    id: "environment-variables",
    title: "How should environment variables and secrets be handled?",
    description: [
      "Read configuration from environment variables or a secret manager. Do not commit passwords, API keys or production tokens to source control. Validate required configuration at application startup.",
    ],
    examples: [
      {
        id: "environment-example",
        subtitle: "Reading Environment Variables",
        code: `const port = Number(process.env.PORT || 3000);
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required");
}`,
      },
    ],
  },

  // 24. Cluster
  {
    number: 24,
    id: "node-cluster",
    title: "What is clustering in Node.js?",
    description: [
      "The cluster module can create multiple Node.js processes that share server ports, allowing an application to use multiple CPU cores.",
      "Each worker is a separate process; production deployments may instead use process managers or containers.",
    ],
  },

  // 25. Worker Threads
  {
    number: 25,
    id: "worker-threads",
    title: "What are Worker Threads?",
    description: [
      "Worker Threads allow JavaScript to run in parallel threads within one process. They are useful for CPU-intensive JavaScript tasks, not usually necessary for ordinary asynchronous I/O.",
    ],
    examples: [
      {
        id: "worker-example",
        subtitle: "Creating a Worker",
        code: `const { Worker } = require("node:worker_threads");

const worker = new Worker("./heavy-task.js");

worker.on("message", result => {
  console.log("Result:", result);
});

worker.on("error", error => {
  console.error(error);
});`,
      },
    ],
  },

  // 26. Async Error Handling
  {
    number: 26,
    id: "async-error-handling",
    title: "How do you handle errors in async/await?",
    description: [
      "Use try/catch around awaited operations, propagate errors to a central handler where appropriate, and avoid silently swallowing failures.",
    ],
    examples: [
      {
        id: "async-error-example",
        subtitle: "Async Error Handling",
        code: `async function getStudent(id) {
  try {
    return await Student.findById(id);
  } catch (error) {
    console.error("Could not load student", error);
    throw error;
  }
}`,
      },
    ],
  },

  // 27. throw vs reject
  {
    number: 27,
    id: "throw-vs-reject",
    title: "What is the difference between throw and reject?",
    description: [
      "throw raises a synchronous exception. Inside an async function, throwing an error rejects the function's returned Promise.",
      "Promise.reject(error) creates a Promise that is already rejected.",
    ],
    examples: [
      {
        id: "throw-reject-example",
        subtitle: "throw and Promise.reject",
        code: `function validateAge(age) {
  if (age < 18) {
    throw new Error("Age must be 18 or above");
  }
}

function getData() {
  return Promise.reject(new Error("Request failed"));
}`,
      },
    ],
  },

  // 28. Stream Backpressure
  {
    number: 28,
    id: "stream-backpressure",
    title: "What is backpressure in streams?",
    description: [
      "Backpressure is a way for a writable stream to signal that it cannot accept more data immediately. Producers should respect the return value of write() and wait for drain, or use pipe() / pipeline() to manage flow.",
    ],
    examples: [
      {
        id: "backpressure-example",
        subtitle: "Using pipeline()",
        code: `const { pipeline } = require("node:stream");

pipeline(
  source,
  transform,
  destination,
  error => {
    if (error) {
      console.error(error);
    }
  }
);`,
      },
    ],
  },

  // 29. readFile vs Streams
  {
    number: 29,
    id: "readfile-vs-stream",
    title: "What is the difference between readFile and createReadStream?",
    table: {
      headers: ["readFile", "createReadStream"],
      rows: [
        ["Reads the complete file into memory", "Reads data in chunks"],
        [
          "Convenient for small files",
          "Better suited to large files and streaming",
        ],
        ["Callback or Promise result", "Readable stream interface"],
      ],
    },
  },

  // 30. Path Module
  {
    number: 30,
    id: "path-module",
    title: "What is the path module used for?",
    description: [
      "The built-in node:path module provides utilities for working with file and directory paths in a platform-aware way.",
    ],
    examples: [
      {
        id: "path-example",
        subtitle: "Path Module Example",
        code: `const path = require("node:path");

const filePath = path.join(
  __dirname,
  "uploads",
  "photo.png"
);

console.log(path.basename(filePath));
console.log(path.extname(filePath));
console.log(path.dirname(filePath));`,
      },
    ],
  },

  // 31. File System Module
  {
    number: 31,
    id: "fs-module",
    title: "What is the fs module?",
    description: [
      "The node:fs module provides APIs to work with the file system. It offers synchronous, callback-based and Promise-based methods, plus streams for large data.",
    ],
    examples: [
      {
        id: "fs-example",
        subtitle: "Reading and Writing Files",
        code: `const fs = require("node:fs/promises");

async function manageFile() {
  await fs.writeFile("notes.txt", "Hello Node.js");

  const data = await fs.readFile("notes.txt", "utf8");

  console.log(data);
}

manageFile().catch(console.error);`,
      },
    ],
  },

  // 32. REST API
  {
    number: 32,
    id: "node-rest-api",
    title: "How do you create a REST API in Node.js?",
    description: [
      "A REST API exposes resources through HTTP methods such as GET, POST, PUT, PATCH and DELETE. In real projects, route handlers should validate input, call a service or database layer, return suitable status codes and handle errors consistently.",
    ],
    examples: [
      {
        id: "rest-api-example",
        subtitle: "Basic HTTP API",
        code: `const http = require("node:http");

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, {
      "content-type": "application/json"
    });

    return res.end(JSON.stringify({
      status: "ok"
    }));
  }

  res.writeHead(404);
  res.end("Not Found");
});

server.listen(3000);`,
      },
    ],
  },

  // 33. JWT
  {
    number: 33,
    id: "node-jwt",
    title: "What is JWT and where is it used?",
    description: [
      "JSON Web Token is a compact token format often used to carry signed claims between parties.",
      "APIs commonly validate a token's signature, issuer, audience and expiry before trusting its claims. A signed JWT is not automatically encrypted.",
    ],
    list: [
      "Header: Contains token type and signing algorithm information.",
      "Payload: Contains claims such as user ID and expiration.",
      "Signature: Helps verify token integrity and authenticity.",
    ],
    examples: [
      {
        id: "jwt-example",
        subtitle: "JWT Signing Example",
        code: `const jwt = require("jsonwebtoken");

const token = jwt.sign(
  { userId: "123" },
  process.env.JWT_SECRET,
  { expiresIn: "15m" }
);

const decoded = jwt.verify(
  token,
  process.env.JWT_SECRET
);`,
      },
    ],
    tip: "Never store sensitive passwords or secrets in a JWT payload. The payload of a typical signed JWT can be decoded by its holder.",
  },

  // 34. Performance
  {
    number: 34,
    id: "node-performance",
    title: "How do you improve Node.js application performance?",
    list: [
      "Avoid blocking the event loop with long synchronous work.",
      "Use streams for large files and datasets.",
      "Measure using profiling and monitoring tools.",
      "Cache suitable frequently requested data.",
      "Use database indexes and efficient queries.",
      "Move CPU-heavy work to worker threads or separate services.",
      "Set timeouts, limits and connection pooling appropriately.",
    ],
  },

  // 35. API Security
  {
    number: 35,
    id: "node-api-security",
    title: "How do you secure a Node.js API?",
    list: [
      "Validate and sanitize incoming data.",
      "Use HTTPS and secure cookie settings.",
      "Store secrets outside source control.",
      "Apply authentication and authorization checks.",
      "Rate-limit sensitive endpoints.",
      "Use security headers and keep dependencies updated.",
      "Do not expose stack traces or secrets in client error responses.",
    ],
  },

  // 36. libuv
  {
    number: 36,
    id: "libuv",
    title: "What is libuv in Node.js?",
    description: [
      "libuv is a C library used by Node.js to provide its event loop, asynchronous I/O support and thread pool. It helps Node.js coordinate certain operations across different operating systems.",
    ],
    list: [
      "Provides the event loop implementation.",
      "Supports asynchronous networking operations.",
      "Provides a thread pool for certain file-system, DNS and other operations.",
      "Helps abstract operating-system differences.",
    ],
    tip: "Interview answer: V8 executes JavaScript, while libuv provides the event loop and important asynchronous I/O infrastructure.",
  },

  // 37. Event Loop Queues
  {
    number: 37,
    id: "event-loop-queues",
    title:
      "What are the different queues involved in Node.js asynchronous execution?",
    description: [
      "Node.js uses different scheduling mechanisms for callbacks and Promise jobs. Understanding their scheduling helps explain why asynchronous code does not always execute in the order it is written.",
    ],
    list: [
      "Call stack: Executes currently running JavaScript.",
      "process.nextTick queue: Runs next-tick callbacks after the current operation.",
      "Microtask queue: Processes Promise reactions and queueMicrotask callbacks.",
      "Event loop phases: Process timers, I/O callbacks, check callbacks and other work.",
    ],
    examples: [
      {
        id: "event-loop-queues-example",
        subtitle: "Scheduling Example",
        code: `console.log("Start");

setTimeout(() => console.log("Timer"), 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

process.nextTick(() => {
  console.log("Next Tick");
});

console.log("End");`,
      },
    ],
    note: "In common Node.js CommonJS execution, next-tick callbacks are processed before Promise microtasks after the current operation. Scheduling details can differ by execution context and Node.js version.",
  },

  // 38. Thread Pool
  {
    number: 38,
    id: "thread-pool",
    title: "What is the Node.js Thread Pool?",
    description: [
      "Node.js uses a libuv-managed thread pool for certain operations that should not run directly on the main JavaScript thread. This allows some work to proceed without blocking JavaScript execution.",
    ],
    list: [
      "Some file-system operations use the thread pool.",
      "Some DNS lookup operations use the thread pool.",
      "Certain cryptographic operations use the thread pool.",
      "The default pool size is commonly four threads and can be configured with UV_THREADPOOL_SIZE before the process starts.",
    ],
    note: "Not every asynchronous operation uses the thread pool. Network I/O is generally handled through operating-system mechanisms.",
  },

  // 39. Module Caching
  {
    number: 39,
    id: "module-caching",
    title: "What is module caching in Node.js?",
    description: [
      "In CommonJS, Node.js caches a module after it is loaded for the first time. When the same module is required again using the same resolved filename, Node.js generally returns its cached exports instead of executing the module again.",
    ],
    examples: [
      {
        id: "module-caching-example",
        subtitle: "Module Caching Example",
        code: `// counter.js
console.log("Module loaded");

module.exports = {
  value: 10
};

// app.js
const first = require("./counter");
const second = require("./counter");

console.log(first === second); // true`,
      },
    ],
    tip: "Module caching can improve performance and also means that mutable exported objects may be shared between modules.",
  },

  // 40. exports vs module.exports
  {
    number: 40,
    id: "exports-vs-module-exports",
    title: "What is the difference between exports and module.exports?",
    description: [
      "In CommonJS, module.exports is the actual value returned by require(). exports is initially a reference to module.exports and is a convenient way to add named properties.",
    ],
    examples: [
      {
        id: "exports-example",
        subtitle: "Correct Usage",
        code: `// Adding properties
exports.add = (a, b) => a + b;

// Equivalent property assignment
module.exports.subtract = (a, b) => a - b;

// Replacing the exported value
module.exports = function multiply(a, b) {
  return a * b;
};`,
      },
    ],
    warning:
      "If you reassign exports to a new object, it no longer changes module.exports. Use module.exports when replacing the complete exported value.",
  },

  // 41. Child Process
  {
    number: 41,
    id: "child-process",
    title: "What is the child_process module in Node.js?",
    description: [
      "The node:child_process module allows a Node.js application to create and communicate with other operating-system processes. It is useful for running shell commands, external programs and separate Node.js processes.",
    ],
    list: [
      "spawn(): Starts a process and exposes streaming output.",
      "exec(): Runs a command through a shell and buffers its output.",
      "execFile(): Runs an executable directly without a shell by default.",
      "fork(): Starts another Node.js process with an IPC communication channel.",
    ],
    examples: [
      {
        id: "child-process-example",
        subtitle: "Using spawn()",
        code: `const { spawn } = require("node:child_process");

const child = spawn("node", ["--version"]);

child.stdout.on("data", data => {
  console.log(data.toString());
});

child.on("error", error => {
  console.error(error);
});`,
      },
    ],
    warning:
      "Avoid passing untrusted input into shell commands. Use argument arrays and validate inputs to reduce command-injection risks.",
  },

  // 42. spawn vs fork
  {
    number: 42,
    id: "spawn-vs-fork",
    title: "What is the difference between spawn() and fork()?",
    table: {
      headers: ["spawn()", "fork()"],
      rows: [
        ["Starts a general external process", "Starts a new Node.js process"],
        [
          "Can stream standard input and output",
          "Provides an IPC channel by default",
        ],
        [
          "Useful for running commands and executables",
          "Useful for communicating with another Node.js process",
        ],
      ],
    },
    examples: [
      {
        id: "spawn-fork-example",
        subtitle: "Using fork()",
        code: `// parent.js
const { fork } = require("node:child_process");

const child = fork("./child.js");

child.send({ message: "Hello child" });

child.on("message", data => {
  console.log("From child:", data);
});

// child.js
process.on("message", data => {
  process.send({ reply: "Message received" });
});`,
      },
    ],
  },

  // 43. Graceful Shutdown
  {
    number: 43,
    id: "graceful-shutdown",
    title: "What is graceful shutdown in Node.js?",
    description: [
      "Graceful shutdown means stopping an application carefully so it can finish ongoing work, stop accepting new requests, close database connections and release resources before the process exits.",
    ],
    examples: [
      {
        id: "graceful-shutdown-example",
        subtitle: "Graceful HTTP Server Shutdown",
        code: `const http = require("node:http");

const server = http.createServer((req, res) => {
  res.end("Hello");
});

server.listen(3000);

process.on("SIGTERM", () => {
  console.log("Shutting down...");

  server.close(async () => {
    // Close database connections here.
    console.log("Server closed");
    process.exit(0);
  });
});`,
      },
    ],
    tip: "In production, also use a shutdown timeout, stop background workers and close database or message-queue connections.",
  },

  // 44. Unhandled Errors
  {
    number: 44,
    id: "unhandled-errors",
    title: "What are uncaughtException and unhandledRejection?",
    description: [
      "An uncaughtException occurs when an exception reaches the process without being handled. An unhandledRejection occurs when a Promise rejection has no rejection handler within the relevant event-loop turn.",
    ],
    table: {
      headers: ["uncaughtException", "unhandledRejection"],
      rows: [
        ["An exception was not caught", "A Promise rejection was not handled"],
        [
          "Can leave the process in an unsafe state",
          "May indicate missing Promise error handling",
        ],
        [
          "Log, perform controlled shutdown",
          "Handle rejections and investigate their cause",
        ],
      ],
    },
    warning:
      "Do not use these process-level events as a replacement for normal try/catch and Promise error handling. After an uncaught exception, a process should generally perform cleanup and exit rather than continue in an unknown state.",
  },

  // 45. Memory Leaks
  {
    number: 45,
    id: "memory-leaks",
    title: "What is a memory leak in Node.js and how can you prevent it?",
    description: [
      "A memory leak happens when an application unintentionally retains objects that are no longer needed, preventing the garbage collector from reclaiming their memory.",
    ],
    list: [
      "Remove event listeners when they are no longer needed.",
      "Clear timers and intervals.",
      "Avoid unnecessarily retaining large objects in global variables.",
      "Close streams and other resources correctly.",
      "Monitor memory usage and use heap snapshots when investigating leaks.",
    ],
    examples: [
      {
        id: "memory-leak-example",
        subtitle: "Cleaning Up an Interval",
        code: `const timer = setInterval(() => {
  console.log("Running task");
}, 1000);

// When the task is no longer needed:
clearInterval(timer);`,
      },
    ],
  },

  // 46. Node.js Architecture
  {
    number: 46,
    id: "node-architecture",
    title: "Explain the architecture of Node.js.",
    description: [
      "Node.js combines the V8 JavaScript engine, Node.js APIs, libuv and operating-system capabilities to execute JavaScript and coordinate asynchronous operations.",
    ],
    list: [
      "V8 Engine: Executes JavaScript code.",
      "Node.js APIs: Provide functionality such as file-system and networking access.",
      "libuv: Provides the event loop and thread-pool infrastructure.",
      "Operating System: Handles underlying resources and I/O.",
      "Event Loop: Coordinates the execution of scheduled callbacks.",
    ],
    note: "Node.js is often described as single-threaded for JavaScript execution on its main thread, but the runtime can use additional threads and processes for certain work.",
  },

  // 47. Development vs Production
  {
    number: 47,
    id: "node-environment-modes",
    title:
      "What is the difference between development and production environments?",
    table: {
      headers: ["Development", "Production"],
      rows: [
        ["Used while building and testing", "Used by real application users"],
        ["Detailed debugging information", "Carefully controlled logging"],
        [
          "Development tools and hot reload",
          "Optimized deployment and monitoring",
        ],
        [
          "Often uses local configuration",
          "Uses secure production configuration",
        ],
      ],
    },
    examples: [
      {
        id: "node-environment-example",
        subtitle: "Checking Node Environment",
        code: `if (process.env.NODE_ENV === "production") {
  console.log("Production mode");
} else {
  console.log("Development mode");
}`,
      },
    ],
  },

  // 48. package-lock.json
  {
    number: 48,
    id: "package-lock",
    title: "What is package-lock.json and why is it important?",
    description: [
      "package-lock.json records the exact dependency tree and resolved package versions used by an npm project. It helps ensure that installations are consistent across different environments.",
    ],
    list: [
      "Records exact installed dependency versions.",
      "Helps reproduce installations across machines.",
      "Tracks dependency relationships and integrity information.",
      "Should generally be committed to source control for applications.",
    ],
    note: "package.json describes dependency requirements, while package-lock.json records the resolved dependency tree.",
  },

  // 49. LTS vs Current
  {
    number: 49,
    id: "node-versions",
    title: "What is the difference between LTS and Current Node.js versions?",
    table: {
      headers: ["LTS", "Current"],
      rows: [
        [
          "Long-term support release line",
          "Latest active feature release line",
        ],
        [
          "Preferred for most production applications",
          "Useful for testing new features",
        ],
        [
          "Receives maintenance and security updates during its support period",
          "Moves forward as newer releases arrive",
        ],
      ],
    },
    tip: "For production, choose a supported LTS release unless your project has a specific reason to use another supported release.",
  },

  // 50. DNS Module
  {
    number: 50,
    id: "dns-module",
    title: "What is the DNS module in Node.js?",
    description: [
      "The node:dns module provides functions for performing DNS lookups and resolving domain names into network records.",
    ],
    examples: [
      {
        id: "dns-example",
        subtitle: "DNS Lookup Example",
        code: `const dns = require("node:dns");

dns.lookup("example.com", (err, address, family) => {
  if (err) {
    console.error(err);
    return;
  }

  console.log("IP Address:", address);
  console.log("IP Version:", family);
});`,
      },
    ],
    note: "dns.lookup() uses the operating system's name-resolution facilities, while methods such as dns.resolve() perform DNS queries for specific record types.",
  },

  // 51. Process Signals
  {
    number: 51,
    id: "node-process-signals",
    title: "What are process signals in Node.js?",
    description: [
      "Process signals are notifications sent to a running process by the operating system or another process. Node.js can listen for signals to perform cleanup or initiate shutdown.",
    ],
    list: [
      "SIGINT: Commonly sent when a user presses Ctrl+C.",
      "SIGTERM: Requests that a process terminate gracefully.",
      "SIGKILL: Forces process termination and cannot be handled by the application.",
      "SIGHUP: Commonly indicates a terminal hangup or related process event.",
    ],
    examples: [
      {
        id: "process-signals-example",
        subtitle: "Listening for SIGINT",
        code: `process.on("SIGINT", () => {
  console.log("Received SIGINT");

  // Perform cleanup here.
  process.exit(0);
});`,
      },
    ],
    tip: "SIGTERM is commonly used by deployment systems and process managers to request a graceful application shutdown.",
  },
];

export default nodeArrQuestions;
