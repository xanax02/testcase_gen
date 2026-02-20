import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  setSelectedConversation,
  loadMessages,
  setIsNewChat,
  setEmbedStatus,
  setFocusedSwaggerConversation,
  swaggerApiJson,
  swaggerApiEndpointJsonData,
  setConvoSwitchLoading,
  setselectedConvoInputType,
  setRegenerateMsgId,
  setNewSwaggerConversationValue,
} from "../store/actions/chatActions";
import {
  setTestCodeSteps,
  setTestTemplateCode,
  setTestTemplateId,
  setTestTemplateSteps,
  setTestcodeTemplateNull,
} from "../store/actions/testcodeActions";
import { fetchTemplateClearResults } from "../store/actions/RagActions";
import { setAPISpecFirstRender } from "../store/actions/apiSpecAction";
import { setApp } from "../store/actions/appActions";
import { setConversations } from "../store/actions/chatActions";
import { CLOSEDRAWER } from "../store/actiontypes";
import { routes } from "../constants/routes";
import constants from "../constants";

// Common function to handle new chat creation
export const useCommonSidebarActions = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleNewChat = (selectedApp) => {
    dispatch(setSelectedConversation(null));
    dispatch(loadMessages(null));
    dispatch(setIsNewChat(true));
    dispatch(setEmbedStatus(false));
    dispatch(setFocusedSwaggerConversation(null));
    dispatch(swaggerApiJson(false));
    dispatch(swaggerApiEndpointJsonData(false));

    if (selectedApp) navigate(routes[selectedApp]?.NEW_CHAT);
    else navigate(routes.ROOT);

    dispatch({ type: CLOSEDRAWER });
    dispatch(setConvoSwitchLoading(false));

    if (selectedApp === constants.CHATBOT) {
      dispatch(setselectedConvoInputType(null));
    }

    if (selectedApp === constants.TESTCODE_GENERATION) {
      dispatch(setTestCodeSteps(null));
      dispatch(setTestcodeTemplateNull());
      dispatch(setTestTemplateCode(null));
      dispatch(setTestTemplateSteps(null));
      dispatch(setTestTemplateId(null));
      dispatch(fetchTemplateClearResults());
    }

    dispatch(setRegenerateMsgId(null));
  };

  const handleAddSwagger = (selectedApp) => {
    dispatch(setNewSwaggerConversationValue(true));
    dispatch(setSelectedConversation(null));
    dispatch(loadMessages(null));
    dispatch(setIsNewChat(true));
    dispatch(setEmbedStatus(false));
    dispatch(swaggerApiJson(false));
    dispatch(swaggerApiEndpointJsonData(false));
    dispatch(setFocusedSwaggerConversation(null));

    if (selectedApp) navigate(routes[selectedApp]?.NEW_SWAGGER_CHAT);
    else navigate(routes.ROOT);
  };

  const handleSidebarMinimize = () => {
    dispatch({ type: CLOSEDRAWER });
  };

  const handleAppSelection = (enabledApps, isFileUploading) => {
    if (!isFileUploading && Object.keys(enabledApps)?.length > 1) {
      dispatch(setApp(null));
      dispatch(setConversations(null));
      dispatch(setConvoSwitchLoading(false));
      navigate(routes.ROOT);
    }
    dispatch(setApp(null));
    dispatch({ type: CLOSEDRAWER });
    dispatch(setAPISpecFirstRender(true));
  };

  return {
    handleNewChat,
    handleAddSwagger,
    handleSidebarMinimize,
    handleAppSelection,
  };
};

// Common function to format app names
export const formatAppName = (appName) => {
  if (!appName) return "";
  return appName
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

// Common function to handle title updates
export const useCommonTitleActions = () => {
  const dispatch = useDispatch();

  const updateTitle = (
    conv,
    inputValue,
    selectedProjectId,
    setUpdatedSwaggerTitle,
    setUpdatedTitle,
    setUpdatedConvo,
    setIsUpdating,
  ) => {
    if (inputValue?.length > 0 && inputValue !== conv.title) {
      if (conv?.swagger_url) {
        dispatch(setUpdatedSwaggerTitle(conv, inputValue, selectedProjectId));
      } else {
        dispatch(setUpdatedTitle(conv, inputValue, selectedProjectId));
      }
      dispatch(setUpdatedConvo(conv));
    } else {
      dispatch(setIsUpdating(null));
    }
  };

  const handleKeyPress = (
    event,
    conv,
    inputValue,
    selectedProjectId,
    setUpdatedSwaggerTitle,
    setUpdatedTitle,
    setUpdatedConvo,
    setIsUpdating,
  ) => {
    if (event.key === "Escape") {
      dispatch(setIsUpdating(null));
    }
    if (event.key === "Enter") {
      updateTitle(
        conv,
        inputValue,
        selectedProjectId,
        setUpdatedSwaggerTitle,
        setUpdatedTitle,
        setUpdatedConvo,
        setIsUpdating,
      );
    }
  };

  return {
    updateTitle,
    handleKeyPress,
  };
};
