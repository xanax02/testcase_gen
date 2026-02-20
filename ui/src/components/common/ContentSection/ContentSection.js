import React, { useEffect } from "react";
import { useSelector } from "react-redux/es/hooks/useSelector";

import "./ContentSection.scss";
import ChatWindow from "../../chat-feature/ChatWindow/ChatWindow";
import {
  selectConversations,
  selectConvoSwitchLoading,
  selectMessages,
} from "../../../store/selectors/chatSelectors";
import Spinner from "../Spinner/Spinner";
import { selectIsSidebarDisappeared } from "../../../store/selectors/drawerSelectors";
import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  loadConversations,
  setSelectedConversation,
} from "../../../store/actions/chatActions";
import { setApp } from "../../../store/actions/appActions";
import constants from "../../../constants";
import { selectSelectedApp } from "../../../store/selectors/appSelector";
import { selectUserProfile, selectProjectId } from "../../../store/selectors/RagSelectors";

const ContentSection = () => {
  //if conv id is in URL parameter render ChatWindow otherwise EmptyChatWindow

  const dispatch = useDispatch();
  const selectedApp = useSelector(selectSelectedApp);

  const convoMessages = useSelector((state) => selectMessages(state));
  const convoSwitchLoading = useSelector((state) =>
    selectConvoSwitchLoading(state),
  );
  const isSidebarDisappeared = useSelector(selectIsSidebarDisappeared);
  const conversations = useSelector(selectConversations);

  const projectDetails = useSelector(selectUserProfile);
  const projectId = useSelector(selectProjectId);

  const location = useLocation();

  // after refresh it should fetch selected app on basis of url when sidebar is not visible
  useEffect(() => {
    if (isSidebarDisappeared) {
      const url_path = location.pathname;
      const urlSelectedApp = url_path.split("/")[1];
      if (urlSelectedApp === "cb") dispatch(setApp(constants.CHATBOT));
      else if (urlSelectedApp === "chat") {
        dispatch(setApp(constants.TESTCASE_GENERATION));
      } else if (urlSelectedApp === "tc") {
        dispatch(setApp(constants.TESTCODE_GENERATION));
      } else if (urlSelectedApp === "resume") {
        dispatch(setApp(constants.RESUME_RATING));
      } else if (urlSelectedApp === "interview") {
        dispatch(setApp(constants.INTERVIEW_QUESTION));
      }
    }
  }, [location.pathname, isSidebarDisappeared]);

  useEffect(() => {
    if (selectedApp) {
      if (selectedApp === constants.USER_STORY_APP || selectedApp === constants.CHATBOT || selectedApp === constants.INTERVIEW_QUESTION || selectedApp ===  constants.RESUME_RATING) {

        dispatch(loadConversations());

      } else if (projectDetails?.id && projectDetails?.current_project) { // Only run if projectDetails is available
        dispatch(loadConversations(projectDetails.id, projectDetails.current_project));
      }
    }
  }, [selectedApp, projectId, projectDetails]);

  // if sidebar is not mounted then need to call setSelectedConversation explicitly
  useEffect(() => {
    if (isSidebarDisappeared && !convoMessages && conversations?.length > 0) {
      const url_path = location?.pathname;
      const inUrlConversationId = url_path.substring(
        url_path?.lastIndexOf("/") + 1,
      );
      const selectedUrlConversation = conversations?.find(
        (conv) => conv?.conversation_id === inUrlConversationId,
      );
      if (selectedUrlConversation) {
        dispatch(setSelectedConversation(selectedUrlConversation));
      }
    }
  }, [isSidebarDisappeared, conversations]);

  if (!selectedApp || (convoSwitchLoading  && (!projectDetails && (selectedApp === constants.TESTCASE_GENERATION || selectedApp === constants.TESTCODE_GENERATION)))) {
    return <Spinner />;
  }

  return <ChatWindow convoMessages={convoMessages} />;
};

export default ContentSection;
