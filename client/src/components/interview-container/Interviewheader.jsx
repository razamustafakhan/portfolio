import React from "react";
import { FaArrowRight, FaCode } from "react-icons/fa";

const Interviewheader = () => {
  return (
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
          carefully organized interview questions and strengthen your technical
          knowledge.
        </p>

        <a href="#subjects" className="hero-button">
          Explore Subjects <FaArrowRight />
        </a>
      </div>

      <div className="hero-decoration hero-circle-one"></div>
      <div className="hero-decoration hero-circle-two"></div>
    </section>
  );
};

export default Interviewheader;
