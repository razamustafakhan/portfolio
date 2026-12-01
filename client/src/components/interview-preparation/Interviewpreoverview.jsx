import React from "react";

const Interviewpreoverview = ({ overviewData }) => {
  return (
    <section className="interviewpre-overview">
      {overviewData.map((item) => (
        <div className="overview-card" key={item.id}>
          {item.icon}

          <div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Interviewpreoverview;
