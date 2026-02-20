import { useSelector } from "react-redux";
import { selectSelectedApp } from "../../store/selectors/appSelector";
import MinimalSidebar from "./MinimalSidebar";

const ResumeRatingSidebar = () => {
  const selectedApp = useSelector(selectSelectedApp);

  return <MinimalSidebar selectedApp={selectedApp} />;
};

export default ResumeRatingSidebar;
