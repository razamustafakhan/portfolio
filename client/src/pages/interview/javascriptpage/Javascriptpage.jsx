import React from "react";
import { FaJs, FaBookOpen, FaCode, FaLaptopCode } from "react-icons/fa";

import MainLayout from "../../../layouts/MainLayout";
import Interviewprecontainer from "../../../components/interview-preparation/Interviewprecontainer";
import Interviewpreheader from "../../../components/interview-preparation/Interviewpreheader";
import Interviewpreoverview from "../../../components/interview-preparation/Interviewpreoverview";
import Interviewpresidebar from "../../../components/interview-preparation/Interviewpresidebar";
import Questionheading from "../../../components/interview-preparation/Questionheading";
import Codeexample from "../../../components/interview-preparation/Codeexample";
import Interviewtip from "../../../components/interview-preparation/InterviewTip";

import { jsArrQuestions } from "../../../question-array/javascript-array";

const JavaScriptPage = () => {
  const headerObj = {
    icon: <FaJs />,
    heading: "CORE LANGUAGE • INTERVIEW PREPARATION",
    title: "JavaScript",
    subTitle: "Interview Questions",
    desc: "Prepare for JavaScript interviews with core concepts, functions, closures, asynchronous programming, browser APIs, output-based questions and frequently asked coding problems.",
    tags: {
      first: "Core JavaScript",
      sec: "90 Important Questions",
      third: "Coding Practice",
    },
  };

  const overviewData = [
    {
      id: 1,
      icon: <FaBookOpen />,
      title: "Study Guide",
      description: "JavaScript Interview Preparation",
    },
    {
      id: 2,
      icon: <FaCode />,
      title: "90 Questions",
      description: "65 Core Concepts + 25 Coding Problems",
    },
    {
      id: 3,
      icon: <FaLaptopCode />,
      title: "Focus Areas",
      description: "Core JS • Async • DOM • Problem Solving",
    },
  ];

  const sidebarQuestions = jsArrQuestions.map((question) => ({
    id: question.id,
    title: question.title,
  }));

  return (
    <MainLayout>
      <Interviewprecontainer>
        <Interviewpreheader headerObj={headerObj} />

        <Interviewpreoverview overviewData={overviewData} />

        <div className="interviewpre-layout">
          <Interviewpresidebar
            title="JavaScript Topics"
            questions={sidebarQuestions}
            note="Practice the coding problems yourself before checking the solutions. Focus on explaining your logic, time complexity and edge cases."
          />

          <div className="interviewpre-content">
            {jsArrQuestions.map((question) => (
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

            <div className="interviewpre-bottom">
              <span>JAVASCRIPT REVISION COMPLETE</span>
              <h2>
                Understand the Concepts • Solve Problems • Crack the Interview
                🚀
              </h2>
              <p>
                Practice coding daily, explain your approach aloud, and always
                consider edge cases and time complexity.
              </p>
            </div>
          </div>
        </div>
      </Interviewprecontainer>
    </MainLayout>
  );
};

export default JavaScriptPage;
