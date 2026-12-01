import React from "react";
import { FaDatabase, FaCode, FaBookOpen, FaLaptopCode } from "react-icons/fa";

import MainLayout from "../../../layouts/MainLayout";
import Interviewprecontainer from "../../../components/interview-preparation/Interviewprecontainer";
import Interviewpreheader from "../../../components/interview-preparation/Interviewpreheader";
import Interviewpreoverview from "../../../components/interview-preparation/Interviewpreoverview";
import Interviewpresidebar from "../../../components/interview-preparation/Interviewpresidebar";
import Questionheading from "../../../components/interview-preparation/Questionheading";
import Codeexample from "../../../components/interview-preparation/Codeexample";
import Interviewtip from "../../../components/interview-preparation/InterviewTip";

import { sqlArrQuestions } from "../../../question-array/sql-array";

const headerObj = {
  icon: <FaDatabase />,
  heading: "SQL Interview Preparation",
  title: "SQL Interview Questions and Answers",
  subTitle:
    "Prepare for SQL interviews with important database concepts, queries, examples, and frequently asked practical problems.",
  desc: "Learn SQL fundamentals, database concepts, joins, subqueries, constraints, keys, normalization, indexes, transactions, window functions, CTEs, query optimization, and real-world SQL coding problems.",
  tags: {
    first: "SQL",
    sec: "Database Management",
    third: "Interview Preparation",
  },
};

const overviewData = [
  {
    id: 1,
    icon: <FaBookOpen />,
    title: "SQL Fundamentals",
    description:
      "Understand databases, SQL commands, data types, keys, constraints, filtering, grouping, and aggregate functions.",
  },
  {
    id: 2,
    icon: <FaCode />,
    title: "Advanced SQL",
    description:
      "Learn joins, subqueries, CTEs, window functions, indexes, normalization, views, and transactions.",
  },
  {
    id: 3,
    icon: <FaLaptopCode />,
    title: "Practical SQL Queries",
    description:
      "Practice second-highest salary, duplicate records, department-wise queries, ranking, pagination, and other interview problems.",
  },
];

const sidebarQuestions = sqlArrQuestions.map((question) => ({
  id: question.id,
  title: question.title,
}));

const Sqlpage = () => {
  return (
    <MainLayout>
      <Interviewprecontainer>
        <Interviewpreheader headerObj={headerObj} />

        <Interviewpreoverview overviewData={overviewData} />

        <div className="interviewpre-layout">
          <Interviewpresidebar
            title="SQL Topics"
            questions={sidebarQuestions}
            note="Start with SQL fundamentals, understand joins and subqueries, then practice advanced queries and real interview problems."
          />

          <div className="interviewpre-content">
            {sqlArrQuestions.map((question) => (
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
                          {question.table.headers.map((header, index) => (
                            <th key={index}>{header}</th>
                          ))}
                        </tr>
                      </thead>

                      <tbody>
                        {question.table.rows.map((row, rowIndex) => (
                          <tr key={rowIndex}>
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

        <div className="interviewpre-bottom">
          <div>
            <h3>SQL REVISION COMPLETE</h3>
            <p>
              Practice writing queries, understand how databases work, and focus
              on solving real-world database problems.
            </p>
          </div>
        </div>
      </Interviewprecontainer>
    </MainLayout>
  );
};

export default Sqlpage;
