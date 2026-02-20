import { faFileAlt as faRegFileAlt } from "@fortawesome/free-regular-svg-icons";
import { faCode, faList, faRobot } from "@fortawesome/free-solid-svg-icons";
import constants from "../constants";
import { faWindowRestore } from "@fortawesome/free-regular-svg-icons";
import { faUikit } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export const appLogo = (appDetail, enabledApps) => {
  if (!appDetail) return null;
  const logos = {
    [constants.CHATBOT]: faRobot,
    [constants.TESTCASE_GENERATION]: faList,
    [constants.TESTCODE_GENERATION]: faCode,
    [constants.INTERVIEW_QUESTION]: faRegFileAlt,
    [constants.RESUME_RATING]: faRegFileAlt,
    [constants.USER_STORY_APP]: faWindowRestore,
    [constants.UI_AUTOMATION_APP]: faUikit,
  };
  return (
    <>
      {enabledApps &&
        enabledApps[constants[appDetail]] !== undefined &&
        enabledApps[constants[appDetail]] != null && (
          <div className={"selection__outer-box--container"}>
            <FontAwesomeIcon
              className="selection__outer-box--icon"
              icon={logos[appDetail]}
            />
          </div>
        )}
    </>
  );
};
