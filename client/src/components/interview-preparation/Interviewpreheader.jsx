import React from "react";

const Interviewpreheader = ({ headerObj }) => {
  const {
    icon,
    heading,
    title,
    subTitle,
    desc,
    tags: { first, sec, third },
  } = headerObj;
  return (
    <section className="interviewpre-hero">
      <div className="interviewpre-hero-content">
        <span className="interviewpre-badge">
          {icon}
          {heading}
        </span>

        <h1>
          {title} <span>{subTitle}</span>
        </h1>

        <p>{desc}</p>

        <div className="interviewpre-hero-tags">
          <span>{first}</span>
          <span>{sec}</span>
          <span>{third}</span>
        </div>
      </div>

      <div className="interviewpre-hero-icon">{icon}</div>
    </section>
  );
};

export default Interviewpreheader;
