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
    <div className="interview-page">
      <Navbar />

      <main className="interview-container">
        {/* Hero Section */}
        <section className="interview-hero">
          <div className="hero-content">
            <span className="hero-badge">
              <FaCode /> TECHNICAL LEARNING HUB
            </span>

            <h1>
              Interview <span>Preparation</span>
            </h1>

            <p>
              Learn, practice and master the technologies that matter. Explore
              carefully organized interview questions and strengthen your
              technical knowledge.
            </p>

            <a href="#subjects" className="hero-button">
              Explore Subjects <FaArrowRight />
            </a>
          </div>

          <div className="hero-decoration hero-circle-one"></div>
          <div className="hero-decoration hero-circle-two"></div>
        </section>

        {/* Heading */}
        <section className="subject-section" id="subjects">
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
              <Link
                to={subject.path}
                className={`subject-card ${subject.color}`}
                key={subject.name}
              >
                <div className="card-top">
                  <div className="subject-icon">{subject.icon}</div>

                  <span className="card-number">0{index + 1}</span>
                </div>

                <span className="subject-subtitle">{subject.subtitle}</span>

                <h3>{subject.name}</h3>

                <p className="subject-description">{subject.description}</p>

                <div className="topic-list">
                  {subject.topics.map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>

                <div className="card-footer">
                  <span>Explore {subject.name}</span>
                  <FaArrowRight className="card-arrow" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Learning Banner */}
        <section className="learning-banner">
          <div className="learning-icon">
            <FaLaptopCode />
          </div>

          <div className="learning-content">
            <h3>Keep Learning. Keep Growing.</h3>
            <p>
              Consistency is the key to cracking technical interviews.
              Understand concepts, practice examples and build confidence.
            </p>
          </div>

          <div className="learning-decoration">✦</div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default InterView;
