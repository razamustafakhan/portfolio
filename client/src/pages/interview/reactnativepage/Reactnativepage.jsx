import React from "react";
import { FaMobileAlt, FaCode, FaBookOpen, FaLaptopCode } from "react-icons/fa";

import MainLayout from "../../../layouts/MainLayout";
import Interviewprecontainer from "../../../components/interview-preparation/Interviewprecontainer";
import Interviewpreheader from "../../../components/interview-preparation/Interviewpreheader";
import Interviewpreoverview from "../../../components/interview-preparation/Interviewpreoverview";
import Interviewpresidebar from "../../../components/interview-preparation/Interviewpresidebar";
import Questionheading from "../../../components/interview-preparation/Questionheading";
import Codeexample from "../../../components/interview-preparation/Codeexample";
import Interviewtip from "../../../components/interview-preparation/InterviewTip";

import { reactNativeArrQuestions } from "../../../question-array/react-native-array";

const headerObj = {
  icon: <FaMobileAlt />,
  heading: "React Native Interview Preparation",
  title: "React Native Interview Questions and Answers",
  subTitle:
    "Prepare for React Native interviews with important concepts, practical examples, and frequently asked coding questions.",
  desc: "Learn React Native fundamentals, components, hooks, navigation, API integration, styling, performance optimization, native device features, and real-world mobile application development.",
  tags: {
    first: "React Native",
    sec: "Mobile Development",
    third: "Interview Preparation",
  },
};

const overviewData = [
  {
    id: 1,
    icon: <FaBookOpen />,
    title: "React Native Fundamentals",
    description:
      "Understand React Native architecture, components, JSX, props, state, styling, and the fundamentals of mobile development.",
  },
  {
    id: 2,
    icon: <FaCode />,
    title: "Hooks and Navigation",
    description:
      "Learn React Hooks, lifecycle concepts, React Navigation, stack navigation, tab navigation, and passing parameters.",
  },
  {
    id: 3,
    icon: <FaLaptopCode />,
    title: "Practical Coding",
    description:
      "Practice API integration, FlatList, forms, authentication, local storage, reusable components, and real-world problems.",
  },
];

const sidebarQuestions = reactNativeArrQuestions.map((question) => ({
  id: question.id,
  title: question.title,
}));

const Reactnativepage = () => {
  return (
    <MainLayout>
      <Interviewprecontainer>
        <Interviewpreheader headerObj={headerObj} />

        <Interviewpreoverview overviewData={overviewData} />

        <div className="interviewpre-layout">
          <Interviewpresidebar
            title="React Native Topics"
            questions={sidebarQuestions}
            note="Revise the fundamentals first, then practice hooks, navigation, API integration, and mobile coding problems."
          />

          <div className="interviewpre-content">
            {reactNativeArrQuestions.map((question) => (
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
            <h3>REACT NATIVE REVISION COMPLETE</h3>
            <p>
              Keep practicing concepts and building mobile applications.
              Understanding the code is more important than memorizing answers.
            </p>
          </div>
        </div>
      </Interviewprecontainer>
    </MainLayout>
  );
};

export default Reactnativepage;
