import React from "react";
import { FaLaptopCode } from "react-icons/fa";

const Interviewfooter = () => {
  return (
    <section className="learning-banner">
      <div className="learning-icon">
        <FaLaptopCode />
      </div>

      <div className="learning-content">
        <h3>Keep Learning. Keep Growing.</h3>
        <p>
          Consistency is the key to cracking technical interviews. Understand
          concepts, practice examples and build confidence.
        </p>
      </div>

      <div className="learning-decoration">✦</div>
    </section>
  );
};

export default Interviewfooter;
