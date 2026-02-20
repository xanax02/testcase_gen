import constants from "../../constants";
import { TestcodeSidebar } from "../common/TestcodeSidebar/TestcodeSidebar";
import ChatbotSidebar from "./ChatbotSidebar";
import TestcaseGenerationSidebar from "./TestcaseGenerationSidebar";
import UserStorySidebar from "./UserStorySidebar";
import InterviewQuestionSidebar from "./InterviewQuestionSidebar";
import ResumeRatingSidebar from "./ResumeRatingSidebar";
import useSelectedApp from "../../hooks/useSelectedApp";
import Navbar from "../common/Navbar/Navbar";

const AppSpecificSidebar = () => {
  // const selectedApp = useSelector(selectSelectedApp);
  const selectedApp = useSelectedApp();

  const renderSidebar = () => {
    switch (selectedApp) {
      case constants.TESTCODE_GENERATION:
        return <TestcodeSidebar appName={selectedApp} />;
      case constants.CHATBOT:
        return <ChatbotSidebar />;
      case constants.TESTCASE_GENERATION:
        return <TestcaseGenerationSidebar />;
      case constants.USER_STORY_APP:
        return <UserStorySidebar />;
      case constants.INTERVIEW_QUESTION:
        return <InterviewQuestionSidebar />;
      case constants.RESUME_RATING:
        return <ResumeRatingSidebar />;

      default:
        return <Navbar />;
    }
  };

  return <>{renderSidebar()}</>;
};

export default AppSpecificSidebar;
