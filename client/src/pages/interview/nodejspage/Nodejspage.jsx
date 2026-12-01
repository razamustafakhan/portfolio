import React from "react";
import { FaServer, FaCode, FaBookOpen, FaTerminal } from "react-icons/fa";

import MainLayout from "../../../layouts/MainLayout";
import Interviewprecontainer from "../../../components/interview-preparation/Interviewprecontainer";
import Interviewpreheader from "../../../components/interview-preparation/Interviewpreheader";
import Interviewpreoverview from "../../../components/interview-preparation/Interviewpreoverview";
import Interviewpresidebar from "../../../components/interview-preparation/Interviewpresidebar";
import Questionheading from "../../../components/interview-preparation/Questionheading";
import Codeexample from "../../../components/interview-preparation/Codeexample";
import Interviewtip from "../../../components/interview-preparation/InterviewTip";

import nodeArrQuestions from "../../../question-array/node-array";

const Nodejspage = () => {
  const questions = [
    { id: "node-overview", title: "Node.js Overview" },
    { id: "node-features", title: "Main Features" },
    { id: "node-vs-browser", title: "Node.js vs Browser JavaScript" },
    { id: "event-loop", title: "Event Loop" },
    { id: "blocking-vs-nonblocking", title: "Blocking vs Non-blocking I/O" },
    { id: "sync-vs-async", title: "Synchronous vs Asynchronous" },
    { id: "node-modules", title: "Modules" },
    { id: "commonjs-vs-esm", title: "CommonJS vs ES Modules" },
    { id: "npm-package-json", title: "npm & package.json" },
    {
      id: "callbacks-promises-async",
      title: "Callbacks, Promises & async/await",
    },
    { id: "event-emitter", title: "EventEmitter" },
    { id: "node-streams", title: "Streams" },
    { id: "node-buffer", title: "Buffer" },
    { id: "process-object", title: "Process Object" },
    { id: "http-server", title: "HTTP Server" },
    { id: "nexttick-vs-setimmediate", title: "nextTick vs setImmediate" },
    { id: "settimeout-vs-setimmediate", title: "setTimeout vs setImmediate" },
    { id: "promise-combinators", title: "Promise Combinators" },
    { id: "error-first-callback", title: "Error-first Callbacks" },
    { id: "node-middleware", title: "Middleware" },
    { id: "node-cors", title: "CORS" },
    {
      id: "authentication-authorization",
      title: "Authentication vs Authorization",
    },
    { id: "environment-variables", title: "Environment Variables" },
    { id: "node-cluster", title: "Cluster Module" },
    { id: "worker-threads", title: "Worker Threads" },
    { id: "async-error-handling", title: "Async Error Handling" },
    { id: "throw-vs-reject", title: "throw vs reject" },
    { id: "stream-backpressure", title: "Stream Backpressure" },
    { id: "readfile-vs-stream", title: "readFile vs Streams" },
    { id: "path-module", title: "Path Module" },
    { id: "fs-module", title: "File System Module" },
    { id: "node-rest-api", title: "REST API" },
    { id: "node-jwt", title: "JWT" },
    { id: "node-performance", title: "Performance" },
    { id: "node-api-security", title: "API Security" },
    { id: "libuv", title: "What is libuv?" },
    { id: "event-loop-queues", title: "Event Loop Queues" },
    { id: "thread-pool", title: "Thread Pool" },
    { id: "module-caching", title: "Module Caching" },
    { id: "exports-vs-module-exports", title: "exports vs module.exports" },
    { id: "child-process", title: "Child Process Module" },
    { id: "spawn-vs-fork", title: "spawn vs fork" },
    { id: "graceful-shutdown", title: "Graceful Shutdown" },
    { id: "unhandled-errors", title: "Unhandled Errors" },
    { id: "memory-leaks", title: "Memory Leaks" },
    { id: "node-architecture", title: "Node.js Architecture" },
    { id: "node-environment-modes", title: "Development vs Production" },
    { id: "package-lock", title: "package-lock.json" },
    { id: "node-versions", title: "LTS vs Current Versions" },
    { id: "dns-module", title: "DNS Module" },
    { id: "node-process-signals", title: "Process Signals" },
  ];

  const overviewData = [
    {
      id: "topics",
      icon: <FaBookOpen />,
      title: "50 Topics",
      description: "Important interview questions",
    },
    {
      id: "practical",
      icon: <FaCode />,
      title: "Practical",
      description: "Node.js code examples",
    },
    {
      id: "interview",
      icon: <FaTerminal />,
      title: "Interview",
      description: "Runtime and backend concepts",
    },
  ];

  return (
    <MainLayout>
      <Interviewprecontainer>
        <Interviewpreheader
          headerObj={{
            icon: <FaServer />,
            heading: "BACKEND DEVELOPMENT INTERVIEW PREPARATION",
            title: "Node.js",
            subTitle: "Interview Questions",
            desc: "Master Node.js from runtime fundamentals to advanced backend concepts. Learn the event loop, asynchronous programming, modules, streams, worker threads, performance, security and practical server development with interview-ready examples.",
            tags: {
              first: "Node.js",
              sec: "Backend Development",
              third: "Practical Examples",
            },
          }}
        />

        <Interviewpreoverview overviewData={overviewData} />

        <div className="interviewpre-layout">
          <Interviewpresidebar
            title="Node.js Topics"
            questions={questions}
            note="Practice the code examples and understand how the Node.js runtime handles asynchronous operations."
          />

          <div className="interviewpre-content">
            {nodeArrQuestions.map((question) => (
              <section
                className="interviewpre-question"
                id={question.id}
                key={question.id}
              >
                <Questionheading number={question.number}>
                  {question.title}
                </Questionheading>

                {question.description?.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                {question.list && (
                  <ul>
                    {question.list.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                )}

                {question.orderedList && (
                  <ol>
                    {question.orderedList.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ol>
                )}

                {question.table && (
                  <div className="interviewpre-table-wrap">
                    <table>
                      <thead>
                        <tr>
                          {question.table.headers.map((header) => (
                            <th key={header}>{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {question.table.rows.map((row, index) => (
                          <tr key={index}>
                            {row.map((cell, cellIndex) => (
                              <td key={cellIndex}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {question.examples?.map((example) => (
                  <div key={example.id} id={example.id}>
                    {example.subtitle && (
                      <div className="interviewpre-subtitle">
                        {example.number && `${example.number}. `}
                        {example.subtitle}
                      </div>
                    )}

                    <Codeexample>{example.code}</Codeexample>

                    {example.description && <p>{example.description}</p>}
                  </div>
                ))}

                {question.note && (
                  <div className="interviewpre-note">{question.note}</div>
                )}

                {question.warning && (
                  <div className="interviewpre-warning">
                    <strong>Important:</strong>
                    <p>{question.warning}</p>
                  </div>
                )}

                {question.tip && <Interviewtip>{question.tip}</Interviewtip>}
              </section>
            ))}
          </div>
        </div>
      </Interviewprecontainer>
    </MainLayout>
  );
};

export default Nodejspage;
