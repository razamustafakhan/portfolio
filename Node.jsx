import React from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./InterviewTheme.css";

const Code=({children})=><pre className="ip-code"><code>{children.trim()}</code></pre>;
const Table=({headers,rows})=><div className="ip-table-wrap"><table><thead><tr>{headers.map(x=><th key={x}>{x}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((x,j)=><td key={j}>{x}</td>)}</tr>)}</tbody></table></div>;
const Q=({n,title,children})=><section className="ip-section" id={`node-${n}`}><h2><span className="ip-number">{String(n).padStart(2,"0")}</span>{title}</h2>{children}</section>;

export default function NodeJS(){
const topics=["Node.js overview","Main features","Node vs browser JS","Event Loop","Blocking vs non-blocking","Sync vs async","Modules","CommonJS vs ES Modules","npm & package.json","Callbacks, Promises, async/await","EventEmitter","Streams","Buffer","process object","HTTP server"];
return <div className="interview-page"><Navbar/>
<header className="ip-hero"><div className="ip-hero-inner"><span className="ip-tag">BACKEND DEVELOPMENT • INTERVIEW PREPARATION</span><h1>Node.js Interview Preparation</h1><p>Runtime fundamentals, asynchronous JavaScript and practical server examples</p></div></header>
<main className="ip-container"><div className="ip-overview">
<div className="ip-overview-card"><span>Study guide</span><strong>Node.js</strong></div><div className="ip-overview-card"><span>Important questions</span><strong>15 Questions</strong></div><div className="ip-overview-card"><span>Focus areas</span><strong>Event Loop • Async • APIs</strong></div></div>
<div className="ip-layout"><aside className="ip-sidebar"><h3>On this page</h3><nav>{topics.map((t,i)=><a key={t} href={`#node-${i+1}`}>{String(i+1).padStart(2,"0")} · {t}</a>)}</nav></aside>
<div className="ip-content">
<Q n={1} title="What is Node.js?"><p><strong>Node.js</strong> is an open-source, cross-platform JavaScript runtime environment that runs JavaScript outside a web browser. It uses the V8 JavaScript engine and provides APIs for server-side and general-purpose development.</p><div className="ip-highlight"><strong>Interview answer:</strong><p>Node.js allows us to use JavaScript on the server and build network applications, APIs, command-line tools and other applications.</p></div><p>Node.js is not a programming language and it is not a JavaScript framework.</p></Q>
<Q n={2} title="What are the main features of Node.js?"><ul><li><strong>Asynchronous I/O:</strong> Supports non-blocking operations.</li><li><strong>Event-driven:</strong> Uses events and callbacks to coordinate work.</li><li><strong>V8 engine:</strong> Executes JavaScript.</li><li><strong>Cross-platform:</strong> Runs on major operating systems.</li><li><strong>Package ecosystem:</strong> npm provides a large collection of packages.</li><li><strong>Scalable networking:</strong> Well suited to many I/O-intensive workloads.</li></ul><div className="ip-tip"><strong>Important:</strong><p>Node.js is often a good fit for I/O-heavy applications. CPU-intensive work needs care so it does not block the event loop.</p></div></Q>
<Q n={3} title="What is the difference between Node.js and JavaScript in the browser?"><Table headers={["Browser JavaScript","Node.js"]} rows={[["Runs in a browser environment","Runs in the Node.js runtime"],["Can access browser APIs such as DOM","Provides runtime APIs such as fs and process"],["Often interacts with web page UI","Often builds servers, tools and scripts"],["Uses browser-provided environment","Uses Node.js-provided environment"]]}/><p>Both execute JavaScript, but the available APIs and runtime environment are different.</p></Q>
<Q n={4} title="What is the Event Loop in Node.js?"><p>The <strong>Event Loop</strong> is part of Node.js's mechanism for coordinating asynchronous callbacks and other scheduled work. It allows Node.js to handle I/O operations without blocking JavaScript execution while those operations are pending.</p><div className="ip-subtitle">High-level event loop phases</div><ul><li>Timers</li><li>Pending callbacks</li><li>Idle, prepare (internal)</li><li>Poll</li><li>Check</li><li>Close callbacks</li></ul><div className="ip-highlight"><strong>Remember:</strong><p>The event loop does not make JavaScript execute multiple lines of JavaScript simultaneously on the main thread. It coordinates when callbacks are processed.</p></div></Q>
<Q n={5} title="What is the difference between Blocking and Non-blocking I/O?"><p><strong>Blocking I/O</strong> holds up the executing thread until an operation completes. <strong>Non-blocking I/O</strong> allows the program to continue while the operation is handled asynchronously.</p><Code>{`const fs = require("node:fs");

// Synchronous: blocks until the read completes
const text = fs.readFileSync("notes.txt", "utf8");
console.log(text);

// Asynchronous: callback runs when read completes
fs.readFile("notes.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});

console.log("This can run before the async callback");`}</Code></Q>
<Q n={6} title="What is the difference between Synchronous and Asynchronous programming?"><Table headers={["Synchronous","Asynchronous"]} rows={[["Operations run in sequence and wait for completion","Program can continue while an operation is pending"],["Can block execution","Often avoids blocking during I/O"],["Straightforward flow for small tasks","Useful for network, file and database I/O"]]}/><p>Asynchronous code is commonly written using callbacks, Promises or <code>async/await</code>.</p></Q>
<Q n={7} title="What are Modules in Node.js?"><p>A module is a reusable unit of code. Node.js provides built-in modules, and developers can create local modules or install third-party packages.</p><div className="ip-subtitle">Types of modules</div><ul><li><strong>Core modules:</strong> Built into Node.js, such as <code>fs</code>, <code>http</code>, <code>path</code> and <code>os</code>.</li><li><strong>Local modules:</strong> Files created within your project.</li><li><strong>Third-party modules:</strong> Packages installed from npm.</li></ul><Code>{`// math.js
function add(a, b) {
  return a + b;
}
module.exports = { add };

// app.js
const { add } = require("./math");
console.log(add(5, 3)); // 8`}</Code></Q>
<Q n={8} title="What is the difference between CommonJS and ES Modules?"><Table headers={["CommonJS","ES Modules"]} rows={[["Uses require() to import","Uses import to import"],["Uses module.exports / exports","Uses export / export default"],["Traditional Node.js module system","JavaScript standard module system"],["const fs = require('node:fs')","import fs from 'node:fs'"]]}/><Code>{`// CommonJS
const path = require("node:path");
module.exports = path;

// ES Modules
import path from "node:path";
export default path;`}</Code><p>Node.js supports both systems. Project configuration and file extensions determine how files are interpreted.</p></Q>
<Q n={9} title="What are npm and package.json?"><p><strong>npm</strong> is the default package manager commonly distributed with Node.js. It helps install dependencies and run project scripts.</p><p><strong>package.json</strong> stores project metadata, scripts and dependency declarations.</p><Code>{`npm init -y
npm install express
npm install --save-dev nodemon

// Example package.json scripts
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}`}</Code><div className="ip-tip"><strong>Know the difference:</strong><p><code>dependencies</code> are packages required by the application; <code>devDependencies</code> are packages used during development or tooling.</p></div></Q>
<Q n={10} title="What are Callbacks, Promises and async/await?"><p>These are common ways to handle asynchronous operations in JavaScript.</p><div className="ip-subtitle">Callback</div><Code>{`fs.readFile("file.txt", "utf8", (err, data) => {
  if (err) return console.error(err);
  console.log(data);
});`}</Code><div className="ip-subtitle">Promise</div><Code>{`fetchData()
  .then(result => console.log(result))
  .catch(error => console.error(error));`}</Code><div className="ip-subtitle">async/await</div><Code>{`async function loadData() {
  try {
    const result = await fetchData();
    console.log(result);
  } catch (error) {
    console.error(error);
  }
}`}</Code><p>A Promise represents the eventual completion or failure of an asynchronous operation. <code>async/await</code> provides syntax for working with Promises.</p></Q>
<Q n={11} title="What is EventEmitter in Node.js?"><p><code>EventEmitter</code> is a class in Node.js's <code>events</code> module. It lets objects emit named events and register listener functions for those events.</p><Code>{`const EventEmitter = require("node:events");
const emitter = new EventEmitter();

emitter.on("message", text => {
  console.log("Received:", text);
});

emitter.emit("message", "Hello Node.js");`}</Code></Q>
<Q n={12} title="What are Streams in Node.js?"><p>Streams process data piece by piece instead of requiring the entire data set to be loaded into memory at once. They are useful for large files and continuous data.</p><Table headers={["Type","Purpose"]} rows={[["Readable","Read data"],["Writable","Write data"],["Duplex","Read and write data"],["Transform","Modify data while reading and writing"]]}/><Code>{`const fs = require("node:fs");
const readStream = fs.createReadStream("input.txt", "utf8");

readStream.on("data", chunk => {
  console.log("Chunk:", chunk);
});
readStream.on("end", () => {
  console.log("Reading complete");
});`}</Code></Q>
<Q n={13} title="What is a Buffer in Node.js?"><p>A <strong>Buffer</strong> is used to work with binary data directly. It is useful when handling files, network packets and streams.</p><Code>{`const buffer = Buffer.from("Hello");

console.log(buffer);
console.log(buffer.toString()); // Hello
console.log(buffer.length);`}</Code><p>Buffers represent raw bytes; they are not the same as JavaScript strings.</p></Q>
<Q n={14} title="What is the process object in Node.js?"><p>The global <code>process</code> object provides information about and control over the current Node.js process.</p><div className="ip-subtitle">Common properties and methods</div><ul><li><code>process.argv</code> — command-line arguments.</li><li><code>process.env</code> — environment variables.</li><li><code>process.cwd()</code> — current working directory.</li><li><code>process.exit()</code> — exits the process.</li><li><code>process.pid</code> — process ID.</li></ul><Code>{`console.log("Process ID:", process.pid);
console.log("Current folder:", process.cwd());
console.log("Environment:", process.env.NODE_ENV);`}</Code></Q>
<Q n={15} title="How do you create a basic HTTP server in Node.js?"><p>Node.js includes the built-in <code>http</code> module, which can create an HTTP server without an additional framework.</p><Code>{`const http = require("node:http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain"
  });
  res.end("Hello from Node.js server!");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});`}</Code><div className="ip-tip"><strong>Interview point:</strong><p>Express.js builds on Node.js capabilities and provides convenient routing and middleware abstractions. The built-in <code>http</code> module is still available underneath.</p></div></Q>
</div></div>
<div className="ip-bottom"><span>NODE.JS REVISION COMPLETE</span><h2>Understand the Runtime • Master Async • Build APIs 🚀</h2><p>Practice the code snippets and explain the event loop clearly.</p></div></main><Footer/></div>;
}
