const expressArrQuestions = [
  // QUESTION 1
  {
    id: "what-is-express",
    number: "01",
    title: "What is Express.js, and why do we use it with Node.js?",
    description: [
      "Express.js is a fast, minimal and flexible web application framework built on top of Node.js. It simplifies backend development by providing features such as routing, middleware, HTTP request and response handling, RESTful API creation and error handling.",
      "Without Express.js, we can create an HTTP server using Node.js's built-in HTTP module, but we need to handle many things manually. Express makes server-side development easier, faster and more organized.",
    ],
    examples: [
      {
        id: "express-basic-server",
        number: "1.1",
        subtitle: "Creating a basic Express server",
        code: `const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to Express.js");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});`,
        description:
          "Here, express() creates an Express application, app.get() defines a GET route, and app.listen() starts the server.",
      },
    ],
    note: "Express.js does not replace Node.js. Express runs on Node.js and uses its runtime capabilities.",
  },

  // QUESTION 2
  {
    id: "node-vs-express",
    number: "02",
    title: "What is the difference between Node.js and Express.js?",
    description: [
      "Node.js is a JavaScript runtime environment that allows JavaScript to execute outside the browser.",
      "Express.js is a backend web framework that runs on Node.js and simplifies server-side development.",
      "Node.js is not a programming language. It executes JavaScript outside the browser and provides features such as file-system access, networking and the built-in HTTP module.",
    ],
    table: {
      headers: ["Node.js", "Express.js"],
      rows: [
        ["JavaScript runtime environment", "Web application framework"],
        ["Executes JavaScript outside the browser", "Runs on Node.js"],
        [
          "Provides a built-in HTTP module",
          "Simplifies HTTP server development",
        ],
        ["Requires more manual routing", "Provides convenient routing"],
        ["Can create servers independently", "Uses Node.js to create servers"],
      ],
    },
    examples: [
      {
        id: "node-http-server",
        number: "2.1",
        subtitle: "Creating a server using Node.js HTTP module",
        code: `const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain"
  });

  res.end("Hello from Node.js");
});

server.listen(5000);`,
        description:
          "Node.js provides the HTTP module, which allows us to create a server without using Express.",
      },
      {
        id: "express-http-server",
        number: "2.2",
        subtitle: "Creating a server using Express.js",
        code: `const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Express.js");
});

app.listen(5000);`,
        description:
          "Express provides a simpler way to define routes and handle requests.",
      },
    ],
    note: "Express.js is not a replacement for Node.js because Express depends on Node.js to execute JavaScript and access server-side capabilities.",
  },

  // QUESTION 3
  {
    id: "express-middleware",
    number: "03",
    title: "What is Middleware in Express.js?",
    description: [
      "Middleware in Express.js is a function that executes during the request-response cycle. It has access to the request object (req), response object (res), and the next() function.",
      "The next() function passes control to the next middleware function in the stack. Middleware can execute code, modify request and response objects, end the request-response cycle, or pass errors to error-handling middleware.",
    ],
    table: {
      headers: ["Parameter", "Meaning"],
      rows: [
        ["req", "Contains information about the incoming request"],
        ["res", "Used to send a response to the client"],
        ["next()", "Passes control to the next middleware"],
      ],
    },
    examples: [
      {
        id: "basic-middleware",
        number: "3.1",
        subtitle: "Creating custom middleware",
        code: `const middleware = (req, res, next) => {
  console.log("Middleware executed");
  next();
};

app.use(middleware);`,
        description:
          "This middleware runs for incoming requests handled after it is registered.",
      },
      {
        id: "middleware-request-logging",
        number: "3.2",
        subtitle: "Logging request information",
        code: `const logger = (req, res, next) => {
  console.log(req.method, req.url);
  next();
};

app.use(logger);`,
        description:
          "This middleware logs the HTTP method and URL before passing control to the next handler.",
      },
    ],
    tip: "Remember: middleware runs between receiving a request and sending a response.",
  },

  // QUESTION 4
  {
    id: "express-middleware-types",
    number: "04",
    title: "How many types of middleware are available in Express.js?",
    description: [
      "Express.js has five main types of middleware: application-level, router-level, error-handling, built-in and third-party middleware.",
    ],
    examples: [
      {
        id: "application-middleware",
        number: "4.1",
        subtitle: "Application-level middleware",
        code: `app.use((req, res, next) => {
  console.log("Application middleware");
  next();
});`,
        description:
          "Application-level middleware is attached to the Express application using app.use() or app.METHOD().",
      },
      {
        id: "router-middleware",
        number: "4.2",
        subtitle: "Router-level middleware",
        code: `const router = express.Router();

router.use((req, res, next) => {
  console.log("Router middleware");
  next();
});`,
        description:
          "Router-level middleware is attached to an Express Router instance.",
      },
      {
        id: "error-middleware",
        number: "4.3",
        subtitle: "Error-handling middleware",
        code: `app.use((err, req, res, next) => {
  res.status(500).json({
    message: err.message
  });
});`,
        description:
          "Error-handling middleware has four parameters: err, req, res and next.",
      },
      {
        id: "builtin-middleware",
        number: "4.4",
        subtitle: "Built-in middleware",
        code: `app.use(express.json());

app.use(express.urlencoded({
  extended: true
}));

app.use(express.static("public"));`,
        description:
          "Express provides built-in middleware for parsing JSON, parsing URL-encoded form data and serving static files.",
      },
      {
        id: "third-party-middleware",
        number: "4.5",
        subtitle: "Third-party middleware",
        code: `const cors = require("cors");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");

app.use(cors());
app.use(morgan("dev"));
app.use(cookieParser());`,
        description:
          "Third-party middleware is installed through npm and adds functionality to an Express application.",
      },
      {
        id: "custom-auth-middleware",
        number: "4.6",
        subtitle: "Custom authentication and authorization middleware",
        code: `const authMiddleware = (req, res, next) => {
  // Verify user authentication
  next();
};

const adminMiddleware = (req, res, next) => {
  // Check admin permissions
  next();
};`,
        description:
          "Authentication and authorization middleware are custom middleware functions. They can be attached at application or router level.",
      },
    ],
    table: {
      headers: ["Middleware type", "Purpose"],
      rows: [
        ["Application-level", "Attached to the Express application"],
        ["Router-level", "Attached to an Express Router"],
        ["Error-handling", "Handles application errors"],
        ["Built-in", "Provided by Express"],
        ["Third-party", "Installed through npm"],
      ],
    },
    note: "Authentication and authorization are not separate official middleware categories. They are common purposes for custom application-level or router-level middleware.",
  },

  // QUESTION 5
  {
    id: "app-use-vs-app-get",
    number: "05",
    title: "What is the difference between app.use() and app.get()?",
    description: [
      "app.use() is used to register middleware functions and mount routers in an Express application.",
      "app.get() is used to define a route that handles incoming HTTP GET requests.",
    ],
    table: {
      headers: ["app.use()", "app.get()"],
      rows: [
        ["Registers middleware", "Defines a GET route"],
        [
          "Can work across multiple HTTP methods",
          "Specifically handles GET requests",
        ],
        ["Can mount routers", "Handles GET route requests"],
        ["Can use a path prefix", "Defines a specific GET endpoint"],
      ],
    },
    examples: [
      {
        id: "app-use-example",
        number: "5.1",
        subtitle: "Using app.use() for middleware",
        code: `app.use((req, res, next) => {
  console.log("Request received");
  next();
});`,
        description:
          "This middleware runs for requests that pass through its position in the middleware stack.",
      },
      {
        id: "app-get-example",
        number: "5.2",
        subtitle: "Using app.get() for a GET route",
        code: `app.get("/students", (req, res) => {
  res.send("Student List");
});`,
        description: "This route handles GET requests made to /students.",
      },
    ],
    tip: "Use app.use() for middleware and router mounting; use app.get() when you want to handle a GET request.",
  },

  // QUESTION 6
  {
    id: "http-methods",
    number: "06",
    title: "What are the differences between GET, POST, PUT, PATCH and DELETE?",
    description: [
      "These are commonly used HTTP methods in REST APIs. Each method represents a different operation performed on a resource.",
    ],
    table: {
      headers: ["Method", "Purpose", "Example"],
      rows: [
        ["GET", "Read data", "Get student details"],
        ["POST", "Create data", "Add a new student"],
        ["PUT", "Replace a resource", "Replace student details"],
        ["PATCH", "Partially update data", "Change a phone number"],
        ["DELETE", "Delete data", "Remove a student"],
      ],
    },
    examples: [
      {
        id: "http-method-routes",
        number: "6.1",
        subtitle: "Express routes using HTTP methods",
        code: `app.get("/students", getAllStudents);

app.post("/students", createStudent);

app.put("/students/:id", replaceStudent);

app.patch("/students/:id", updateStudent);

app.delete("/students/:id", deleteStudent);`,
        description:
          "Each route handles a different operation on the students resource.",
      },
    ],
    note: "Remember: GET = Read, POST = Create, PUT = Replace, PATCH = Partially update, DELETE = Remove.",
  },

  // QUESTION 7
  {
    id: "request-response-objects",
    number: "07",
    title: "What are Request and Response Objects in Express.js?",
    description: [
      "req stands for Request Object. It contains information about the incoming HTTP request, such as the request body, URL parameters, query parameters, headers and HTTP method.",
      "res stands for Response Object. It provides methods to send responses back to the client, set status codes, send JSON data and manage response headers.",
    ],
    examples: [
      {
        id: "request-response-example",
        number: "7.1",
        subtitle: "Using req and res",
        code: `app.post("/students", (req, res) => {
  console.log(req.body);
  console.log(req.method);
  console.log(req.headers);

  res.status(201).json({
    message: "Student created"
  });
});`,
        description:
          "The req object contains incoming request data, while the res object sends a response to the client.",
      },
      {
        id: "response-methods",
        number: "7.2",
        subtitle: "Common response methods",
        code: `res.send("Success");

res.json({
  message: "Success"
});

res.status(201).json({
  message: "Student created"
});`,
        description:
          "res.send() sends a response, res.json() sends JSON, and res.status() sets the HTTP status code.",
      },
    ],
    tip: "req receives information from the client; res sends information back to the client.",
  },

  // QUESTION 8
  {
    id: "params-query-body",
    number: "08",
    title: "What is the difference between params, query and body?",
    description: [
      "req.params, req.query and req.body are three important ways to receive data from a client in Express.js.",
      "URL parameters are commonly used to identify a specific resource, query parameters are commonly used for filtering and searching, and the request body is commonly used to submit data.",
    ],
    examples: [
      {
        id: "req-params-example",
        number: "8.1",
        subtitle: "req.params — URL Parameters",
        code: `// Example URL: GET /students/101

app.get("/students/:id", (req, res) => {
  console.log(req.params.id);
  res.send("Student ID: " + req.params.id);
});`,
        description:
          "Output: 101. Params are dynamic values defined in the route path.",
      },
      {
        id: "req-query-example",
        number: "8.2",
        subtitle: "req.query — Query Parameters",
        code: `// Example URL:
// GET /students?class=10&section=A

app.get("/students", (req, res) => {
  console.log(req.query.class);
  console.log(req.query.section);

  res.send("Student list");
});`,
        description:
          "Output: 10 and A. Query parameters are useful for filtering, searching, sorting and pagination.",
      },
      {
        id: "req-body-example",
        number: "8.3",
        subtitle: "req.body — Request Body",
        code: `app.use(express.json());

app.post("/students", (req, res) => {
  console.log(req.body);

  res.status(201).json({
    message: "Student created"
  });
});`,
        description:
          "req.body contains data sent by the client, commonly with POST, PUT and PATCH requests.",
      },
      {
        id: "req-body-payload",
        number: "8.4",
        subtitle: "Example JSON payload",
        code: `{
  "name": "Rahul",
  "class": "10",
  "section": "A"
}`,
        description:
          "This JSON data can be sent in the body of a POST request.",
      },
    ],
    table: {
      headers: ["Property", "Purpose", "Example"],
      rows: [
        ["req.params", "Dynamic URL values", "/students/101"],
        ["req.query", "Filtering and searching", "?class=10"],
        ["req.body", "Client-submitted data", "JSON student data"],
      ],
    },
    note: "Remember: params identify a resource, query filters or searches resources, and body contains submitted data.",
  },

  // QUESTION 9
  {
    id: "express-router",
    number: "09",
    title:
      "What is express.Router()? Why do we use it instead of writing all API endpoints directly inside server.js?",
    description: [
      "express.Router() is a built-in Express function used to create modular and mountable route handlers.",
      "It helps organize API endpoints into separate files based on resources or functionality, improving code readability, maintainability, reusability and scalability.",
      "For example, a school ERP can have separate route files for students, teachers, fees and attendance.",
    ],
    examples: [
      {
        id: "router-student-routes",
        number: "9.1",
        subtitle: "Creating student routes",
        code: `const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("All Students");
});

router.post("/", (req, res) => {
  res.send("Student Created");
});

router.get("/:id", (req, res) => {
  res.send("Student Details");
});

module.exports = router;`,
        description: "The router contains all student-related endpoints.",
      },
      {
        id: "router-mounting",
        number: "9.2",
        subtitle: "Mounting the router in server.js",
        code: `const express = require("express");
const app = express();

const studentRoutes = require("./routes/studentRoutes");

app.use("/api/students", studentRoutes);

app.listen(5000);`,
        description:
          "The router is mounted at /api/students. Its routes become /api/students and /api/students/:id.",
      },
    ],
    note: "Instead of writing every endpoint in server.js, separate routes into files such as studentRoutes, teacherRoutes and feeRoutes.",
  },

  // QUESTION 10
  {
    id: "express-error-handling",
    number: "10",
    title:
      "How do you handle errors in Express.js? What is error-handling middleware, and why does it have four parameters (err, req, res, next)?",
    description: [
      "Errors in Express.js can be handled using try-catch blocks, next(error), and centralized error-handling middleware.",
      "Centralized error handling avoids repeating the same error-response logic in every controller.",
      "Error-handling middleware has four parameters: err, req, res and next. Express identifies it as error-handling middleware by its four-parameter signature.",
      "When an error is passed to next(error), Express skips regular middleware and searches for the next error-handling middleware.",
    ],
    examples: [
      {
        id: "try-catch-error",
        number: "10.1",
        subtitle: "Handling an error using try-catch",
        code: `app.get("/students", async (req, res, next) => {
  try {
    const students = await Student.find();

    res.status(200).json({
      success: true,
      data: students
    });
  } catch (error) {
    next(error);
  }
});`,
        description:
          "If the database operation fails, next(error) passes the error to centralized error-handling middleware.",
      },
      {
        id: "central-error-handler",
        number: "10.2",
        subtitle: "Centralized error-handling middleware",
        code: `app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});`,
        description:
          "This middleware creates a consistent error response for the application.",
      },
    ],
    note: "The fourth parameter next is part of Express's error-handler signature. Call next(err) to forward an error; do not call next() as if it were a successful request.",
  },

  // QUESTION 11
  {
    id: "cors",
    number: "11",
    title:
      "What is CORS? Why do we use the cors package in a MERN application?",
    description: [
      "CORS stands for Cross-Origin Resource Sharing. It is a browser security mechanism that controls whether a web application running on one origin can access resources from another origin.",
      "An origin consists of the protocol, hostname and port. In a MERN application, the frontend and backend often run on different ports or domains.",
      "We use the Express cors package to configure which origins are allowed to access our backend resources.",
    ],
    examples: [
      {
        id: "cors-basic",
        number: "11.1",
        subtitle: "Enabling CORS",
        code: `const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/api/students", (req, res) => {
  res.json({ message: "Students data" });
});`,
        description:
          "This enables CORS for all origins. In production, you should usually configure allowed origins.",
      },
      {
        id: "cors-origin",
        number: "11.2",
        subtitle: "Allowing a specific frontend origin",
        code: `app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true
}));`,
        description:
          "This configuration allows the specified frontend origin and enables credentialed requests.",
      },
    ],
    note: "CORS is enforced by browsers. It is not a replacement for authentication or authorization.",
  },

  // QUESTION 12
  {
    id: "authentication-vs-authorization",
    number: "12",
    title: "What is the difference between Authentication and Authorization?",
    description: [
      "Authentication is the process of verifying the identity of a user.",
      "Authorization is the process of determining what resources or actions an authenticated user is allowed to access.",
      "For example, in a school ERP, verifying an admin's email and password is authentication. Allowing the admin to manage teachers while restricting teachers from accessing admin-only routes is authorization.",
    ],
    table: {
      headers: ["Authentication", "Authorization"],
      rows: [
        ["Verifies who the user is", "Determines what the user can access"],
        ["Checks credentials", "Checks roles and permissions"],
        ["Happens before authorization", "Usually follows authentication"],
        ["Example: Login", "Example: Admin-only route"],
      ],
    },
    examples: [
      {
        id: "authentication-example",
        number: "12.1",
        subtitle: "Authentication example",
        code: `// Verify email and password
const user = await User.findOne({ email });

if (!user) {
  return res.status(401).json({
    message: "Invalid credentials"
  });
}`,
        description:
          "The application checks whether the supplied credentials identify a valid user.",
      },
      {
        id: "authorization-example",
        number: "12.2",
        subtitle: "Authorization example",
        code: `if (req.user.role !== "admin") {
  return res.status(403).json({
    message: "Access denied"
  });
}`,
        description:
          "The application checks whether the authenticated user has the required role.",
      },
    ],
    tip: "Authentication = Who are you? Authorization = What are you allowed to do?",
  },

  // QUESTION 13
  {
    id: "jwt",
    number: "13",
    title:
      "What is JWT (JSON Web Token)? Why do we use JWT in a MERN application, and how does it work during login and subsequent API requests?",
    description: [
      "JWT stands for JSON Web Token. It is a compact, signed token commonly used to transfer claims between a client and a server.",
      "In a MERN application, after successful login, the backend can create a JWT using a secret or private key and send it to the frontend. The frontend sends the token with subsequent requests to protected APIs.",
      "The backend verifies the token using jwt.verify() and can use its verified payload, such as a user ID or role, to identify the user and apply authorization rules.",
      "A JWT commonly contains three parts: header, payload and signature. The payload is encoded, not automatically encrypted, so sensitive information should not be stored inside it.",
    ],
    examples: [
      {
        id: "jwt-create-token",
        number: "13.1",
        subtitle: "Creating a JWT after login",
        code: `const jwt = require("jsonwebtoken");

const token = jwt.sign(
  {
    id: user._id,
    role: user.role
  },
  process.env.JWT_SECRET,
  { expiresIn: "1h" }
);

res.json({
  success: true,
  token
});`,
        description:
          "jwt.sign() creates a signed token containing the user's ID and role.",
      },
      {
        id: "jwt-verify-token",
        number: "13.2",
        subtitle: "Verifying a JWT",
        code: `const decoded = jwt.verify(
  token,
  process.env.JWT_SECRET
);

console.log(decoded.id);
console.log(decoded.role);`,
        description:
          "jwt.verify() validates the token's signature and expiration before returning its payload.",
      },
    ],
    note: "JWT payload data is readable by anyone who has the token. A signature protects integrity, not confidentiality.",
  },

  // QUESTION 14
  {
    id: "jwt-vs-session",
    number: "14",
    title:
      "What is the difference between JWT-based authentication and session-based authentication?",
    description: [
      "JWT-based authentication uses a signed token containing user claims. The client sends the token with subsequent requests, and the server verifies it to identify the user.",
      "Session-based authentication stores authentication information on the server and gives the client a session ID, usually through a cookie. The server uses that ID to retrieve the user's session.",
    ],
    table: {
      headers: ["JWT-based authentication", "Session-based authentication"],
      rows: [
        ["Uses a signed token", "Uses a session ID"],
        [
          "Claims are stored in the token",
          "Session data is stored on the server",
        ],
        ["Server verifies the token", "Server retrieves the session"],
        [
          "Token can be validated without a session lookup",
          "Usually requires session storage lookup",
        ],
        [
          "Revocation often needs additional mechanisms",
          "Session can be invalidated server-side",
        ],
      ],
    },
    examples: [
      {
        id: "jwt-header-example",
        number: "14.1",
        subtitle: "Sending a JWT with an API request",
        code: `fetch("/api/profile", {
  headers: {
    Authorization: "Bearer YOUR_ACCESS_TOKEN"
  }
});`,
        description: "The client sends the token in the Authorization header.",
      },
      {
        id: "session-cookie-example",
        number: "14.2",
        subtitle: "Using a session cookie",
        code: `app.get("/profile", (req, res) => {
  if (!req.session.userId) {
    return res.status(401).send("Please login");
  }

  res.send("Welcome to your profile");
});`,
        description:
          "The session middleware retrieves the session associated with the client's session cookie.",
      },
    ],
    note: "JWT and session-based authentication are different approaches. Neither is automatically secure without appropriate storage, expiration, transport and protection against attacks.",
  },

  // QUESTION 15
  {
    id: "password-hashing",
    number: "15",
    title:
      "Why should we hash passwords before storing them in MongoDB? What is the difference between hashing and encryption?",
    description: [
      "Password hashing converts a plain-text password into a one-way hash before storing it in the database. We use password-hashing algorithms such as bcrypt to reduce the impact of a database compromise.",
      "Hashing is designed to be one-way, whereas encryption is reversible using the appropriate decryption key.",
      "During login, we use bcrypt.compare() to verify the entered password against the stored password hash.",
    ],
    table: {
      headers: ["Hashing", "Encryption"],
      rows: [
        ["One-way operation", "Reversible operation"],
        ["No decryption key", "Requires a decryption key"],
        [
          "Used for password storage",
          "Used to protect data that must be recovered",
        ],
        ["Verified by comparing hashes", "Recovered by decryption"],
      ],
    },
    examples: [
      {
        id: "bcrypt-hash",
        number: "15.1",
        subtitle: "Hashing a password during registration",
        code: `const bcrypt = require("bcrypt");

const hashedPassword = await bcrypt.hash(
  req.body.password,
  12
);

await User.create({
  email: req.body.email,
  password: hashedPassword
});`,
        description:
          "bcrypt.hash() creates a password hash using a work factor.",
      },
      {
        id: "bcrypt-compare",
        number: "15.2",
        subtitle: "Comparing a password during login",
        code: `const isMatch = await bcrypt.compare(
  req.body.password,
  user.password
);

if (!isMatch) {
  return res.status(401).json({
    message: "Invalid credentials"
  });
}`,
        description:
          "bcrypt.compare() checks the entered password against the stored hash.",
      },
    ],
    note: "Never store plain-text passwords in MongoDB. Use a dedicated password-hashing algorithm such as bcrypt or Argon2.",
  },

  // QUESTION 16
  {
    id: "dotenv",
    number: "16",
    title:
      "What is the purpose of a .env file in a Node.js/Express.js application?",
    description: [
      "A .env file is used to store environment variables and configuration information, such as database connection strings, JWT secrets and API keys.",
      "We use the dotenv package to load these variables into process.env. This separates configuration from application code and reduces the risk of accidentally exposing secrets in source control.",
      "The .env file should not be committed to a public Git repository. Instead, add it to .gitignore and provide a separate .env.example file containing placeholder variable names.",
    ],
    examples: [
      {
        id: "dotenv-file",
        number: "16.1",
        subtitle: "Example .env file",
        code: `PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/school
JWT_SECRET=your_long_random_secret`,
        description:
          "These values are configuration settings. Use real secrets only in your local or deployment environment.",
      },
      {
        id: "dotenv-config",
        number: "16.2",
        subtitle: "Loading environment variables",
        code: `require("dotenv").config();

const PORT = process.env.PORT;
const MONGO_URI = process.env.MONGO_URI;
const JWT_SECRET = process.env.JWT_SECRET;`,
        description: "dotenv loads the .env file into process.env.",
      },
    ],
    note: "Add .env to .gitignore. Never expose JWT secrets, database credentials or API keys in frontend code.",
  },

  // QUESTION 17
  {
    id: "bcrypt-hash-vs-compare",
    number: "17",
    title:
      "What is the difference between bcrypt.hash() and bcrypt.compare()? At which stage of authentication do we use each method?",
    description: [
      "bcrypt.hash() is used during registration or password changes to convert a plain-text password into a secure password hash before saving it in the database.",
      "bcrypt.compare() is used during login to compare the password entered by the user with the previously stored hash.",
      "We do not decrypt a bcrypt hash. Instead, bcrypt.compare() checks whether the entered password matches it.",
    ],
    table: {
      headers: ["bcrypt.hash()", "bcrypt.compare()"],
      rows: [
        ["Creates a password hash", "Checks a password against a hash"],
        ["Used during registration", "Used during login"],
        [
          "Takes a plain-text password and salt/work factor",
          "Takes a plain-text password and stored hash",
        ],
      ],
    },
    examples: [
      {
        id: "bcrypt-methods",
        number: "17.1",
        subtitle: "Registration and login example",
        code: `// Registration
const hashedPassword = await bcrypt.hash(password, 12);

// Save hashedPassword in MongoDB

// Login
const isMatch = await bcrypt.compare(
  enteredPassword,
  storedHashedPassword
);`,
        description:
          "Use hash when creating or updating a password and compare when verifying a login.",
      },
    ],
    tip: "hash() = Create hash. compare() = Verify password.",
  },

  // QUESTION 18
  {
    id: "access-refresh-token",
    number: "18",
    title:
      "What is the difference between an Access Token and a Refresh Token in JWT authentication? Why do we need both?",
    description: [
      "An access token is a short-lived token used to access protected resources or APIs.",
      "A refresh token has a longer expiration time and is used to obtain a new access token when the existing access token expires.",
      "This approach reduces the need for users to log in repeatedly while limiting the time an exposed access token can be used.",
    ],
    table: {
      headers: ["Access Token", "Refresh Token"],
      rows: [
        ["Short-lived", "Usually longer-lived"],
        ["Used to access protected APIs", "Used to obtain a new access token"],
        ["Sent with API requests", "Sent to a refresh endpoint"],
        [
          "Should have limited lifetime",
          "Should be stored and protected carefully",
        ],
      ],
    },
    examples: [
      {
        id: "access-refresh-flow",
        number: "18.1",
        subtitle: "Basic token flow",
        code: `// Login response
res.json({
  accessToken,
  refreshToken
});

// Protected API request
Authorization: Bearer ACCESS_TOKEN

// When access token expires:
// Send refresh token to refresh endpoint
// Receive a new access token`,
        description:
          "The refresh endpoint must validate the refresh token before issuing a new access token.",
      },
    ],
    note: "Refresh tokens need strong protection, expiration and revocation or rotation strategies. Do not treat them like ordinary access tokens.",
  },

  // QUESTION 19
  {
    id: "cookies-vs-localstorage",
    number: "19",
    title:
      "What is the difference between Cookies and LocalStorage? Which one is more secure for storing authentication tokens, and why?",
    description: [
      "Cookies are small pieces of data stored by the browser. They can be configured with security attributes such as HttpOnly, Secure and SameSite.",
      "LocalStorage is browser storage that JavaScript can read and write. It persists across browser sessions until it is cleared.",
      "An HttpOnly cookie cannot be read directly by page JavaScript, which helps reduce token theft through certain XSS attacks. However, cookies need appropriate CSRF protections depending on the application's configuration.",
      "LocalStorage is accessible to JavaScript, so an XSS vulnerability can expose tokens stored there.",
    ],
    table: {
      headers: ["Cookies", "LocalStorage"],
      rows: [
        ["Can be HttpOnly", "Always accessible to JavaScript"],
        [
          "Can be sent automatically with matching requests",
          "Must be read and attached by application code",
        ],
        [
          "Supports Secure and SameSite attributes",
          "Does not have cookie security attributes",
        ],
        ["Can require CSRF protection", "Not automatically sent with requests"],
      ],
    },
    examples: [
      {
        id: "http-only-cookie",
        number: "19.1",
        subtitle: "Setting an HttpOnly cookie",
        code: `res.cookie("refreshToken", refreshToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000
});`,
        description:
          "This sets a cookie that cannot be accessed through document.cookie. Configure SameSite and CSRF protections according to your application.",
      },
      {
        id: "localstorage-example",
        number: "19.2",
        subtitle: "Using LocalStorage",
        code: `// Store
localStorage.setItem("token", accessToken);

// Read
const token = localStorage.getItem("token");

// Remove
localStorage.removeItem("token");`,
        description:
          "LocalStorage is easy to use, but tokens stored there are accessible to JavaScript.",
      },
    ],
    note: "There is no universal answer that cookies are always secure. A common approach is to keep refresh tokens in HttpOnly, Secure cookies and carefully manage access tokens and CSRF protections.",
  },

  // QUESTION 20
  {
    id: "jwt-auth-middleware",
    number: "20",
    title:
      "How would you implement authentication and authorization middleware in Express.js using JWT?",
    description: [
      "We can implement authentication and authorization using two separate middleware functions.",
      "The authentication middleware reads the token from the request, verifies it using jwt.verify(), and attaches the verified user information to req.user.",
      "The authorization middleware checks the user's role or permissions before allowing access to a protected route.",
      "For example, an admin-only route should be accessible to users whose verified role is admin.",
    ],
    examples: [
      {
        id: "jwt-auth-middleware-code",
        number: "20.1",
        subtitle: "Authentication middleware",
        code: `const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Authentication required"
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};`,
        description:
          "This middleware verifies the token and attaches its verified payload to req.user.",
      },
      {
        id: "jwt-admin-middleware",
        number: "20.2",
        subtitle: "Authorization middleware",
        code: `const adminMiddleware = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Admin access required"
    });
  }

  next();
};`,
        description:
          "This middleware checks whether the authenticated user has the admin role.",
      },
      {
        id: "jwt-protected-route",
        number: "20.3",
        subtitle: "Using both middleware functions",
        code: `app.get(
  "/admin/dashboard",
  authMiddleware,
  adminMiddleware,
  (req, res) => {
    res.json({
      message: "Welcome Admin"
    });
  }
);`,
        description:
          "Authentication runs first. Authorization runs only after the token has been verified.",
      },
    ],
    note: "Never trust a role sent directly by the frontend. Use verified token claims and, where appropriate, check current user permissions against the database.",
  },

  // QUESTION 21
  {
    id: "middleware-execution-order",
    number: "21",
    title:
      "Why is middleware execution order important in Express.js? What could happen if authMiddleware is placed before express.json()?",
    description: [
      "Middleware execution order is important because Express executes middleware functions sequentially in the order they are registered.",
      "If a middleware depends on data or functionality provided by another middleware, the required middleware must execute first.",
      "For example, express.json() should be registered before middleware that reads req.body. Otherwise, req.body may be undefined when the authentication middleware tries to read credentials from the request body.",
    ],
    examples: [
      {
        id: "middleware-correct-order",
        number: "21.1",
        subtitle: "Correct middleware order",
        code: `app.use(express.json());

app.use(authMiddleware);

app.use("/api/students", studentRoutes);`,
        description:
          "The JSON parser runs before middleware or routes that may need req.body.",
      },
      {
        id: "middleware-wrong-order",
        number: "21.2",
        subtitle: "Incorrect middleware order",
        code: `app.use(authMiddleware);

app.use(express.json());

app.use("/api/students", studentRoutes);`,
        description:
          "If authMiddleware expects parsed JSON data in req.body, it may not receive that data because the JSON parser has not run yet.",
      },
    ],
    tip: "Register required parsing and setup middleware before the middleware and routes that depend on them.",
  },

  // QUESTION 22
  {
    id: "express-json-vs-urlencoded",
    number: "22",
    title:
      "What is the difference between express.json() and express.urlencoded() in Express.js? Why do we use them?",
    description: [
      "express.json() is built-in Express middleware used to parse incoming requests with JSON payloads.",
      "express.urlencoded() parses incoming requests containing URL-encoded form data.",
      "Both middleware functions make parsed request data available through req.body.",
    ],
    table: {
      headers: ["express.json()", "express.urlencoded()"],
      rows: [
        ["Parses JSON request bodies", "Parses URL-encoded form bodies"],
        [
          "Commonly used with JSON APIs",
          "Commonly used with HTML form submissions",
        ],
        [
          "Content-Type: application/json",
          "Content-Type: application/x-www-form-urlencoded",
        ],
      ],
    },
    examples: [
      {
        id: "express-json-example",
        number: "22.1",
        subtitle: "Parsing JSON data",
        code: `app.use(express.json());

app.post("/students", (req, res) => {
  console.log(req.body);
  res.json(req.body);
});`,
        description: "Use this middleware when the client sends JSON data.",
      },
      {
        id: "express-urlencoded-example",
        number: "22.2",
        subtitle: "Parsing URL-encoded form data",
        code: `app.use(express.urlencoded({
  extended: true
}));

app.post("/login", (req, res) => {
  console.log(req.body);
  res.send("Form received");
});`,
        description:
          "Use this middleware to parse URL-encoded form submissions.",
      },
    ],
    note: "These parsers do not handle every kind of upload. For multipart/form-data file uploads, use a suitable middleware such as multer.",
  },

  // QUESTION 23
  {
    id: "request-validation",
    number: "23",
    title:
      "Why should we validate incoming request data in Express.js? How would you validate these fields before saving them to MongoDB?",
    description: [
      "Request validation ensures that incoming data follows the expected format and business rules before it is saved to the database.",
      "Validation helps prevent invalid data, missing fields, unexpected values and certain security issues.",
      "We can use libraries such as Zod, Joi or express-validator. Frontend validation improves user experience, but backend validation is necessary because clients can bypass frontend checks.",
    ],
    examples: [
      {
        id: "manual-validation",
        number: "23.1",
        subtitle: "Basic manual validation",
        code: `app.post("/students", async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "Name and email are required"
    });
  }

  const student = await Student.create({
    name,
    email
  });

  res.status(201).json({
    success: true,
    data: student
  });
});`,
        description:
          "This example checks required fields before creating a student.",
      },
      {
        id: "express-validator-example",
        number: "23.2",
        subtitle: "Validation using express-validator",
        code: `const { body, validationResult } =
  require("express-validator");

app.post(
  "/students",
  [
    body("name").trim().notEmpty(),
    body("email").isEmail()
  ],
  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array()
      });
    }

    next();
  },
  createStudent
);`,
        description:
          "express-validator checks the request fields before the controller creates the student.",
      },
    ],
    note: "Validate and sanitize incoming data on the backend. Database schema validation is also useful as an additional layer.",
  },

  // QUESTION 24
  {
    id: "http-status-codes",
    number: "24",
    title:
      "What is the difference between HTTP status codes 200, 201, 400, 401, 403, 404 and 500?",
    description: [
      "HTTP status codes indicate the result of an HTTP request. They help the client understand whether a request succeeded or why it failed.",
    ],
    table: {
      headers: ["Status code", "Meaning", "When to use"],
      rows: [
        ["200", "OK", "Request completed successfully"],
        ["201", "Created", "A new resource was created"],
        ["400", "Bad Request", "Request contains invalid data"],
        ["401", "Unauthorized", "Authentication is missing or invalid"],
        ["403", "Forbidden", "User is authenticated but lacks permission"],
        ["404", "Not Found", "Requested resource or route does not exist"],
        [
          "500",
          "Internal Server Error",
          "Unexpected server-side error occurred",
        ],
      ],
    },
    examples: [
      {
        id: "status-code-examples",
        number: "24.1",
        subtitle: "Sending common HTTP status codes",
        code: `res.status(200).json({
  message: "Request successful"
});

res.status(201).json({
  message: "Student created"
});

res.status(400).json({
  message: "Invalid request data"
});

res.status(401).json({
  message: "Please login"
});

res.status(403).json({
  message: "Access denied"
});

res.status(404).json({
  message: "Student not found"
});

res.status(500).json({
  message: "Internal server error"
});`,
        description:
          "Use the status code that accurately describes the result of the request.",
      },
    ],
    tip: "401 = Not authenticated. 403 = Authenticated but not allowed.",
  },

  // QUESTION 25
  {
    id: "rest-api",
    number: "25",
    title:
      "What is REST API? Explain its main principles and give an example of RESTful routes for managing students in a school ERP.",
    description: [
      "REST stands for Representational State Transfer. It is an architectural style used to build web services.",
      "REST APIs allow frontend and backend applications to communicate through HTTP methods such as GET, POST, PUT, PATCH and DELETE.",
      "REST APIs commonly exchange data in JSON format and follow principles such as client-server separation, stateless communication, a uniform interface and resource-based URLs.",
      "In a school ERP, students can be treated as a resource and accessed through routes such as /api/students.",
    ],
    table: {
      headers: ["HTTP method", "Endpoint", "Operation"],
      rows: [
        ["GET", "/api/students", "Get all students"],
        ["GET", "/api/students/:id", "Get one student"],
        ["POST", "/api/students", "Create a student"],
        ["PUT", "/api/students/:id", "Replace student data"],
        ["PATCH", "/api/students/:id", "Update selected student fields"],
        ["DELETE", "/api/students/:id", "Delete a student"],
      ],
    },
    examples: [
      {
        id: "restful-routes-example",
        number: "25.1",
        subtitle: "Student REST API routes",
        code: `router.get("/", getAllStudents);

router.get("/:id", getStudentById);

router.post("/", createStudent);

router.put("/:id", replaceStudent);

router.patch("/:id", updateStudent);

router.delete("/:id", deleteStudent);`,
        description:
          "These routes represent common CRUD operations on the students resource.",
      },
    ],
    note: "REST is an architectural style, not a specific library or programming language.",
  },

  // QUESTION 26
  {
    id: "not-found-vs-error-handler",
    number: "26",
    title:
      "What is the difference between a 404 route handler and centralized error-handling middleware?",
    description: [
      "A 404 route handler is used when no registered route matches the incoming request. It sends a Not Found response to the client.",
      "Centralized error-handling middleware handles errors passed through next(error) or thrown by supported asynchronous request handlers.",
      "A 404 response means the requested route or resource was not found. A 500 response generally indicates an unexpected server-side failure.",
    ],
    examples: [
      {
        id: "not-found-handler",
        number: "26.1",
        subtitle: "404 route handler",
        code: `app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});`,
        description:
          "Place this after all valid route registrations so it catches requests that did not match a route.",
      },
      {
        id: "centralized-error-handler-example",
        number: "26.2",
        subtitle: "Centralized error-handling middleware",
        code: `app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});`,
        description:
          "Place error-handling middleware after routes and the 404 handler.",
      },
    ],
    note: "A 404 handler does not replace error-handling middleware. They handle different situations.",
  },

  // QUESTION 27
  {
    id: "helmet-rate-limit",
    number: "27",
    title:
      "What are Helmet and express-rate-limit in Express.js? Why do we use them to secure REST APIs?",
    description: [
      "Helmet is an Express middleware package that improves application security by setting HTTP security headers.",
      "express-rate-limit is middleware used to limit the number of requests a client can make within a specified time window.",
      "These packages help improve API security. Helmet configures security-related headers, while rate limiting helps reduce abuse such as excessive repeated requests.",
    ],
    examples: [
      {
        id: "helmet-example",
        number: "27.1",
        subtitle: "Using Helmet",
        code: `const helmet = require("helmet");

app.use(helmet());`,
        description:
          "Helmet sets several HTTP security headers using sensible defaults.",
      },
      {
        id: "rate-limit-example",
        number: "27.2",
        subtitle: "Using express-rate-limit",
        code: `const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: "Too many requests. Try again later."
});

app.use("/api", limiter);`,
        description:
          "This example limits each client to 100 requests per 15-minute window, subject to the configured rate-limit store and client identification.",
      },
    ],
    note: "For production deployments behind a proxy, configure Express trust proxy and rate-limit client identification correctly. Rate limiting alone does not prevent every denial-of-service attack.",
  },

  // QUESTION 28
  {
    id: "router-vs-app-routes",
    number: "28",
    title:
      "Why should we use express.Router() instead of writing all API routes directly inside app.js? Explain with a practical example.",
    description: [
      "express.Router() allows us to create modular and mountable route handlers.",
      "Instead of defining all API routes inside app.js, we can separate routes into different files such as studentRoutes, teacherRoutes and feeRoutes.",
      "This improves code readability, maintainability and scalability, and supports the DRY principle by allowing reusable route-level middleware.",
    ],
    examples: [
      {
        id: "student-router-file",
        number: "28.1",
        subtitle: "routes/studentRoutes.js",
        code: `const express = require("express");
const router = express.Router();

const {
  getAllStudents,
  createStudent,
  getStudentById
} = require("../controllers/studentController");

router.get("/", getAllStudents);
router.post("/", createStudent);
router.get("/:id", getStudentById);

module.exports = router;`,
        description: "This file contains student-related route definitions.",
      },
      {
        id: "mount-student-router",
        number: "28.2",
        subtitle: "Mounting the student router in app.js",
        code: `const express = require("express");
const app = express();

const studentRoutes = require("./routes/studentRoutes");

app.use(express.json());

app.use("/api/students", studentRoutes);

module.exports = app;`,
        description:
          "All student routes are mounted under the /api/students path.",
      },
    ],
    tip: "Keep route definitions in routes, business logic in controllers, and database structure in models.",
  },

  // QUESTION 29
  {
    id: "mongoose-connection",
    number: "29",
    title:
      "How do you connect an Express.js application to MongoDB using Mongoose? Explain the steps and why we use Mongoose instead of the native MongoDB driver.",
    description: [
      "Mongoose is an ODM (Object Data Modeling) library for MongoDB and Node.js.",
      "We use mongoose.connect() with the MongoDB connection URI to connect our Express application to the database.",
      "Mongoose provides schemas, models, validation, middleware and convenient database operations, making application development easier compared with using the native MongoDB driver directly.",
    ],
    examples: [
      {
        id: "mongoose-connection-file",
        number: "29.1",
        subtitle: "Connecting to MongoDB",
        code: `const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;`,
        description:
          "This function connects the application to MongoDB using the connection URI stored in the environment variables.",
      },
      {
        id: "mongoose-server-setup",
        number: "29.2",
        subtitle: "Calling the database connection before starting the server",
        code: `require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

app.use(express.json());

const startServer = async () => {
  await connectDB();

  app.listen(process.env.PORT || 5000, () => {
    console.log("Server started");
  });
};

startServer();`,
        description:
          "The server starts listening only after the database connection succeeds.",
      },
      {
        id: "mongoose-schema-model",
        number: "29.3",
        subtitle: "Creating a Student schema and model",
        code: `const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  class: {
    type: String,
    required: true
  }
});

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;`,
        description:
          "A schema defines the structure and validation rules for student documents. A model provides methods to interact with the collection.",
      },
    ],
    table: {
      headers: ["Mongoose", "Native MongoDB driver"],
      rows: [
        ["ODM library", "Official MongoDB Node.js driver"],
        [
          "Provides schemas and models",
          "Works directly with collections and documents",
        ],
        [
          "Provides schema-based validation",
          "Validation must be handled separately or through application logic",
        ],
        [
          "Provides Mongoose middleware",
          "Does not provide Mongoose-style middleware",
        ],
      ],
    },
    note: "Mongoose is optional. You can also connect to MongoDB using the native MongoDB Node.js driver.",
  },

  // QUESTION 30
  {
    id: "mvc-architecture",
    number: "30",
    title:
      "What is MVC architecture in an Express.js application? Explain the role of Model, View, and Controller using your school ERP project as an example.",
    description: [
      "MVC stands for Model-View-Controller. It is an architectural pattern that separates an application's responsibilities into different parts.",
      "Model manages data and database operations. In a MongoDB application, Mongoose models define document structure and interact with the database.",
      "View is responsible for presenting information to the user. In a MERN application using React as the frontend, React components commonly handle the UI, while Express serves API responses.",
      "Controller handles the application logic, receives requests, interacts with models and sends responses.",
      "In a REST API project, routes are commonly kept in a separate routes folder to map endpoints to controller functions.",
    ],
    table: {
      headers: ["Part", "Responsibility", "School ERP example"],
      rows: [
        [
          "Model",
          "Database structure and operations",
          "Student.js, Teacher.js",
        ],
        ["View", "User interface and presentation", "React student dashboard"],
        [
          "Controller",
          "Request handling and business logic",
          "studentController.js",
        ],
        [
          "Routes",
          "Maps endpoints to controller functions",
          "studentRoutes.js",
        ],
      ],
    },
    examples: [
      {
        id: "mvc-folder-structure",
        number: "30.1",
        subtitle: "Example folder structure",
        code: `backend/
  config/
    db.js
  models/
    Student.js
    Teacher.js
  controllers/
    studentController.js
    teacherController.js
  routes/
    studentRoutes.js
    teacherRoutes.js
  middleware/
    authMiddleware.js
  app.js
  server.js`,
        description:
          "This structure separates database models, controllers, routes, configuration and middleware.",
      },
      {
        id: "mvc-controller-example",
        number: "30.2",
        subtitle: "Student controller example",
        code: `const Student = require("../models/Student");

const getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find();

    res.status(200).json({
      success: true,
      data: students
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllStudents };`,
        description:
          "The controller handles the request, retrieves students using the model and sends the response.",
      },
    ],
    note: "In a MERN REST API, React commonly serves as the frontend view, while Express routes and controllers handle backend requests.",
  },

  // QUESTION 31
  {
    id: "student-management-practical",
    number: "31",
    title:
      "Final Express Practical Question: How would you build a Student Management API for a school ERP?",
    description: [
      "You are building a Student Management API for your school ERP. You need to implement the following operations:",
      "1. Create a student.",
      "2. Get all students.",
      "3. Get a student by ID.",
      "4. Update student information.",
      "5. Delete a student.",
      "To organize this API, first connect the application to MongoDB using Mongoose. Then create a Student model, write controller functions for CRUD operations, define routes using express.Router(), and register the required middleware in the Express application.",
      "The route receives the request, the controller handles the application logic, and the Mongoose model performs database operations.",
    ],
    examples: [
      {
        id: "student-model-practical",
        number: "31.1",
        subtitle: "Step 1 — Create the Student model",
        code: `const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  class: {
    type: String,
    required: true
  },
  section: {
    type: String,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);`,
        description:
          "The Student model defines the structure of student documents stored in MongoDB.",
      },
      {
        id: "student-controller-practical",
        number: "31.2",
        subtitle: "Step 2 — Create CRUD controller functions",
        code: `const Student = require("../models/Student");

// Create student
const createStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body);

    res.status(201).json({
      success: true,
      data: student
    });
  } catch (error) {
    next(error);
  }
};

// Get all students
const getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find();

    res.status(200).json({
      success: true,
      data: students
    });
  } catch (error) {
    next(error);
  }
};

// Get student by ID
const getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    next(error);
  }
};

// Update student
const updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    next(error);
  }
};

// Delete student
const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent
};`,
        description:
          "The controller contains the five CRUD operations. Each function uses the Student model to perform database operations.",
      },
      {
        id: "student-routes-practical",
        number: "31.3",
        subtitle: "Step 3 — Create student routes",
        code: `const express = require("express");
const router = express.Router();

const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent
} = require("../controllers/studentController");

router.post("/", createStudent);
router.get("/", getAllStudents);
router.get("/:id", getStudentById);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

module.exports = router;`,
        description:
          "The router maps HTTP methods and URL paths to the appropriate controller functions.",
      },
      {
        id: "student-app-practical",
        number: "31.4",
        subtitle: "Step 4 — Register routes and middleware",
        code: `const express = require("express");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(express.json());

app.use("/api/students", studentRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

module.exports = app;`,
        description:
          "The application parses JSON, mounts student routes, handles unmatched routes and centralizes errors.",
      },
      {
        id: "student-server-practical",
        number: "31.5",
        subtitle: "Step 5 — Connect MongoDB and start the server",
        code: `require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log("Server running on port " + PORT);
    });
  } catch (error) {
    console.error("Unable to start server:", error.message);
    process.exit(1);
  }
};

startServer();`,
        description:
          "The database connection is established before the Express server starts accepting requests.",
      },
    ],
    table: {
      headers: ["Method", "Endpoint", "Controller function"],
      rows: [
        ["POST", "/api/students", "createStudent"],
        ["GET", "/api/students", "getAllStudents"],
        ["GET", "/api/students/:id", "getStudentById"],
        ["PUT", "/api/students/:id", "updateStudent"],
        ["DELETE", "/api/students/:id", "deleteStudent"],
      ],
    },
    note: "For a production application, also add request validation, authentication, authorization, pagination, safe error handling and protection against mass assignment. The example demonstrates the overall CRUD structure.",
  },
];

export default expressArrQuestions;
