import React from "react";

import "../interviewtheme.css";
import Navbar from "../../../components/navbar/Navbar";
import Footer from "../../../components/footer/Footer";

const Code = ({ children }) => (
  <pre className="ip-code">
    <code>{children.trim()}</code>
  </pre>
);
const Table = ({ headers, rows }) => (
  <div className="ip-table-wrap">
    <table>
      <thead>
        <tr>
          {headers.map((x) => (
            <th key={x}>{x}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((x, j) => (
              <td key={j}>{x}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
const Q = ({ n, title, children }) => (
  <section className="ip-section" id={`express-${n}`}>
    <h2>
      <span className="ip-number">{String(n).padStart(2, "0")}</span>
      {title}
    </h2>
    {children}
  </section>
);

export default function ExpressPage() {
  const topics = [
    "Express.js overview",
    "Node.js vs Express.js",
    "Middleware",
    "Middleware types",
    "app.use() vs app.get()",
    "HTTP methods",
    "Request & Response",
    "params, query & body",
  ];
  return (
    <div className="interview-page">
      <Navbar />
      <header className="ip-hero">
        <div className="ip-hero-inner">
          <span className="ip-tag">
            BACKEND DEVELOPMENT • INTERVIEW PREPARATION
          </span>
          <h1>Express.js Interview Preparation</h1>
          <p>Core concepts, practical examples and interview-ready answers</p>
        </div>
      </header>
      <main className="ip-container">
        <div className="ip-overview">
          <div className="ip-overview-card">
            <span>Study guide</span>
            <strong>Express.js</strong>
          </div>
          <div className="ip-overview-card">
            <span>Important questions</span>
            <strong>8 Questions</strong>
          </div>
          <div className="ip-overview-card">
            <span>Focus areas</span>
            <strong>Routing • Middleware • APIs</strong>
          </div>
        </div>
        <div className="ip-layout">
          <aside className="ip-sidebar">
            <h3>On this page</h3>
            <nav>
              {topics.map((t, i) => (
                <a key={t} href={`#express-${i + 1}`}>
                  {String(i + 1).padStart(2, "0")} · {t}
                </a>
              ))}
            </nav>
          </aside>
          <div className="ip-content">
            <Q
              n={1}
              title="What is Express.js, and why do we use it with Node.js?"
            >
              <p>
                <strong>Express.js</strong> is a fast, minimal and flexible web
                application framework built on top of Node.js. It simplifies
                backend development by providing features such as:
              </p>
              <ul>
                <li>Routing</li>
                <li>Middleware</li>
                <li>HTTP request and response handling</li>
                <li>RESTful API creation</li>
                <li>Error handling</li>
              </ul>
              <div className="ip-highlight">
                <strong>Why do we use Express.js?</strong>
                <p>
                  Without Express.js, we can create an HTTP server using
                  Node.js's built-in HTTP module, but we need to handle many
                  things manually. Express makes this process easier, faster and
                  more organized.
                </p>
              </div>
            </Q>
            <Q
              n={2}
              title="What is the difference between Node.js and Express.js?"
            >
              <p>
                <strong>Node.js</strong> is a JavaScript runtime environment
                that allows JavaScript to execute outside the browser.
              </p>
              <p>
                <strong>Express.js</strong> is a backend web framework that runs
                on Node.js and simplifies server-side development.
              </p>
              <div className="ip-subtitle">Important concepts</div>
              <ul>
                <li>Node.js is not a programming language.</li>
                <li>Node.js executes JavaScript outside the browser.</li>
                <li>Node.js uses an event loop and non-blocking I/O.</li>
                <li>Express.js is not a frontend framework.</li>
                <li>Express.js is built on top of Node.js.</li>
              </ul>
              <div className="ip-subtitle">Interview comparison</div>
              <Table
                headers={["Node.js", "Express.js"]}
                rows={[
                  [
                    "JavaScript runtime environment",
                    "Web application framework",
                  ],
                  ["Executes JavaScript outside browser", "Runs on Node.js"],
                  [
                    "Provides built-in HTTP module",
                    "Simplifies HTTP server development",
                  ],
                  [
                    "Requires more manual routing",
                    "Provides convenient routing",
                  ],
                  [
                    "Can create servers independently",
                    "Uses Node.js to create servers",
                  ],
                ]}
              />
              <div className="ip-tip">
                <strong>Why isn't Express.js a replacement for Node.js?</strong>
                <p>
                  Express.js depends on Node.js to execute JavaScript and access
                  server-side capabilities. Express.js extends Node.js; it does
                  not replace it.
                </p>
              </div>
            </Q>
            <Q n={3} title="What is Middleware in Express.js?">
              <p>
                Middleware in Express.js is a function that executes during the{" "}
                <strong>request-response cycle.</strong>
              </p>
              <p>It has access to three important parameters:</p>
              <ul>
                <li>
                  <strong>req:</strong> Request object
                </li>
                <li>
                  <strong>res:</strong> Response object
                </li>
                <li>
                  <strong>next():</strong> Passes control to the next middleware
                  function
                </li>
              </ul>
              <div className="ip-subtitle">Why do we use middleware?</div>
              <ul>
                <li>Authentication</li>
                <li>Authorization</li>
                <li>Request logging</li>
                <li>Data validation</li>
                <li>Parsing request bodies</li>
                <li>Error handling</li>
              </ul>
              <div className="ip-subtitle">Example</div>
              <Code>{`const middleware = (req, res, next) => {
  console.log("Middleware executed");
  next();
};

app.use(middleware);`}</Code>
            </Q>
            <Q
              n={4}
              title="How many types of middleware are available in Express.js?"
            >
              <p>Express.js has five main types of middleware.</p>
              <div className="ip-subtitle">1. Application-level middleware</div>
              <p>
                Middleware attached to an Express application using{" "}
                <code>app.use()</code> or <code>app.METHOD()</code>.
              </p>
              <Code>{`app.use((req, res, next) => {
  console.log("Application middleware");
  next();
});`}</Code>
              <div className="ip-subtitle">2. Router-level middleware</div>
              <p>Middleware attached to an Express router.</p>
              <Code>{`const router = express.Router();
router.use((req, res, next) => {
  console.log("Router middleware");
  next();
});`}</Code>
              <div className="ip-subtitle">3. Error-handling middleware</div>
              <p>
                Used to handle errors in Express applications. It has four
                parameters.
              </p>
              <Code>{`app.use((err, req, res, next) => {
  res.status(500).json({
    message: err.message
  });
});`}</Code>
              <div className="ip-subtitle">4. Built-in middleware</div>
              <p>Express provides built-in middleware functions.</p>
              <Code>{`app.use(express.json());
app.use(express.urlencoded({
  extended: true
}));
app.use(express.static("public"));`}</Code>
              <div className="ip-subtitle">5. Third-party middleware</div>
              <p>Middleware installed through npm.</p>
              <Table
                headers={["Package", "Purpose"]}
                rows={[
                  ["cors", "Handles Cross-Origin Resource Sharing"],
                  ["morgan", "HTTP request logging"],
                  ["cookie-parser", "Parses cookies"],
                ]}
              />
              <div className="ip-tip">
                <strong>Important interview distinction</strong>
                <p>
                  Authentication and authorization middleware are generally
                  custom application-level or router-level middleware, depending
                  on where you attach them.
                </p>
              </div>
              <Code>{`const authMiddleware = (req, res, next) => {
  // Verify user authentication
  next();
};

const adminMiddleware = (req, res, next) => {
  // Check admin permissions
  next();
};`}</Code>
            </Q>
            <Q
              n={5}
              title="What is the difference between app.use() and app.get()?"
            >
              <p>
                <code>app.use()</code> is used to register middleware functions
                and mount routers in an Express application.
              </p>
              <p>
                <code>app.get()</code> is used to define a route that handles
                incoming HTTP GET requests.
              </p>
              <Table
                headers={["app.use()", "app.get()"]}
                rows={[
                  ["Registers middleware", "Defines a GET route"],
                  [
                    "Can work across multiple HTTP methods",
                    "Specifically handles GET requests",
                  ],
                  ["Can mount routers", "Handles GET route requests"],
                ]}
              />
              <Code>{`// Middleware
app.use((req, res, next) => {
  console.log("Request received");
  next();
});

// GET route
app.get("/students", (req, res) => {
  res.send("Student List");
});`}</Code>
            </Q>
            <Q
              n={6}
              title="What are the differences between GET, POST, PUT, PATCH and DELETE?"
            >
              <p>These are commonly used HTTP methods in REST APIs.</p>
              <Table
                headers={["Method", "Purpose", "Example"]}
                rows={[
                  [<strong>GET</strong>, "Read data", "Get student details"],
                  [<strong>POST</strong>, "Create data", "Add new student"],
                  [
                    <strong>PUT</strong>,
                    "Replace a resource",
                    "Replace student details",
                  ],
                  [
                    <strong>PATCH</strong>,
                    "Partially update data",
                    "Change phone number",
                  ],
                  [<strong>DELETE</strong>, "Delete data", "Remove student"],
                ]}
              />
              <div className="ip-highlight">
                <strong>Remember:</strong>
                <p>
                  GET = Read | POST = Create | PUT = Replace | PATCH = Update
                  partially | DELETE = Remove
                </p>
              </div>
            </Q>
            <Q n={7} title="What are Request and Response Objects?">
              <div className="ip-subtitle">1. What is req?</div>
              <p>
                <code>req</code> stands for Request Object. It contains
                information about the incoming HTTP request, such as:
              </p>
              <ul>
                <li>Request body</li>
                <li>URL parameters</li>
                <li>Query parameters</li>
                <li>Headers</li>
                <li>HTTP method</li>
              </ul>
              <div className="ip-subtitle">2. What is res?</div>
              <p>
                <code>res</code> stands for Response Object. It provides methods
                to send responses back to the client.
              </p>
              <Code>{`res.send("Success");

res.json({
  message: "Success"
});

res.status(201).json({
  message: "Student created"
});`}</Code>
            </Q>
            <Q
              n={8}
              title="What is the difference between params, query and body?"
            >
              <p>
                These three concepts are extremely important for Express.js
                interviews.
              </p>
              <div className="ip-subtitle">A. req.params — URL Parameters</div>
              <p>Used to get dynamic values from the URL.</p>
              <p>
                <strong>Example URL:</strong> <code>GET /students/101</code>
              </p>
              <Code>{`app.get("/students/:id", (req, res) => {
  console.log(req.params.id);
});`}</Code>
              <div className="ip-highlight">
                <strong>Output:</strong>
                <p>101</p>
              </div>
              <div className="ip-subtitle">B. req.query — Query Parameters</div>
              <p>Used for filtering, searching, sorting and pagination.</p>
              <p>
                <strong>Example URL:</strong>{" "}
                <code>GET /students?class=10&amp;section=A</code>
              </p>
              <Code>{`app.get("/students", (req, res) => {
  console.log(req.query.class);
  console.log(req.query.section);
});`}</Code>
              <div className="ip-highlight">
                <strong>Output:</strong>
                <p>10, A</p>
              </div>
              <div className="ip-subtitle">C. req.body — Request Body</div>
              <p>
                Used to access data sent by the client in the request body,
                commonly with POST, PUT and PATCH.
              </p>
              <Code>{`// Parse incoming JSON
app.use(express.json());

app.post("/students", (req, res) => {
  console.log(req.body);
  res.status(201).json({
    message: "Student created"
  });
});`}</Code>
              <p>
                <strong>Example JSON payload:</strong>
              </p>
              <Code>{`{
  "name": "Rahul",
  "class": "10",
  "section": "A"
}`}</Code>
              <div className="ip-subtitle">Quick comparison</div>
              <Table
                headers={["Property", "Purpose", "Example"]}
                rows={[
                  ["req.params", "Dynamic URL values", "/students/101"],
                  ["req.query", "Filtering and searching", "?class=10"],
                  ["req.body", "Client-submitted data", "JSON student data"],
                ]}
              />
              <div className="ip-tip">
                <strong>Interview tip:</strong>
                <p>
                  Remember params, query and body as three different ways of
                  receiving data from a client.
                </p>
              </div>
            </Q>
          </div>
        </div>
        <div className="ip-bottom">
          <span>EXPRESS.JS REVISION COMPLETE</span>
          <h2>Learn • Practice • Build • Succeed 🚀</h2>
          <p>
            Review all eight questions and practice writing the examples
            yourself.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
