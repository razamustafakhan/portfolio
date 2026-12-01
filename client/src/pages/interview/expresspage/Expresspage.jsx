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

import expressArrQuestions from "../../../question-array/express-array";

const ExpressPage = () => {
  const questions = [
    { id: "what-is-express", title: "Express.js Overview" },
    { id: "node-vs-express", title: "Node.js vs Express.js" },
    { id: "express-middleware", title: "Middleware" },
    { id: "express-middleware-types", title: "Middleware Types" },
    { id: "app-use-vs-app-get", title: "app.use() vs app.get()" },
    { id: "http-methods", title: "HTTP Methods" },
    { id: "request-response-objects", title: "Request & Response" },
    { id: "params-query-body", title: "Params, Query & Body" },
    { id: "express-router", title: "Express Router" },
    { id: "express-error-handling", title: "Error Handling" },
    { id: "cors", title: "CORS" },
    {
      id: "authentication-vs-authorization",
      title: "Authentication vs Authorization",
    },
    { id: "jwt", title: "JWT Authentication" },
    { id: "jwt-vs-session", title: "JWT vs Session" },
    { id: "password-hashing", title: "Password Hashing" },
    { id: "dotenv", title: ".env File" },
    { id: "bcrypt-hash-vs-compare", title: "bcrypt.hash() vs compare()" },
    { id: "access-refresh-token", title: "Access vs Refresh Token" },
    { id: "cookies-vs-localstorage", title: "Cookies vs LocalStorage" },
    { id: "jwt-auth-middleware", title: "JWT Middleware" },
    { id: "middleware-execution-order", title: "Middleware Execution Order" },
    {
      id: "express-json-vs-urlencoded",
      title: "express.json() vs urlencoded()",
    },
    { id: "request-validation", title: "Request Validation" },
    { id: "http-status-codes", title: "HTTP Status Codes" },
    { id: "rest-api", title: "REST API" },
    { id: "not-found-vs-error-handler", title: "404 vs Error Handler" },
    { id: "helmet-rate-limit", title: "Helmet & Rate Limiting" },
    { id: "router-vs-app-routes", title: "Router vs App Routes" },
    { id: "mongoose-connection", title: "MongoDB with Mongoose" },
    { id: "mvc-architecture", title: "MVC Architecture" },
    { id: "student-management-practical", title: "Student Management API" },
  ];
  const overviewData = [
    {
      id: "topics",
      icon: <FaBookOpen />,
      title: "8 Topics",
      description: "Important questions",
    },
    {
      id: "practical",
      icon: <FaCode />,
      title: "Practical",
      description: "Code examples",
    },
    {
      id: "interview",
      icon: <FaTerminal />,
      title: "Interview",
      description: "Backend concepts",
    },
  ];

  return (
    <MainLayout>
      <Interviewprecontainer>
        <Interviewpreheader
          headerObj={{
            icon: <FaServer />,
            heading: "BACKEND DEVELOPMENT INTERVIEW PREPARATION",
            title: "Express.js",
            subTitle: "Interview Questions",
            desc: "Master Express.js from fundamentals to practical backend development. Learn middleware, routing, HTTP methods, request-response handling and important concepts with interview-ready explanations and code examples.",
            tags: {
              first: "Express.js",
              sec: "Backend Development",
              third: "Practical Examples",
            },
          }}
        />

        <Interviewpreoverview overviewData={overviewData} />

        <div className="interviewpre-layout">
          <Interviewpresidebar
            title="Express.js Topics"
            questions={questions}
            note="Practice every code example yourself to strengthen your Express.js concepts."
          />

          <div className="interviewpre-content">
            {expressArrQuestions.map((question) => (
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
                    <div className="interviewpre-subtitle">
                      {example.number}. {example.subtitle}
                    </div>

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

export default ExpressPage;
