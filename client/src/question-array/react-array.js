const reactArrQuestions = [
  {
    number: 1,
    id: "react-overview",
    title: "What is React.js?",
    description: [
      "React.js is an open-source JavaScript library used to build user interfaces, especially single-page applications. It helps developers create reusable UI components and update the interface when data changes.",
    ],
    list: [
      "React is a library, not a complete framework.",
      "It is component-based and declarative.",
      "It supports one-way data flow.",
      "It helps build reusable and interactive interfaces.",
    ],
    tip: "Interview answer: React helps us build user interfaces by breaking the UI into reusable components and updating the parts that need to change.",
  },
  {
    number: 2,
    id: "virtual-dom",
    title: "What is the Virtual DOM?",
    description: [
      "The Virtual DOM is a lightweight JavaScript representation of the UI. React uses reconciliation to compare rendered UI trees and determine the updates to commit to the real DOM.",
    ],
    orderedList: [
      "React renders a representation of the UI.",
      "When props or state change, React renders the next representation.",
      "React compares the previous and next trees.",
      "React commits the necessary changes to the DOM.",
    ],
    note: "The Virtual DOM does not mean React never touches the real DOM. React uses reconciliation to determine the required DOM updates.",
  },
  {
    number: 3,
    id: "jsx",
    title: "What is JSX?",
    description: [
      "JSX stands for JavaScript XML. It is a syntax extension that lets us describe UI elements using markup-like syntax inside JavaScript.",
    ],
    examples: [
      {
        id: "jsx-example",
        subtitle: "JSX Example",
        code: `function Welcome() {
  const name = "Rahul";

  return <h1>Hello, {name}!</h1>;
}`,
      },
    ],
    list: [
      "Return one parent element or a Fragment.",
      "Use className instead of class.",
      "Use camelCase for most event and property names.",
      "Use curly braces to embed JavaScript expressions.",
      "Close elements properly.",
    ],
  },
  {
    number: 4,
    id: "components",
    title: "What are Components in React?",
    description: [
      "Components are independent, reusable pieces of UI. A component can receive data through props and return JSX describing what should appear on screen.",
    ],
    examples: [
      {
        id: "component-example",
        subtitle: "Function Component",
        code: `function StudentCard({ name, course }) {
  return (
    <article>
      <h2>{name}</h2>
      <p>{course}</p>
    </article>
  );
}

export default StudentCard;`,
      },
    ],
    note: "Modern React applications commonly use function components and Hooks. Class components are also supported.",
  },
  {
    number: 5,
    id: "props-vs-state",
    title: "What is the difference between Props and State?",
    description: [
      "Props are inputs passed from a parent component. State is data managed by a component that can change over time.",
    ],
    table: {
      headers: ["Props", "State"],
      rows: [
        ["Passed from parent", "Managed within a component"],
        ["Read-only to receiving component", "Updated using a state setter"],
        ["Configure a component", "Store changing component data"],
        [
          "Changes when parent passes new values",
          "Changes when setter is called",
        ],
      ],
    },
    examples: [
      {
        id: "props-state-example",
        subtitle: "Props and State Example",
        code: `function Greeting({ name }) {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>Hello, {name}</h2>

      <button onClick={() => setCount(c => c + 1)}>
        Clicked {count} times
      </button>
    </>
  );
}`,
      },
    ],
  },
  {
    number: 6,
    id: "react-hooks",
    title: "What are React Hooks?",
    description: [
      "Hooks are functions that let function components use React features such as state, context, refs and effects.",
    ],
    table: {
      headers: ["Hook", "Purpose"],
      rows: [
        ["useState", "Adds state to a function component"],
        ["useEffect", "Synchronizes with external systems"],
        ["useContext", "Reads and subscribes to context"],
        ["useRef", "Stores a mutable value or DOM reference"],
        ["useMemo", "Caches a calculated value"],
        ["useCallback", "Caches a function definition"],
        ["useReducer", "Manages state with a reducer"],
      ],
    },
    tip: "Rules of Hooks: Call Hooks at the top level of function components or custom Hooks. Do not call them inside loops, conditions or nested functions.",
  },
  {
    number: 7,
    id: "usestate",
    title: "What is useState()?",
    description: [
      "useState adds state to a function component. It returns the current state and a setter function.",
    ],
    examples: [
      {
        id: "usestate-example",
        subtitle: "Counter Example",
        code: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(prev => prev + 1)}>
      Count: {count}
    </button>
  );
}`,
      },
    ],
    note: "When the next state depends on the previous state, use the functional updater form, such as setCount(prev => prev + 1).",
  },
  {
    number: 8,
    id: "useeffect",
    title: "What is useEffect()?",
    description: [
      "useEffect synchronizes a component with an external system, such as a network connection, browser API or subscription.",
    ],
    examples: [
      {
        id: "useeffect-example",
        subtitle: "Fetching Users",
        code: `import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("/api/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return <p>Total users: {users.length}</p>;
}`,
      },
    ],
    table: {
      headers: ["Form", "When the effect runs"],
      rows: [
        ["No dependency array", "After every committed render"],
        ["[]", "After initial mount, plus development StrictMode checks"],
        ["[value]", "After mount and when value changes"],
      ],
    },
    tip: "Return a cleanup function when an effect creates a subscription, timer or resource that must be cleaned up.",
  },
  {
    number: 9,
    id: "useref",
    title: "What is useRef()?",
    description: [
      "useRef returns an object whose current property can hold a value between renders. Updating it does not trigger a re-render. It is also used to access DOM elements.",
    ],
    examples: [
      {
        id: "useref-example",
        subtitle: "Accessing DOM Elements",
        code: `import { useRef } from "react";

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
}`,
      },
    ],
  },
  {
    number: 10,
    id: "context-api",
    title: "What is Context API?",
    description: [
      "The Context API lets components share values across a component tree without passing props through every intermediate level. This avoids prop drilling.",
    ],
    examples: [
      {
        id: "context-api-example",
        subtitle: "Context API Example",
        code: `import { createContext, useContext } from "react";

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
}`,
      },
    ],
    note: "Context is useful for values such as theme, locale or authenticated-user information. It is not automatically a replacement for every state-management tool.",
  },
  {
    number: 11,
    id: "controlled-uncontrolled",
    title:
      "What is the difference between Controlled and Uncontrolled Components?",
    description: [
      "A controlled form element gets its current value from React state. An uncontrolled form element keeps its current value in the DOM and is commonly accessed using a ref.",
    ],
    table: {
      headers: ["Controlled", "Uncontrolled"],
      rows: [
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
      ],
    },
    examples: [
      {
        id: "controlled-example",
        subtitle: "Controlled Component",
        code: `function NameForm() {
  const [name, setName] = useState("");

  return (
    <input
      value={name}
      onChange={event => setName(event.target.value)}
    />
  );
}`,
      },
    ],
  },
  {
    number: 12,
    id: "react-router",
    title: "What is React Router?",
    description: [
      "React Router is a routing library used to navigate between views in a React application without requiring a full page reload for each route.",
    ],
    examples: [
      {
        id: "react-router-example",
        subtitle: "React Router Example",
        code: `import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}`,
      },
    ],
    note: "Use components such as Link or NavLink for navigation within the app.",
  },
  {
    number: 13,
    id: "redux",
    title: "What is Redux?",
    description: [
      "Redux is a predictable state-management library. It stores shared application state in a store and updates it through dispatched actions and reducer logic.",
    ],
    list: [
      "Store: Holds application state.",
      "Action: Describes what happened.",
      "Reducer: Calculates the next state.",
      "Dispatch: Sends an action to the store.",
    ],
    tip: "Redux Toolkit is the recommended modern way to write Redux logic because it reduces boilerplate and provides useful defaults.",
  },
  {
    number: 14,
    id: "performance",
    title: "How can you improve React performance?",
    list: [
      "Keep component state as local as practical.",
      "Use stable and appropriate keys when rendering lists.",
      "Use React.memo when avoiding re-renders is beneficial.",
      "Use useMemo for expensive calculations when profiling shows a need.",
      "Use useCallback when stable function identity is useful.",
      "Lazy-load routes or large components when appropriate.",
      "Avoid unnecessary effects and state updates.",
    ],
    note: "Measure performance first. Memoization is an optimization tool, not something that must be added to every component.",
  },
  {
    number: 15,
    id: "useeffect-vs-uselayouteffect",
    title: "What is the difference between useEffect and useLayoutEffect?",
    description: [
      "useEffect runs after the browser has had a chance to paint in most cases. useLayoutEffect runs after DOM mutations but before the browser repaints, so it is useful for layout measurement that must happen before the user sees the result.",
    ],
    table: {
      headers: ["useEffect", "useLayoutEffect"],
      rows: [
        [
          "For synchronization with external systems",
          "For layout measurement and synchronous DOM work",
        ],
        ["Usually does not block paint", "Can block paint"],
        [
          "Preferred for most effects",
          "Use only when pre-paint work is required",
        ],
      ],
    },
  },
  {
    number: 16,
    id: "usememo",
    title: "What is useMemo()?",
    description: [
      "useMemo caches the result of a calculation between renders until its dependencies change. It can help avoid repeating an expensive calculation, but should be used when there is a measured benefit.",
    ],
    examples: [
      {
        id: "usememo-example",
        subtitle: "useMemo Example",
        code: `const visibleStudents = useMemo(() => {
  return students.filter(student => student.active);
}, [students]);`,
      },
    ],
  },
  {
    number: 17,
    id: "usecallback",
    title: "What is useCallback()?",
    description: [
      "useCallback caches a function definition between renders while its dependencies remain the same. It can be useful when passing callbacks to memoized child components or when a stable function identity is required.",
    ],
    examples: [
      {
        id: "usecallback-example",
        subtitle: "useCallback Example",
        code: `const handleSave = useCallback((id) => {
  saveStudent(id);
}, [saveStudent]);`,
      },
    ],
    note: "It does not automatically make every component faster. Profile before adding memoization.",
  },
  {
    number: 18,
    id: "usereducer",
    title: "What is useReducer and when should you use it?",
    description: [
      "useReducer manages state through a reducer function that receives the current state and an action and returns the next state. It is useful when state transitions are related or more complex than a few independent values.",
    ],
    examples: [
      {
        id: "usereducer-example",
        subtitle: "useReducer Example",
        code: `function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };

    case "reset":
      return { count: 0 };

    default:
      return state;
  }
}

