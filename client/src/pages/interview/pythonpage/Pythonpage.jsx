import React from "react";
import { FaPython, FaCode, FaBookOpen, FaLaptopCode } from "react-icons/fa";

import MainLayout from "../../../layouts/MainLayout";

import Interviewprecontainer from "../../../components/interview-preparation/Interviewprecontainer";
import Interviewpreheader from "../../../components/interview-preparation/Interviewpreheader";
import Interviewpreoverview from "../../../components/interview-preparation/Interviewpreoverview";
import Interviewpresidebar from "../../../components/interview-preparation/Interviewpresidebar";
import Questionheading from "../../../components/interview-preparation/Questionheading";
import Codeexample from "../../../components/interview-preparation/Codeexample";
import Interviewtip from "../../../components/interview-preparation/InterviewTip";

import { pythonArrQuestions } from "../../../question-array/python-array";

const headerObj = {
  icon: <FaPython />,
  heading: "PROGRAMMING LANGUAGE INTERVIEW PREPARATION",
  title: "Python",
  subTitle: "Interview Questions",
  desc: "Prepare for Python interviews with detailed explanations, practical programming examples, OOP concepts, data structures, decorators, generators, exception handling and frequently asked coding problems.",
  tags: {
    first: "Python",
    sec: "Core Programming",
    third: "Coding Problems",
  },
};

const overviewData = [
  {
    id: 1,
    icon: <FaBookOpen />,
    title: "Python Fundamentals",
    description:
      "Understand Python syntax, data types, variables, operators, functions and core programming concepts.",
  },
  {
    id: 2,
    icon: <FaCode />,
    title: "Advanced Python",
    description:
      "Prepare OOP, decorators, generators, iterators, memory management and exception handling.",
  },
  {
    id: 3,
    icon: <FaLaptopCode />,
    title: "Coding Practice",
    description:
      "Solve frequently asked string, list, dictionary, number and logical programming problems.",
  },
];

const Pythonpage = () => {
  return (
    <MainLayout>
      <Interviewprecontainer>
        {/* PAGE HEADER */}
        <Interviewpreheader headerObj={headerObj} />

        {/* OVERVIEW */}
        <Interviewpreoverview overviewData={overviewData} />

        {/* MAIN CONTENT */}
        <div className="interviewpre-layout">
          {/* SIDEBAR */}
          <Interviewpresidebar
            title="Python Topics"
            questions={pythonArrQuestions.map((question) => ({
              id: question.id,
              title: question.title,
            }))}
            note="Prepare every topic carefully. Understand the explanation, practise the code yourself and revise the important interview points."
          />

          {/* QUESTIONS */}
          <div className="interviewpre-content">
            {pythonArrQuestions.map((question) => (
              <section
                className="interviewpre-question"
                id={question.id}
                key={question.id}
              >
                <Questionheading number={question.number}>
                  {question.title}
                </Questionheading>

                {/* DESCRIPTION */}
                {question.description?.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                {/* UNORDERED LIST */}
                {question.list && (
                  <ul>
                    {question.list.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                )}

                {/* ORDERED LIST */}
                {question.orderedList && (
                  <ol>
                    {question.orderedList.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ol>
                )}

                {/* TABLE */}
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

                {/* CODE EXAMPLES */}
                {question.examples?.map((example) => (
                  <div key={example.id} id={example.id}>
                    <div className="interviewpre-subtitle">
                      {example.number}. {example.subtitle}
                    </div>

                    <Codeexample>{example.code}</Codeexample>

                    {example.description && <p>{example.description}</p>}
                  </div>
                ))}

                {/* NOTE */}
                {question.note && (
                  <div className="interviewpre-note">{question.note}</div>
                )}

                {/* WARNING */}
                {question.warning && (
                  <div className="interviewpre-warning">
                    <strong>Important:</strong>
                    <p>{question.warning}</p>
                  </div>
                )}

                {/* INTERVIEW TIP */}
                {question.tip && <Interviewtip>{question.tip}</Interviewtip>}
              </section>
            ))}
          </div>
        </div>

        {/* BOTTOM REVISION SECTION */}
        <div className="interviewpre-bottom">
          <h2>PYTHON REVISION COMPLETE</h2>
          <p>
            Understand the Fundamentals • Master OOP • Practise Coding Problems
            🚀
          </p>
        </div>
      </Interviewprecontainer>
    </MainLayout>
  );
};

export default Pythonpage;
