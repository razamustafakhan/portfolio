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
  <section className="ip-section" id={`react-${n}`}>
    <h2>
      <span className="ip-number">{String(n).padStart(2, "0")}</span>
      {title}
    </h2>
    {children}
  </section>
);

export default function ReactPage() {
  const topics = [
    "React.js overview",
    "Virtual DOM",
    "JSX",
    "Components",
    "Props vs State",
    "Hooks",
    "useState",
    "useEffect",
    "useRef",
    "Context API",
    "Controlled vs Uncontrolled",
    "React Router",
    "Redux",
    "Performance",
    "useEffect vs useLayoutEffect",
    "useMemo",
    "useCallback",
    "useReducer",
    "Custom Hooks",
    "Keys in lists",
    "Reconciliation",
    "React.memo",
    "Prop drilling",
    "Lifting state",
    "Conditional rendering",
    "Rendering lists",
    "Forms",
    "Error Boundaries",
    "Lazy loading and Suspense",
    "CSR vs SSR",
    "Hydration",
    "Portals",
    "StrictMode",
    "API fetching",
    "Common mistakes",
  ];
  return (
    <div className="interview-page">
      <Navbar />
      <header className="ip-hero">
        <div className="ip-hero-inner">
          <span className="ip-tag">
            FRONTEND DEVELOPMENT • INTERVIEW PREPARATION
          </span>
          <h1>React.js Interview Preparation</h1>
          <p>
            Core concepts, hooks, practical examples and interview-ready answers
          </p>
        </div>
      </header>
      <main className="ip-container">
        <div className="ip-overview">
          <div className="ip-overview-card">
            <span>Study guide</span>
            <strong>React.js</strong>
          </div>
          <div className="ip-overview-card">
            <span>Important questions</span>
            <strong>35 Questions</strong>
          </div>
          <div className="ip-overview-card">
            <span>Focus areas</span>
            <strong>Components • Hooks • State</strong>
          </div>
        </div>
        <div className="ip-layout">
          <aside className="ip-sidebar">
            <h3>On this page</h3>
            <nav>
              {topics.map((t, i) => (
                <a key={t} href={`#react-${i + 1}`}>
                  {String(i + 1).padStart(2, "0")} · {t}
                </a>
              ))}
            </nav>
          </aside>
          <div className="ip-content">
            <Q n={1} title="What is React.js?">
              <p>
                <strong>React.js</strong> is an open-source JavaScript library
                used to build user interfaces, especially single-page
                applications. It helps developers create reusable UI components
                and update the interface when data changes.
              </p>
              <ul>
                <li>React is a library, not a complete framework.</li>
                <li>It is component-based and declarative.</li>
                <li>It supports one-way data flow.</li>
                <li>
                  It can be used to build reusable and interactive interfaces.
                </li>
              </ul>
              <div className="ip-tip">
                <strong>Interview answer:</strong>
                <p>
                  React helps us build user interfaces by breaking the UI into
                  reusable components and updating the parts that need to
                  change.
                </p>
              </div>
            </Q>
            <Q n={2} title="What is the Virtual DOM?">
              <p>
                The <strong>Virtual DOM</strong> is a lightweight JavaScript
                representation of the UI. React uses reconciliation to compare
                rendered UI trees and determine the updates to commit to the
                real DOM.
              </p>
              <ol>
                <li>React renders a representation of the UI.</li>
                <li>
                  When props or state change, React renders the next
                  representation.
                </li>
                <li>React compares the previous and next trees.</li>
                <li>React commits the necessary changes to the DOM.</li>
              </ol>
              <div className="ip-highlight">
                <strong>Remember:</strong>
                <p>
                  The Virtual DOM does not mean React never touches the real
                  DOM. React uses reconciliation to determine the required DOM
                  updates.
                </p>
              </div>
            </Q>
            <Q n={3} title="What is JSX?">
              <p>
                <strong>JSX</strong> stands for JavaScript XML. It is a syntax
                extension that lets us describe UI elements using markup-like
                syntax inside JavaScript.
              </p>
              <Code>{`function Welcome() {
  const name = "Rahul";
  return <h1>Hello, {name}!</h1>;
}`}</Code>
              <div className="ip-subtitle">JSX rules</div>
              <ul>
                <li>Return one parent element or a Fragment.</li>
                <li>
                  Use <code>className</code> instead of <code>class</code>.
                </li>
                <li>Use camelCase for most event and property names.</li>
                <li>Use curly braces to embed JavaScript expressions.</li>
                <li>Close elements properly.</li>
              </ul>
            </Q>
            <Q n={4} title="What are Components in React?">
              <p>
                Components are independent, reusable pieces of UI. A component
                can receive data through props and return JSX describing what
                should appear on screen.
              </p>
              <Code>{`function StudentCard({ name, course }) {
  return (
    <article>
      <h2>{name}</h2>
      <p>{course}</p>
    </article>
  );
}
export default StudentCard;`}</Code>
              <p>
                Modern React applications commonly use function components and
                Hooks. Class components are also supported.
              </p>
            </Q>
            <Q n={5} title="What is the difference between Props and State?">
              <p>
                <strong>Props</strong> are inputs passed from a parent
                component. <strong>State</strong> is data managed by a component
                that can change over time.
              </p>
              <Table
                headers={["Props", "State"]}
                rows={[
                  ["Passed from parent", "Managed within a component"],
                  [
                    "Read-only to receiving component",
                    "Updated using a state setter",
                  ],
                  ["Configure a component", "Store changing component data"],
                  [
                    "Changes when parent passes new values",
                    "Changes when setter is called",
                  ],
                ]}
              />
              <Code>{`function Greeting({ name }) {
  const [count, setCount] = useState(0);
  return (
    <>
      <h2>Hello, {name}</h2>
      <button onClick={() => setCount(c => c + 1)}>
        Clicked {count} times
      </button>
    </>
  );
}`}</Code>
            </Q>
            <Q n={6} title="What are React Hooks?">
              <p>
                <strong>Hooks</strong> are functions that let function
                components use React features such as state, context, refs and
                effects.
              </p>
              <Table
                headers={["Hook", "Purpose"]}
                rows={[
                  ["useState", "Adds state to a function component"],
                  ["useEffect", "Synchronizes with external systems"],
                  ["useContext", "Reads and subscribes to context"],
                  ["useRef", "Stores a mutable value or DOM reference"],
                  ["useMemo", "Caches a calculated value"],
                  ["useCallback", "Caches a function definition"],
                  ["useReducer", "Manages state with a reducer"],
                ]}
              />
              <div className="ip-tip">
                <strong>Rules of Hooks:</strong>
                <p>
                  Call Hooks at the top level of function components or custom
                  Hooks. Do not call them inside loops, conditions or nested
                  functions.
                </p>
              </div>
            </Q>
            <Q n={7} title="What is useState()?">
              <p>
                <code>useState</code> adds state to a function component. It
                returns the current state and a setter function.
              </p>
              <Code>{`import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(prev => prev + 1)}>
      Count: {count}
    </button>
  );
}`}</Code>
              <p>
                When the next state depends on the previous state, use the
                functional updater form, such as{" "}
                <code>setCount(prev =&gt; prev + 1)</code>.
              </p>
            </Q>
            <Q n={8} title="What is useEffect()?">
              <p>
                <code>useEffect</code> synchronizes a component with an external
                system, such as a network connection, browser API or
                subscription.
              </p>
              <Code>{`import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch("/api/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);
  return <p>Total users: {users.length}</p>;
}`}</Code>
              <div className="ip-subtitle">Dependency array</div>
              <Table
                headers={["Form", "When the effect runs"]}
                rows={[
                  ["No dependency array", "After every committed render"],
                  [
                    "[]",
                    "After initial mount (plus development Strict Mode checks)",
                  ],
                  ["[value]", "After mount and when value changes"],
                ]}
              />
              <div className="ip-tip">
                <strong>Important:</strong>
                <p>
                  Return a cleanup function when an effect creates a
                  subscription, timer or resource that must be cleaned up.
                </p>
              </div>
            </Q>
            <Q n={9} title="What is useRef()?">
              <p>
                <code>useRef</code> returns an object whose <code>current</code>{" "}
                property can hold a value between renders. Updating it does not
                trigger a re-render. It is also used to access DOM elements.
              </p>
              <Code>{`import { useRef } from "react";

function SearchBox() {
  const inputRef = useRef(null);
  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>
        Focus input
      </button>
    </>
  );
}`}</Code>
            </Q>
            <Q n={10} title="What is Context API?">
              <p>
                The <strong>Context API</strong> lets components share values
                across a component tree without passing props through every
                intermediate level (prop drilling).
              </p>
              <Code>{`import { createContext, useContext } from "react";

const ThemeContext = createContext("light");

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Toolbar />
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  const theme = useContext(ThemeContext);
  return <p>Current theme: {theme}</p>;
}`}</Code>
              <p>
                Context is useful for values such as theme, locale or
                authenticated-user information. It is not automatically a
                replacement for every state-management tool.
              </p>
            </Q>
            <Q
              n={11}
              title="What is the difference between Controlled and Uncontrolled Components?"
            >
              <p>
                A controlled form element gets its current value from React
                state. An uncontrolled form element keeps its current value in
                the DOM and is commonly accessed using a ref.
              </p>
              <Table
                headers={["Controlled", "Uncontrolled"]}
                rows={[
                  [
                    "Value is controlled by React state",
                    "Value is maintained by the DOM",
                  ],
                  [
                    "Uses value/checked and onChange",
                    "Often uses defaultValue/defaultChecked and refs",
                  ],
                  [
                    "Easy to validate as user types",
                    "Useful for simple forms or DOM integrations",
                  ],
                ]}
              />
              <Code>{`function NameForm() {
  const [name, setName] = useState("");
  return (
    <input
      value={name}
      onChange={event => setName(event.target.value)}
    />
  );
}`}</Code>
            </Q>
            <Q n={12} title="What is React Router?">
              <p>
                <strong>React Router</strong> is a routing library used to
                navigate between views in a React application without requiring
                a full page reload for each route.
              </p>
              <Code>{`import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}`}</Code>
              <p>
                Use components such as <code>Link</code> or <code>NavLink</code>{" "}
                for navigation within the app.
              </p>
            </Q>
            <Q n={13} title="What is Redux?">
              <p>
                <strong>Redux</strong> is a predictable state-management
                library. It stores shared application state in a store and
                updates it through dispatched actions and reducer logic.
              </p>
              <ul>
                <li>
                  <strong>Store:</strong> Holds application state.
                </li>
                <li>
                  <strong>Action:</strong> Describes what happened.
                </li>
                <li>
                  <strong>Reducer:</strong> Calculates the next state.
                </li>
                <li>
                  <strong>Dispatch:</strong> Sends an action to the store.
                </li>
              </ul>
              <div className="ip-tip">
                <strong>Interview note:</strong>
                <p>
                  Redux Toolkit is the recommended modern way to write Redux
                  logic because it reduces boilerplate and provides useful
                  defaults.
                </p>
              </div>
            </Q>
            <Q n={14} title="How can you improve React performance?">
              <ul>
                <li>Keep component state as local as practical.</li>
                <li>Use stable and appropriate keys when rendering lists.</li>
                <li>
                  Use <code>React.memo</code> when avoiding re-renders is
                  beneficial.
                </li>
                <li>
                  Use <code>useMemo</code> for expensive calculations when
                  profiling shows a need.
                </li>
                <li>
                  Use <code>useCallback</code> when stable function identity is
                  useful.
                </li>
                <li>Lazy-load routes or large components when appropriate.</li>
                <li>Avoid unnecessary effects and state updates.</li>
              </ul>
              <div className="ip-highlight">
                <strong>Remember:</strong>
                <p>
                  Measure performance first. Memoization is an optimization
                  tool, not something that must be added to every component.
                </p>
              </div>
            </Q>

            <Q
              n={15}
              title="What is the difference between useEffect and useLayoutEffect?"
            >
              <p>
                <code>useEffect</code> runs after the browser has had a chance
                to paint in most cases. <code>useLayoutEffect</code> runs after
                DOM mutations but before the browser repaints, so it is useful
                for layout measurement that must happen before the user sees the
                result.
              </p>
              <Table
                headers={["useEffect", "useLayoutEffect"]}
                rows={[
                  [
                    "For synchronization with external systems",
                    "For layout measurement and synchronous DOM work",
                  ],
                  ["Usually does not block paint", "Can block paint"],
                  [
                    "Preferred for most effects",
                    "Use only when pre-paint work is required",
                  ],
                ]}
              />
            </Q>
            <Q n={16} title="What is useMemo()?">
              <p>
                <code>useMemo</code> caches the result of a calculation between
                renders until its dependencies change. It can help avoid
                repeating an expensive calculation, but should be used when
                there is a measured benefit.
              </p>
              <Code>{`const visibleStudents = useMemo(() => {
  return students.filter(student => student.active);
}, [students]);`}</Code>
            </Q>
            <Q n={17} title="What is useCallback()?">
              <p>
                <code>useCallback</code> caches a function definition between
                renders while its dependencies remain the same. It can be useful
                when passing callbacks to memoized child components or when a
                stable function identity is required.
              </p>
              <Code>{`const handleSave = useCallback((id) => {
  saveStudent(id);
}, [saveStudent]);`}</Code>
              <p>
                It does not automatically make every component faster; profile
                before adding memoization.
              </p>
            </Q>
            <Q n={18} title="What is useReducer and when should you use it?">
              <p>
                <code>useReducer</code> manages state through a reducer function
                that receives the current state and an action and returns the
                next state. It is useful when state transitions are related or
                more complex than a few independent values.
              </p>
              <Code>{`function reducer(state, action) {
  switch (action.type) {
    case "increment": return { count: state.count + 1 };
    case "reset": return { count: 0 };
    default: return state;
  }
}
const [state, dispatch] = useReducer(reducer, { count: 0 });`}</Code>
            </Q>
            <Q n={19} title="What are Custom Hooks?">
              <p>
                A custom Hook is a JavaScript function whose name starts with{" "}
                <code>use</code> and that can call other Hooks. It lets you
                reuse stateful logic across components without reusing the UI
                itself.
              </p>
              <Code>{`function useOnlineStatus() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);
  return online;
}`}</Code>
            </Q>
            <Q n={20} title="Why are keys important when rendering lists?">
              <p>
                Keys help React match list items between renders so it can
                identify which items were added, removed or moved. Use a stable
                unique identifier from the data where possible.
              </p>
              <Code>{`{students.map(student => (
  <StudentCard key={student.id} student={student} />
))}`}</Code>
              <div className="ip-tip">
                <strong>Interview warning:</strong>
                <p>
                  Avoid array indexes as keys when a list can be reordered,
                  inserted into or deleted from, because component state can
                  become associated with the wrong item.
                </p>
              </div>
            </Q>
            <Q n={21} title="What is React reconciliation?">
              <p>
                Reconciliation is the process React uses to compare the previous
                rendered element tree with the next one and determine the
                updates needed. Element types, positions and keys influence how
                React preserves or resets component state.
              </p>
            </Q>
            <Q n={22} title="What is React.memo()?">
              <p>
                <code>React.memo</code> is a higher-order component that can
                skip re-rendering a function component when its props are
                unchanged according to a shallow comparison by default.
              </p>
              <Code>{`const Student = React.memo(function Student({ name }) {
  return <p>{name}</p>;
});`}</Code>
              <p>
                It is an optimization, not a guarantee that the component will
                never render again.
              </p>
            </Q>
            <Q n={23} title="What is prop drilling and how can you avoid it?">
              <p>
                Prop drilling means passing data through multiple intermediate
                components that do not need the data themselves. Context,
                component composition, or a state-management library can help
                when the data genuinely needs to be shared broadly.
              </p>
            </Q>
            <Q n={24} title="What is lifting state up?">
              <p>
                Lifting state up means moving shared state to the closest common
                parent of the components that need it. The parent owns the state
                and passes values and event handlers down through props.
              </p>
            </Q>
            <Q n={25} title="What is conditional rendering in React?">
              <p>
                Conditional rendering means choosing what UI to display based on
                a condition. Common approaches include <code>if</code>, ternary
                expressions and logical AND.
              </p>
              <Code>{`return isLoggedIn
  ? <Dashboard />
  : <Login />;`}</Code>
            </Q>
            <Q n={26} title="How do you render lists in React?">
              <p>
                Use JavaScript array methods such as <code>map()</code> to turn
                data into elements, and provide each sibling element with a
                stable key.
              </p>
              <Code>{`const names = ["Asha", "Ravi", "Neha"];
return <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>;`}</Code>
            </Q>
            <Q n={27} title="How do you handle forms in React?">
              <p>
                For controlled forms, keep field values in state and update them
                through <code>onChange</code>. Validate values before submitting
                and provide accessible labels and error messages.
              </p>
              <Code>{`function LoginForm() {
  const [email, setEmail] = useState("");
  function submit(event) {
    event.preventDefault();
    console.log(email);
  }
  return <form onSubmit={submit}>
    <label>Email <input value={email} onChange={e => setEmail(e.target.value)} /></label>
    <button type="submit">Login</button>
  </form>;
}`}</Code>
            </Q>
            <Q n={28} title="What is error handling with Error Boundaries?">
              <p>
                Error Boundaries are class components that use lifecycle methods
                such as <code>getDerivedStateFromError</code> and{" "}
                <code>componentDidCatch</code> to catch rendering errors in
                descendant components and show fallback UI. They do not catch
                every error, such as errors in event handlers or arbitrary
                asynchronous callbacks.
              </p>
            </Q>
            <Q n={29} title="What is lazy loading and Suspense?">
              <p>
                <code>React.lazy</code> lets you load a component's code when it
                is first rendered. <code>Suspense</code> displays fallback UI
                while a supported lazy component is loading.
              </p>
              <Code>{`const Settings = React.lazy(() => import("./Settings"));

<Suspense fallback={<p>Loading...</p>}>
  <Settings />
</Suspense>`}</Code>
            </Q>
            <Q n={30} title="What is the difference between CSR and SSR?">
              <Table
                headers={["CSR", "SSR"]}
                rows={[
                  [
                    "UI is rendered mainly in the browser",
                    "HTML is rendered on the server for the request",
                  ],
                  [
                    "Can send a smaller initial HTML shell",
                    "Can provide meaningful initial HTML",
                  ],
                  [
                    "May delay first meaningful content on slower devices",
                    "Can improve initial content delivery when implemented well",
                  ],
                ]}
              />
              <p>
                Modern React frameworks can combine server rendering, client
                rendering and static generation depending on the route and data
                needs.
              </p>
            </Q>
            <Q n={31} title="What is hydration in React?">
              <p>
                Hydration is when React attaches client-side behavior to HTML
                that was already rendered on the server. The server and client
                output should match to avoid hydration warnings or mismatches.
              </p>
            </Q>
            <Q n={32} title="What are portals in React?">
              <p>
                Portals let a component render its children into a DOM node
                outside its usual DOM parent while keeping them within the React
                tree. They are commonly used for modals, dialogs and tooltips.
              </p>
              <Code>{`return createPortal(<ModalContent />, document.getElementById("modal-root"));`}</Code>
            </Q>
            <Q n={33} title="What is StrictMode?">
              <p>
                <code>StrictMode</code> is a development-only helper that
                highlights potential problems. It may intentionally re-run
                certain render and effect-related logic in development to help
                reveal impure code and missing cleanup. It does not affect
                production behavior in the same way.
              </p>
            </Q>
            <Q n={34} title="How do you fetch API data in React?">
              <p>
                Use an effect or a data-fetching library to synchronize with the
                API, track loading and error states, and cancel or ignore stale
                requests when the component changes or unmounts.
              </p>
              <Code>{`useEffect(() => {
  const controller = new AbortController();
  async function load() {
    try {
      const response = await fetch("/api/students", { signal: controller.signal });
      if (!response.ok) throw new Error("Request failed");
      setStudents(await response.json());
    } catch (error) {
      if (error.name !== "AbortError") setError(error.message);
    }
  }
  load();
  return () => controller.abort();
}, []);`}</Code>
            </Q>
            <Q n={35} title="What are common React interview mistakes?">
              <ul>
                <li>
                  Mutating state directly instead of creating a new value.
                </li>
                <li>Using array indexes as keys for dynamic lists.</li>
                <li>Calling Hooks conditionally or inside loops.</li>
                <li>
                  Using effects for values that can be calculated during render.
                </li>
                <li>Forgetting effect cleanup for subscriptions and timers.</li>
                <li>
                  Adding memoization without measuring a performance problem.
                </li>
              </ul>
            </Q>
          </div>
        </div>
        <div className="ip-bottom">
          <span>REACT.JS REVISION COMPLETE</span>
          <h2>Build Components • Master Hooks • Create Interfaces 🚀</h2>
          <p>
            Practice the examples and explain each concept in your own words.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