const [state, dispatch] = useReducer(
  reducer,
  { count: 0 }
);`,
      },
    ],
  },
  {
    number: 19,
    id: "custom-hooks",
    title: "What are Custom Hooks?",
    description: [
      "A custom Hook is a JavaScript function whose name starts with use and that can call other Hooks. It lets you reuse stateful logic across components without reusing the UI itself.",
    ],
    examples: [
      {
        id: "custom-hook-example",
        subtitle: "useOnlineStatus Custom Hook",
        code: `function useOnlineStatus() {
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
}`,
      },
    ],
  },
  {
    number: 20,
    id: "react-keys",
    title: "Why are keys important when rendering lists?",
    description: [
      "Keys help React match list items between renders so it can identify which items were added, removed or moved. Use a stable unique identifier from the data where possible.",
    ],
    examples: [
      {
        id: "react-keys-example",
        subtitle: "Using Unique Keys",
        code: `{students.map(student => (
  <StudentCard
    key={student.id}
    student={student}
  />
))}`,
      },
    ],
    tip: "Avoid array indexes as keys when a list can be reordered, inserted into or deleted from, because component state can become associated with the wrong item.",
  },
  {
    number: 21,
    id: "reconciliation",
    title: "What is React reconciliation?",
    description: [
      "Reconciliation is the process React uses to compare the previous rendered element tree with the next one and determine the updates needed. Element types, positions and keys influence how React preserves or resets component state.",
    ],
  },
  {
    number: 22,
    id: "react-memo",
    title: "What is React.memo()?",
    description: [
      "React.memo is a higher-order component that can skip re-rendering a function component when its props are unchanged according to a shallow comparison by default.",
    ],
    examples: [
      {
        id: "react-memo-example",
        subtitle: "React.memo Example",
        code: `const Student = React.memo(function Student({ name }) {
  return <p>{name}</p>;
});`,
      },
    ],
    note: "It is an optimization, not a guarantee that the component will never render again.",
  },
  {
    number: 23,
    id: "prop-drilling",
    title: "What is prop drilling and how can you avoid it?",
    description: [
      "Prop drilling means passing data through multiple intermediate components that do not need the data themselves. Context, component composition, or a state-management library can help when the data genuinely needs to be shared broadly.",
    ],
  },
  {
    number: 24,
    id: "lifting-state",
    title: "What is lifting state up?",
    description: [
      "Lifting state up means moving shared state to the closest common parent of the components that need it. The parent owns the state and passes values and event handlers down through props.",
    ],
  },
  {
    number: 25,
    id: "conditional-rendering",
    title: "What is conditional rendering in React?",
    description: [
      "Conditional rendering means choosing what UI to display based on a condition. Common approaches include if statements, ternary expressions and logical AND.",
    ],
    examples: [
      {
        id: "conditional-rendering-example",
        subtitle: "Ternary Operator",
        code: `return isLoggedIn
  ? <Dashboard />
  : <Login />;`,
      },
    ],
  },
  {
    number: 26,
    id: "rendering-lists",
    title: "How do you render lists in React?",
    description: [
      "Use JavaScript array methods such as map() to turn data into elements, and provide each sibling element with a stable key.",
    ],
    examples: [
      {
        id: "rendering-lists-example",
        subtitle: "Rendering a List",
        code: `const names = ["Asha", "Ravi", "Neha"];

