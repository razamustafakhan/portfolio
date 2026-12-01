import React from "react";
import { Link } from "react-router-dom";
import {
  FaDatabase,
  FaArrowLeft,
  FaArrowRight,
  FaCode,
  FaBookOpen,
  FaCheckCircle,
  FaTerminal,
  FaLightbulb,
  FaLayerGroup,
} from "react-icons/fa";

import MainLayout from "../../../layouts/MainLayout";
import Interviewprecontainer from "../../../components/interview-preparation/Interviewprecontainer";
import Interviewpreheader from "../../../components/interview-preparation/Interviewpreheader";
import mongoArrQuestions from "../../../question-array/mongodb-array";
import Questionheading from "../../../components/interview-preparation/Questionheading";
import Codeexample from "../../../components/interview-preparation/Codeexample";
import Interviewtip from "../../../components/interview-preparation/InterviewTip";
import Interviewpreoverview from "../../../components/interview-preparation/Interviewpreoverview";
import Interviewpresidebar from "../../../components/interview-preparation/Interviewpresidebar";

const Mongodbpage = () => {
  const questions = [
    { id: "basics", title: "MongoDB Basics" },
    { id: "find", title: "Find Documents" },
    { id: "operators", title: "Comparison Operators" },
    { id: "count", title: "Count Documents" },
    { id: "and", title: "$and Operator" },
    { id: "ne", title: "$ne Operator" },
    { id: "crud", title: "CRUD Operations" },
    { id: "logical", title: "Logical Operators" },
    { id: "sort", title: "Sort, Limit & Skip" },
    { id: "projection", title: "Projection" },
    { id: "arrays", title: "Array Queries" },
    { id: "aggregation", title: "Aggregation" },
    { id: "indexing", title: "Indexing" },
  ];
  const overviewData = [
    {
      id: "topics",
      icon: <FaBookOpen />,
      title: "13 Topics",
      description: "Learning sections",
    },
    {
      id: "practical",
      icon: <FaCode />,
      title: "Practical",
      description: "Query examples",
    },
    {
      id: "interview",
      icon: <FaTerminal />,
      title: "Interview",
      description: "Important concepts",
    },
  ];

  return (
    <MainLayout>
      <Interviewprecontainer>
        {/* PAGE HEADER */}

        <Interviewpreheader
          headerObj={{
            icon: <FaDatabase />,
            heading: "DATABASE INTERVIEW PREPARATION",
            title: "MongoDB",
            subTitle: "Interview Questions",
            desc: "Master MongoDB from fundamentals to advanced queries. Learn operators, document filtering, aggregation, indexing and real-world database concepts with practical examples.",
            tags: {
              first: "MongoDB",
              sec: "NoSQL Database",
              third: "Practical Queries",
            },
          }}
        />

        {/* QUICK INFORMATION */}
        <Interviewpreoverview overviewData={overviewData} />

        {/* PAGE CONTENT */}
        <div className="interviewpre-layout">
          {/* SIDEBAR */}
          <Interviewpresidebar
            title="MongoDB Topics"
            questions={questions}
            note="Practice every query yourself to improve your MongoDB skills."
          />

          {/* MAIN QUESTIONS */}
          <div className="interviewpre-content">
            {mongoArrQuestions.map((question) => (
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

export default Mongodbpage;
