import React from "react";
import { Link } from "react-router-dom";
import {
  FaJs,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaArrowRight,
  FaBookOpen,
  FaCode,
  FaLaptopCode,
} from "react-icons/fa";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import "./interview.css";
import Interviewcontainer from "../../components/interview-container/Interviewcontainer";
import MainLayout from "../../layouts/MainLayout";
import Interviewfooter from "../../components/interview-container/Interviewfooter";
import Interviewcard from "../../components/interview-container/Interviewcard";
import Interviewheader from "../../components/interview-container/Interviewheader";

const subjects = [
  {
    name: "JavaScript",
    subtitle: "Core Programming",
    path: "/interview-preparation/javascript",
    icon: <FaJs />,
    description:
      "Master JavaScript fundamentals, ES6+, closures, promises, async/await and coding challenges.",
    topics: ["ES6+", "Closures", "Promises", "Async/Await"],
    questions: "Core Concepts",
    color: "javascript",
  },
  {
    name: "React.js",
    subtitle: "Frontend Development",
    path: "/interview-preparation/react",
    icon: <FaReact />,
    description:
      "Explore React components, hooks, props, state, lifecycle, routing and performance optimization.",
    topics: ["Hooks", "Components", "Props", "Redux"],
    questions: "Frontend Concepts",
    color: "react",
  },
  {
    name: "Express.js",
    subtitle: "Backend Development",
    path: "/interview-preparation/express",
    icon: <FaNodeJs />,
    description:
      "Learn Express routing, middleware, REST APIs, authentication and backend architecture.",
    topics: ["Middleware", "Routing", "REST APIs", "JWT"],
    questions: "Backend Concepts",
    color: "express",
  },
  {
    name: "MongoDB",
    subtitle: "Database Management",
    path: "/interview-preparation/mongodb",
    icon: <FaDatabase />,
    description:
      "Practice MongoDB queries, operators, aggregation pipelines, indexing and database concepts.",
    topics: ["Queries", "Operators", "Aggregation", "Indexing"],
    questions: "Database Concepts",
    color: "mongodb",
  },
];

const InterView = () => {
  return (
    <MainLayout>
      <Interviewcontainer>
        {/* Hero Section */}
        <Interviewheader />

        {/* Heading */}
        <section className="subject-section">
          <div className="section-heading">
            <div>
              <span className="section-label">EXPLORE TECHNOLOGIES</span>
              <h2>
                Choose Your <span>Subject</span>
              </h2>
              <p>
                Select a technology and start preparing for your next interview.
              </p>
            </div>

            <div className="heading-icon">
              <FaBookOpen />
            </div>
          </div>

          {/* Subject Cards */}
          <div className="subject-grid">
            {subjects.map((subject, index) => (
              <Interviewcard
                subject={subject}
                key={subject.name}
                index={index}
              />
            ))}
          </div>
        </section>

        {/* Learning Banner */}
        <Interviewfooter />
      </Interviewcontainer>
    </MainLayout>
  );
};

export default InterView;
