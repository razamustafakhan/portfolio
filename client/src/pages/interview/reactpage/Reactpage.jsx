import React from "react";
import { FaReact, FaCode, FaBookOpen, FaTerminal } from "react-icons/fa";

import MainLayout from "../../../layouts/MainLayout";
import Interviewprecontainer from "../../../components/interview-preparation/Interviewprecontainer";
import Interviewpreheader from "../../../components/interview-preparation/Interviewpreheader";
import Interviewpreoverview from "../../../components/interview-preparation/Interviewpreoverview";
import Interviewpresidebar from "../../../components/interview-preparation/Interviewpresidebar";
import Questionheading from "../../../components/interview-preparation/Questionheading";
import Codeexample from "../../../components/interview-preparation/Codeexample";
import Interviewtip from "../../../components/interview-preparation/InterviewTip";

import reactArrQuestions from "../../../question-array/react-array";

const ReactPage = () => {
  const questions = [
    { id: "react-overview", title: "React.js Overview" },
    { id: "virtual-dom", title: "Virtual DOM" },
    { id: "jsx", title: "JSX" },
    { id: "components", title: "Components" },
    { id: "props-vs-state", title: "Props vs State" },
    { id: "react-hooks", title: "React Hooks" },
    { id: "usestate", title: "useState()" },
    { id: "useeffect", title: "useEffect()" },
    { id: "useref", title: "useRef()" },
    { id: "context-api", title: "Context API" },
    { id: "controlled-uncontrolled", title: "Controlled vs Uncontrolled" },
    { id: "react-router", title: "React Router" },
    { id: "redux", title: "Redux" },
    { id: "performance", title: "React Performance" },
    {
      id: "useeffect-vs-uselayouteffect",
      title: "useEffect vs useLayoutEffect",
    },
    { id: "usememo", title: "useMemo()" },
    { id: "usecallback", title: "useCallback()" },
    { id: "usereducer", title: "useReducer()" },
    { id: "custom-hooks", title: "Custom Hooks" },
    { id: "react-keys", title: "Keys in Lists" },
    { id: "reconciliation", title: "Reconciliation" },
    { id: "react-memo", title: "React.memo()" },
    { id: "prop-drilling", title: "Prop Drilling" },
    { id: "lifting-state", title: "Lifting State Up" },
    { id: "conditional-rendering", title: "Conditional Rendering" },
    { id: "rendering-lists", title: "Rendering Lists" },
    { id: "react-forms", title: "Forms in React" },
    { id: "error-boundaries", title: "Error Boundaries" },
    { id: "lazy-loading-suspense", title: "Lazy Loading & Suspense" },
    { id: "csr-vs-ssr", title: "CSR vs SSR" },
    { id: "hydration", title: "Hydration" },
    { id: "portals", title: "Portals" },
    { id: "strict-mode", title: "StrictMode" },
    { id: "api-fetching", title: "API Fetching" },
    { id: "common-mistakes", title: "Common React Mistakes" },
  ];

  const overviewData = [
    {
      id: "topics",
      icon: <FaBookOpen />,
      title: "35 Topics",
      description: "Important interview questions",
    },
    {
      id: "practical",
      icon: <FaCode />,
      title: "Practical",
      description: "React code examples",
    },
    {
      id: "interview",
      icon: <FaTerminal />,
      title: "Interview",
      description: "Core React concepts",
    },
  ];

  return (
    <MainLayout>
      <Interviewprecontainer>
        <Interviewpreheader
          headerObj={{
            icon: <FaReact />,
            heading: "FRONTEND DEVELOPMENT INTERVIEW PREPARATION",
            title: "React.js",
            subTitle: "Interview Questions",
            desc: "Master React.js from fundamentals to advanced concepts. Learn components, JSX, props, state, Hooks, routing, performance optimization, API handling and practical examples to prepare for frontend developer interviews.",
            tags: {
              first: "React.js",
              sec: "Frontend Development",
              third: "Practical Examples",
            },
          }}
        />

        <Interviewpreoverview overviewData={overviewData} />

        <div className="interviewpre-layout">
          <Interviewpresidebar
            title="React.js Topics"
            questions={questions}
            note="Practice the examples and try explaining every concept in your own words."
          />

          <div className="interviewpre-content">
            {reactArrQuestions.map((question) => (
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

export default ReactPage;
