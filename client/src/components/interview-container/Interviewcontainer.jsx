import React from "react";
import "./interviewcontainer.css";

const Interviewcontainer = ({ children }) => {
  return (
    <div className="interview-page">
      <main className="interview-container">{children}</main>
    </div>
  );
};

export default Interviewcontainer;
