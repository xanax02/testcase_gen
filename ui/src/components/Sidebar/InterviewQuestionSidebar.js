import { useSelector } from "react-redux";
import { selectSelectedApp } from "../../store/selectors/appSelector";
import MinimalSidebar from "./MinimalSidebar";

const InterviewQuestionSidebar = () => {
  const selectedApp = useSelector(selectSelectedApp);

  return <MinimalSidebar selectedApp={selectedApp} />;
};

export default InterviewQuestionSidebar;
