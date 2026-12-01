const Questionheading = ({ number, children }) => (
  <h2 className="interviewpre-question-heading">
    <span>{number}</span>
    {children}
  </h2>
);

export default Questionheading;
