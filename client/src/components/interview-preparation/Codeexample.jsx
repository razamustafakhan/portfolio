const Codeexample = ({ children }) => (
  <pre className="interviewpre-code">
    <div className="code-topbar">
      <div className="code-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <span>MongoDB Query</span>
    </div>
    <code>{children.trim()}</code>
  </pre>
);

export default Codeexample;