return (
  <ul>
    {names.map(name => (
      <li key={name}>{name}</li>
    ))}
  </ul>
);`,
      },
    ],
  },
  {
    number: 27,
    id: "react-forms",
    title: "How do you handle forms in React?",
    description: [
      "For controlled forms, keep field values in state and update them through onChange. Validate values before submitting and provide accessible labels and error messages.",
    ],
    examples: [
      {
        id: "react-forms-example",
        subtitle: "Controlled Login Form",
        code: `function LoginForm() {
  const [email, setEmail] = useState("");

  function submit(event) {
    event.preventDefault();
    console.log(email);
  }

  return (
    <form onSubmit={submit}>
      <label>
        Email
        <input
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
      </label>

      <button type="submit">Login</button>
    </form>
  );
}`,
      },
    ],
  },
  {
    number: 28,
    id: "error-boundaries",
    title: "What is error handling with Error Boundaries?",
    description: [
      "Error Boundaries are class components that use lifecycle methods such as getDerivedStateFromError and componentDidCatch to catch rendering errors in descendant components and show fallback UI.",
      "They do not catch every error, such as errors in event handlers or arbitrary asynchronous callbacks.",
    ],
  },
  {
    number: 29,
    id: "lazy-loading-suspense",
    title: "What is lazy loading and Suspense?",
    description: [
      "React.lazy lets you load a component's code when it is first rendered. Suspense displays fallback UI while a supported lazy component is loading.",
    ],
    examples: [
      {
        id: "lazy-loading-example",
        subtitle: "Lazy Loading Example",
        code: `const Settings = React.lazy(() => import("./Settings"));

