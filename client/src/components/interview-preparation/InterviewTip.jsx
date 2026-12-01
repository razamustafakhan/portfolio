import { FaLightbulb } from "react-icons/fa";

const Interviewtip = ({ children }) => (
  <div className="mongo-interview-tip">
    <FaLightbulb />
    <p>{children}</p>
  </div>
);

export default Interviewtip;
