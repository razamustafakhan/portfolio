import React from "react";
import { FaLayerGroup, FaLightbulb } from "react-icons/fa";

const Interviewpresidebar = ({ title, questions, note }) => {
  return (
    <aside className="interviewpre-sidebar">
      <div className="sidebar-heading">
        <FaLayerGroup />
        <h3>{title}</h3>
      </div>

      <nav>
        {questions.map((question, index) => (
          <a
            href={`#${question.id}`}
            key={question.id}
            className="interviewpre-sidebar-link"
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            {question.title}
          </a>
        ))}
      </nav>

      <div className="sidebar-note">
        <FaLightbulb />
        <p>{note}</p>
      </div>
    </aside>
  );
};

export default Interviewpresidebar;