<Suspense fallback={<p>Loading...</p>}>
  <Settings />
</Suspense>`,
      },
    ],
  },
  {
    number: 30,
    id: "csr-vs-ssr",
    title: "What is the difference between CSR and SSR?",
    table: {
      headers: ["CSR", "SSR"],
      rows: [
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
      ],
    },
    description: [
      "Modern React frameworks can combine server rendering, client rendering and static generation depending on the route and data needs.",
    ],
  },
  {
    number: 31,
    id: "hydration",
    title: "What is hydration in React?",
    description: [
      "Hydration is when React attaches client-side behavior to HTML that was already rendered on the server. The server and client output should match to avoid hydration warnings or mismatches.",
    ],
  },
  {
    number: 32,
    id: "portals",
    title: "What are portals in React?",
    description: [
      "Portals let a component render its children into a DOM node outside its usual DOM parent while keeping them within the React tree. They are commonly used for modals, dialogs and tooltips.",
    ],
    examples: [
      {
        id: "portals-example",
        subtitle: "createPortal Example",
        code: `return createPortal(
  <ModalContent />,
  document.getElementById("modal-root")
);`,
      },
    ],
  },
  {
    number: 33,
    id: "strict-mode",
    title: "What is StrictMode?",
    description: [
      "StrictMode is a development-only helper that highlights potential problems. It may intentionally re-run certain render and effect-related logic in development to help reveal impure code and missing cleanup.",
      "It does not affect production behavior in the same way.",
    ],
  },
  {
    number: 34,
    id: "api-fetching",
    title: "How do you fetch API data in React?",
    description: [
      "Use an effect or a data-fetching library to synchronize with the API, track loading and error states, and cancel or ignore stale requests when the component changes or unmounts.",
    ],
    examples: [
      {
        id: "api-fetching-example",
        subtitle: "Fetching Data with AbortController",
        code: `useEffect(() => {
  const controller = new AbortController();

  async function load() {
    try {
      const response = await fetch("/api/students", {
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStudents(await response.json());
    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error.message);
      }
    }
  }

  load();

  return () => controller.abort();
}, []);`,
      },
    ],
  },
  {
    number: 35,
    id: "common-mistakes",
    title: "What are common React interview mistakes?",
    list: [
      "Mutating state directly instead of creating a new value.",
      "Using array indexes as keys for dynamic lists.",
      "Calling Hooks conditionally or inside loops.",
      "Using effects for values that can be calculated during render.",
      "Forgetting effect cleanup for subscriptions and timers.",
      "Adding memoization without measuring a performance problem.",
    ],
    tip: "Before an interview, make sure you can explain why each mistake is a problem and demonstrate the correct approach with a small code example.",
  },
];

export default reactArrQuestions;
