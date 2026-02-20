import React, { useEffect, useMemo } from "react";
import "./AppSelection.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBookOpenReader,
  faClipboardQuestion,
  faCode,
  faFileAlt,
  faList,
  faRobot,
  faWindowRestore,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setApp } from "../../store/actions/appActions";
import constants from "../../constants";
import { routes } from "../../constants/routes";
import {
  setConversations,
  setMessages,
  setselectedConvoInputType,
} from "../../store/actions/chatActions";
import { selectEnabledApps } from "../../store/selectors/appSelector";
import DataUsage from "../DataUsage/DataUsage";
import { loadDataUsage } from "../../store/actions/dataUsageAction";
import { faUikit } from "@fortawesome/free-brands-svg-icons";
import InfoTooltip from "../common/InfoTooltip";

const AppSelection = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const enabledApps = useSelector(selectEnabledApps);

  const { data, isLoading, error } = useSelector((state) => ({
    data: state.dataUsageReducer.dataUsage,
    isLoading: state.dataUsageReducer.isLoading,
    error: state.dataUsageReducer.error,
  }));

  useEffect(() => {
    dispatch(loadDataUsage());
    dispatch(setConversations(null));
    dispatch(setApp(null));
    dispatch(setMessages([]));
  }, [dispatch]);

  const appSelectionHandler = (value, link = "") => {
    if (link?.length > 0) {
      window.location.href = link;
      return;
    }
    if (
      value === constants.CHATBOT ||
      value === constants.TESTCODE_GENERATION ||
      value === constants.RESUME_RATING ||
      value === constants.USER_STORY_APP
    ) {
      dispatch(setselectedConvoInputType(null));
    }
    dispatch(setApp(value));
    if (value) navigate(routes[value]?.NEW_CHAT);
    else navigate(routes.ROOT);
  };

  const renderDataUsage = (isLoading, error, data) => {
    if (isLoading) {
      return <p></p>;
    }
    if (error) {
      return <p> </p>;
    }
    return <DataUsage data={data} />;
  };

  const logos = useMemo(() => {
    return {
      [constants.CHATBOT]: faRobot,
      [constants.TESTCASE_GENERATION]: faList,
      [constants.TESTCODE_GENERATION]: faCode,
      [constants.RESUME_RATING]: faFileAlt,
      [constants.INTERVIEW_QUESTION]: faClipboardQuestion,
      [constants.UI_AUTOMATION_APP]: faUikit,
      [constants.USER_STORY_APP]: faWindowRestore,
      [constants.COURSE_GENERATION]: faBookOpenReader,
    };
  }, [enabledApps]);

  // Descriptions for the Info Tooltips
  const appDescriptions = {
    [constants.CHATBOT]: "Interact with an AI assistant for general queries and tasks.",
    [constants.TESTCASE_GENERATION]: "Automatically generate comprehensive test cases based on your requirements.",
    [constants.TESTCODE_GENERATION]: "Generates new test code from existing test scripts to accelerate testing.",
    [constants.RESUME_RATING]: "Analyze resumes and match them against job descriptions.",
    [constants.INTERVIEW_QUESTION]: "Generate relevant interview questions based on job descriptions.",
    [constants.UI_AUTOMATION_APP]: "Generate UI test scripts based on test case description.",
    [constants.USER_STORY_APP]: "Create, refine, and manage agile user stories effectively.",
    [constants.COURSE_GENERATION]: "Generate structured course content and learning materials.",
  };

  return (
    <div className="selection__container">
      {enabledApps &&
        Object.keys(enabledApps)?.length > 0 &&
        Object.keys(enabledApps).map((key) => {
          return (
            <div
              key={key}
              className={"selection__outer-box "}
              onClick={() =>
                appSelectionHandler(
                  constants[key],
                  enabledApps[key].length > 0 ? enabledApps[key] : ""
                )
              }
            >
              <div className={"selection__outer-box--container"}>
                <FontAwesomeIcon
                  className="selection__outer-box--icon"
                  icon={logos[key]}
                />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <p className="selection__outer-box--text">
                    {constants.appTileName[key]}
                  </p>
                  <div onClick={(e) => e.stopPropagation()} style={{ marginLeft: '5px' }}>
                    <InfoTooltip content={appDescriptions[key] || "Launch this application."} />
                  </div>
                </div>
                {renderDataUsage(isLoading, error, data[constants[key]])}
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default AppSelection;