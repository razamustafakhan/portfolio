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
  <section className="ip-section" id={`javascript-${n}`}>
    <h2>
      <span className="ip-number">{String(n).padStart(2, "0")}</span>
      {title}
    </h2>
    {children}
  </section>
);

export default function JavaScriptPage() {
  const topics = [
    "What is JavaScript?",
    "What are JavaScript data types?",
    "Difference between var, let and const?",
    "What is hoisting?",
    "What is the temporal dead zone?",
    "Difference between == and ===?",
    "What are truthy and falsy values?",
    "Difference between null and undefined?",
    "What is NaN?",
    "What is type coercion?",
    "What is scope?",
    "What is a closure?",
    "What is lexical scope?",
    "What is the this keyword?",
    "Arrow function vs regular function?",
    "What are call, apply and bind?",
    "What is a callback function?",
    "What is a higher-order function?",
    "What do map, filter and reduce do?",
    "forEach vs map?",
    "What is destructuring?",
    "Spread vs rest operator?",
    "What is optional chaining?",
    "What is nullish coalescing?",
    "What is the event loop?",
    "What is the call stack?",
    "Microtasks vs macrotasks?",
    "What is a Promise?",
    "What is async/await?",
    "Promise.all vs allSettled?",
    "What is promise chaining?",
    "What is error handling in JavaScript?",
    "What is the DOM?",
    "What is event bubbling?",
    "What is event delegation?",
    "localStorage vs sessionStorage vs cookies?",
    "What is JSON?",
    "What are prototypes?",
    "What is prototypal inheritance?",
    "What are classes in JavaScript?",
    "What is the difference between shallow and deep copy?",
    "What is immutability?",
    "What are modules?",
    "What is debouncing?",
    "What is throttling?",
    "What is the difference between synchronous and asynchronous code?",
    "What is the difference between setTimeout and setInterval?",
    "What is a memory leak?",
    "What is strict mode?",
    "What is the difference between == null and === null?",
    "What is a generator function?",
    "What is an iterator?",
    "What is BigInt?",
    "What is Symbol?",
    "What is the difference between Object.freeze and const?",
    "How do you remove duplicates from an array?",
    "How do you reverse a string?",
    "How do you check if a value is an array?",
    "What is the difference between slice and splice?",
    "What is the difference between find and filter?",
    "What is the difference between some and every?",
    "How do you handle fetch errors?",
    "What is CORS in browser JavaScript?",
    "What is XSS?",
    "What is the difference between JSON.parse and eval?",
  ];
  return (
    <div className="interview-page">
      <Navbar />
      <header className="ip-hero">
        <div className="ip-hero-inner">
          <span className="ip-tag">CORE LANGUAGE • INTERVIEW PREPARATION</span>
          <h1>JavaScript Interview Preparation</h1>
          <p>
            Fundamentals, functions, asynchronous JavaScript, browser APIs and
            coding concepts
          </p>
        </div>
      </header>
      <main className="ip-container">
        <div className="ip-overview">
          <div className="ip-overview-card">
            <span>Study guide</span>
            <strong>JavaScript</strong>
          </div>
          <div className="ip-overview-card">
            <span>Important questions</span>
            <strong>65 Questions</strong>
          </div>
          <div className="ip-overview-card">
            <span>Focus areas</span>
            <strong>Core JS • Async • DOM</strong>
          </div>
        </div>
        <div className="ip-layout">
          <aside className="ip-sidebar">
            <h3>On this page</h3>
            <nav>
              {topics.map((t, i) => (
                <a key={t} href={`#javascript-${i + 1}`}>
                  {String(i + 1).padStart(2, "0")} · {t}
                </a>
              ))}
            </nav>
          </aside>
          <div className="ip-content">
            <Q n={1} title="What is JavaScript?">
              <p>
                JavaScript is a high-level, dynamic, prototype-based programming
                language used in browsers and runtimes such as Node.js.
              </p>
              <div className="ip-tip">
                <strong>Interview answer:</strong>
                <p>
                  Give a short definition first, then add a practical example
                  and explain when you would use it.
                </p>
              </div>
            </Q>
            <Q n={2} title="What are JavaScript data types?">
              <p>
                Primitive: string, number, bigint, boolean, undefined, symbol
                and null. Objects are non-primitive values.
              </p>
            </Q>
            <Q n={3} title="Difference between var, let and const?">
              <p>
                var is function-scoped; let and const are block-scoped. const
                prevents reassignment, not mutation of an object.
              </p>
              <Code>{`var score = 10;
let name = "Asha";
const course = "JavaScript";`}</Code>
            </Q>
            <Q n={4} title="What is hoisting?">
              <p>
                Declarations are processed before execution; function
                declarations are available, while let/const remain in the
                temporal dead zone until initialized.
              </p>
            </Q>
            <Q n={5} title="What is the temporal dead zone?">
              <p>
                The period from entering a scope until a let/const declaration
                is initialized; accessing it throws ReferenceError.
              </p>
            </Q>
            <Q n={6} title="Difference between == and ===?">
              <p>
                == allows type coercion; === compares without coercing types.
                Prefer strict equality for predictable comparisons.
              </p>
            </Q>
            <Q n={7} title="What are truthy and falsy values?">
              <p>
                Falsy: false, 0, -0, 0n, empty string, null, undefined and NaN.
                Most other values are truthy, including [] and {}.
              </p>
            </Q>
            <Q n={8} title="Difference between null and undefined?">
              <p>
                undefined commonly means a value is absent or unassigned; null
                is an intentional empty value.
              </p>
            </Q>
            <Q n={9} title="What is NaN?">
              <p>
                NaN means Not-a-Number, is a number value, and is the only value
                unequal to itself. Use Number.isNaN().
              </p>
            </Q>
            <Q n={10} title="What is type coercion?">
              <p>
                Automatic or explicit conversion between types, such as '5' + 1
                becoming '51' while '5' - 1 becomes 4.
              </p>
            </Q>
            <Q n={11} title="What is scope?">
              <p>
                Scope determines where identifiers can be accessed. JavaScript
                has global, function and block scopes, with lexical lookup.
              </p>
            </Q>
            <Q n={12} title="What is a closure?">
              <p>
                A function retains access to variables from its lexical outer
                scope even after that outer function has returned.
              </p>
              <Code>{`function makeCounter() {
  let count = 0;
  return function () {
    return ++count;
  };
}
const counter = makeCounter();
console.log(counter()); // 1`}</Code>
            </Q>
            <Q n={13} title="What is lexical scope?">
              <p>
                A function's access to variables is determined by where it is
                written in the source code.
              </p>
            </Q>
            <Q n={14} title="What is the this keyword?">
              <p>
                this depends on how a function is called; method calls use the
                receiver, while arrow functions capture this lexically.
              </p>
            </Q>
            <Q n={15} title="Arrow function vs regular function?">
              <p>
                Arrow functions have lexical this and no own arguments or
                constructor behavior; regular functions have their own this
                based on invocation.
              </p>
            </Q>
            <Q n={16} title="What are call, apply and bind?">
              <p>
                call invokes with arguments; apply invokes with an argument
                array; bind returns a new function with this and optional
                arguments preset.
              </p>
            </Q>
            <Q n={17} title="What is a callback function?">
              <p>
                A function passed to another function to be invoked later, often
                after an operation completes or an event occurs.
              </p>
            </Q>
            <Q n={18} title="What is a higher-order function?">
              <p>
                A function that accepts another function, returns a function, or
                both. Examples include map, filter and reduce.
              </p>
            </Q>
            <Q n={19} title="What do map, filter and reduce do?">
              <p>
                map transforms each item; filter keeps matching items; reduce
                combines items into one accumulated result.
              </p>
              <Code>{`const numbers = [1, 2, 3, 4];
const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);
const total = numbers.reduce((sum, n) => sum + n, 0);`}</Code>
            </Q>
            <Q n={20} title="forEach vs map?">
              <p>
                forEach runs a callback for side effects and returns undefined;
                map creates and returns a new transformed array.
              </p>
            </Q>
            <Q n={21} title="What is destructuring?">
              <p>
                Syntax to unpack array elements or object properties into
                variables, e.g. const {name} = user.
              </p>
            </Q>
            <Q n={22} title="Spread vs rest operator?">
              <p>
                Spread expands iterable/object values; rest collects remaining
                arguments or properties into an array/object.
              </p>
            </Q>
            <Q n={23} title="What is optional chaining?">
              <p>
                ?. safely accesses a property or calls a method, returning
                undefined if the value before it is nullish.
              </p>
            </Q>
            <Q n={24} title="What is nullish coalescing?">
              <p>
                ?? uses the right-hand value only when the left side is null or
                undefined, unlike || which checks all falsy values.
              </p>
            </Q>
            <Q n={25} title="What is the event loop?">
              <p>
                The event loop coordinates synchronous execution with queued
                callbacks and jobs so asynchronous work can be processed.
              </p>
            </Q>
            <Q n={26} title="What is the call stack?">
              <p>
                A LIFO structure tracking currently executing function calls.
              </p>
            </Q>
            <Q n={27} title="Microtasks vs macrotasks?">
              <p>
                Promise reactions and queueMicrotask use the microtask queue;
                timers and many host callbacks use task queues. Microtasks drain
                between tasks.
              </p>
            </Q>
            <Q n={28} title="What is a Promise?">
              <p>
                An object representing eventual fulfillment or rejection of an
                asynchronous operation; states are pending, fulfilled and
                rejected.
              </p>
              <Code>{`async function loadUsers() {
  try {
    const response = await fetch("/api/users");
    if (!response.ok) throw new Error("HTTP error");
    return await response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
}`}</Code>
            </Q>
            <Q n={29} title="What is async/await?">
              <p>
                Syntax built on Promises; async functions return Promises and
                await pauses that function until the awaited value settles.
              </p>
            </Q>
            <Q n={30} title="Promise.all vs allSettled?">
              <p>
                all rejects when any input rejects; allSettled waits for every
                input and reports each outcome.
              </p>
            </Q>
            <Q n={31} title="What is promise chaining?">
              <p>
                Each then returns a Promise, allowing values and errors to flow
                through a sequence of asynchronous steps.
              </p>
            </Q>
            <Q n={32} title="What is error handling in JavaScript?">
              <p>
                Use try/catch/finally for synchronous and awaited errors, .catch
                for Promise chains, and validate inputs at boundaries.
              </p>
            </Q>
            <Q n={33} title="What is the DOM?">
              <p>
                The Document Object Model is a tree-like API representing a
                document that JavaScript can read and update.
              </p>
            </Q>
            <Q n={34} title="What is event bubbling?">
              <p>
                An event propagates from the target element upward through its
                ancestors unless propagation is stopped.
              </p>
            </Q>
            <Q n={35} title="What is event delegation?">
              <p>
                Attach one listener to a common ancestor and use event.target or
                closest() to handle events from descendants.
              </p>
              <Code>{`document.querySelector("#list").addEventListener("click", event => {
  const button = event.target.closest("button[data-id]");
  if (!button) return;
  console.log(button.dataset.id);
});`}</Code>
            </Q>
            <Q n={36} title="localStorage vs sessionStorage vs cookies?">
              <p>
                localStorage persists until cleared; sessionStorage lasts for
                the tab session; cookies can be sent with matching HTTP requests
                and have security attributes.
              </p>
            </Q>
            <Q n={37} title="What is JSON?">
              <p>
                A text data format. JSON.stringify converts supported JS values
                to JSON text; JSON.parse converts JSON text to values.
              </p>
            </Q>
            <Q n={38} title="What are prototypes?">
              <p>
                Objects can inherit properties and methods from another object
                through the prototype chain.
              </p>
            </Q>
            <Q n={39} title="What is prototypal inheritance?">
              <p>
                Objects can delegate property lookup to their prototype,
                enabling shared behavior without classical class-based
                inheritance.
              </p>
            </Q>
            <Q n={40} title="What are classes in JavaScript?">
              <p>
                Class syntax provides a structured way to define constructors
                and methods over JavaScript's prototype-based inheritance.
              </p>
            </Q>
            <Q
              n={41}
              title="What is the difference between shallow and deep copy?"
            >
              <p>
                A shallow copy duplicates the top level but shares nested
                references; a deep copy recursively duplicates nested data.
              </p>
            </Q>
            <Q n={42} title="What is immutability?">
              <p>
                Treating data as unchanged and creating new values for updates;
                it helps make state changes predictable.
              </p>
            </Q>
            <Q n={43} title="What are modules?">
              <p>
                Modules split code into reusable files with explicit exports and
                imports; ES modules are the standard import/export system.
              </p>
              <Code>{`const debouncedSearch = debounce(search, 300);
const throttledScroll = throttle(handleScroll, 100);`}</Code>
            </Q>
            <Q n={44} title="What is debouncing?">
              <p>
                Delay running a function until calls stop for a specified
                interval, useful for search input.
              </p>
            </Q>
            <Q n={45} title="What is throttling?">
              <p>
                Limit a function to run at most once per time interval, useful
                for scroll and resize handlers.
              </p>
            </Q>
            <Q
              n={46}
              title="What is the difference between synchronous and asynchronous code?"
            >
              <p>
                Synchronous code runs step by step and blocks the current flow;
                asynchronous code allows other work while an operation is
                pending.
              </p>
            </Q>
            <Q
              n={47}
              title="What is the difference between setTimeout and setInterval?"
            >
              <p>
                setTimeout schedules one callback; setInterval schedules
                repeated callbacks until cleared.
              </p>
            </Q>
            <Q n={48} title="What is a memory leak?">
              <p>
                Memory that is no longer needed but remains reachable, often due
                to forgotten listeners, timers, closures or retained references.
              </p>
            </Q>
            <Q n={49} title="What is strict mode?">
              <p>
                Strict mode enables stricter parsing and runtime behavior,
                catching certain mistakes such as accidental global assignments.
              </p>
            </Q>
            <Q
              n={50}
              title="What is the difference between == null and === null?"
            >
              <p>
                == null matches null or undefined; === null matches only null.
              </p>
            </Q>
            <Q n={51} title="What is a generator function?">
              <p>
                A function declared with function* that can pause and resume
                using yield, producing an iterator.
              </p>
            </Q>
            <Q n={52} title="What is an iterator?">
              <p>
                An object implementing next(), returning value, done; iterables
                expose a Symbol.iterator method.
              </p>
            </Q>
            <Q n={53} title="What is BigInt?">
              <p>
                A primitive for integers larger than Number's safe integer
                range, written with an n suffix such as 123n.
              </p>
            </Q>
            <Q n={54} title="What is Symbol?">
              <p>
                A primitive type used to create unique identifiers, often as
                object property keys.
              </p>
            </Q>
            <Q
              n={55}
              title="What is the difference between Object.freeze and const?"
            >
              <p>
                const prevents rebinding a variable; Object.freeze prevents
                changes to an object's own properties at the top level.
              </p>
            </Q>
            <Q n={56} title="How do you remove duplicates from an array?">
              <p>
                Use [...new Set(array)] for primitive values or values compared
                by identity.
              </p>
              <Code>{`const values = [1, 2, 2, 3, 3];
const unique = [...new Set(values)];
console.log(unique); // [1, 2, 3]`}</Code>
            </Q>
            <Q n={57} title="How do you reverse a string?">
              <p>
                For simple Unicode cases use [...text].reverse().join('');
                grapheme clusters may require Intl.Segmenter.
              </p>
            </Q>
            <Q n={58} title="How do you check if a value is an array?">
              <p>
                Use Array.isArray(value), not typeof, because typeof [] returns
                'object'.
              </p>
            </Q>
            <Q n={59} title="What is the difference between slice and splice?">
              <p>
                slice returns a shallow copied portion without changing the
                original; splice changes the array by removing or inserting
                elements.
              </p>
              <Code>{`const matches = items.filter(item => item.active);
const first = items.find(item => item.id === 10);
const hasAdmin = users.some(user => user.role === "admin");`}</Code>
            </Q>
            <Q n={60} title="What is the difference between find and filter?">
              <p>
                find returns the first matching element or undefined; filter
                returns a new array of all matches.
              </p>
            </Q>
            <Q n={61} title="What is the difference between some and every?">
              <p>
                some checks whether at least one element passes; every checks
                whether all elements pass.
              </p>
            </Q>
            <Q n={62} title="How do you handle fetch errors?">
              <p>
                Check response.ok because fetch does not reject for HTTP error
                statuses; catch network failures and parse the body
                appropriately.
              </p>
            </Q>
            <Q n={63} title="What is CORS in browser JavaScript?">
              <p>
                A browser security mechanism that controls whether scripts can
                read cross-origin responses based on server-provided headers.
              </p>
            </Q>
            <Q n={64} title="What is XSS?">
              <p>
                Cross-site scripting injects malicious script into a page;
                prevent it with output escaping, safe DOM APIs and appropriate
                security controls.
              </p>
            </Q>
            <Q
              n={65}
              title="What is the difference between JSON.parse and eval?"
            >
              <p>
                JSON.parse parses JSON data only; eval executes JavaScript and
                is unsafe for untrusted input.
              </p>
            </Q>
          </div>
        </div>
        <div className="ip-bottom">
          <span>JAVASCRIPT REVISION COMPLETE</span>
          <h2>Understand the Concepts • Write Code • Explain Clearly 🚀</h2>
          <p>
            Revise a small group daily, write examples without looking, and
            explain each answer aloud.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
