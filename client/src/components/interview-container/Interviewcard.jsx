import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const Interviewcard = ({ subject, index }) => {
  return (
    <Link to={subject.path} className={`subject-card ${subject.color}`}>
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
  );
};

export default Interviewcard;
