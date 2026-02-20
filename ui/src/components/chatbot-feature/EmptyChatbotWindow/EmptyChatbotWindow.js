import React, { useEffect, useState } from "react";

import "./EmptyChatbotWindow.scss";
import { useDispatch, useSelector } from "react-redux";
import DropDown from "../../common/DropDown/DropDown";
import { ReactComponent as Vector } from "../../../assets/Vector.svg";
import {
  loadConversations,
  loadLLMs,
  loadNewChatBotConv,
  setSelectedConversation,
  setSelectedLLM,
} from "../../../store/actions/chatActions";
import ChatEntityTiles from "../ChatEntityTiles/ChatEntityTiles";
import FileDragger from "../FileDragger/FileDragger";
import URLInput from "../URLInput/URLInput";
import { Button } from "antd";
import {
  selectLLM,
  selectSelectedConvInputType,
  selectSelectedLLM,
} from "../../../store/selectors/chatSelectors";
import {
  selectContinueDisabled,
  selectFileList,
  selectFileUploading,
  selectcbURls,
} from "../../../store/selectors/chatbotSelectors";
import { useNavigate } from "react-router-dom";
import {
  setCbFilesNull,
  setContinueDisabled,
  setFileUploading,
  setUrl,
} from "../../../store/actions/chatbotAction";
import constants from "../../../constants";
import { selectUser } from "../../../store/selectors/authSelectors";
import Spinner from "../../common/Spinner/Spinner";
import Disclaimer from "../../common/Disclaimer/Disclaimer";
import InfoTooltip from "../../common/InfoTooltip";

function EmptyChatbotWindow() {
  const dispatch = useDispatch();
  const llmData = useSelector((state) => selectLLM(state));
  const selectedLLMData = useSelector((state) => selectSelectedLLM(state));
  const selectedLLM = (selected_llm) => {
    return dispatch(setSelectedLLM(selected_llm));
  };
  const selectedConversationInputType = useSelector(
    selectSelectedConvInputType
  );
  const token = sessionStorage.getItem("Token");
  const isFileUploading = useSelector(selectFileUploading);
  const chatbotURLs = useSelector(selectcbURls);
  const chatbotDataFiles = useSelector(selectFileList);
  const continueDisabled = useSelector(selectContinueDisabled);

  const [isDisclaimerClosed, setIsDisclaimerClosed] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      dispatch(loadLLMs());
    }
  }, []);

  useEffect(() => {
    if (
      selectedConversationInputType?.label ===
        constants.CHATBOT_CONVO_TYPES.WEBSITE ||
      selectedConversationInputType?.label ===
        constants.CHATBOT_CONVO_TYPES.YOUTUBE ||
      selectedConversationInputType?.label ===
        constants.CHATBOT_CONVO_TYPES.DRIVE
    ) {
      if (chatbotURLs && !isFileUploading) dispatch(setContinueDisabled(false));
      else dispatch(setContinueDisabled(true));
    } else if (
      selectedConversationInputType?.label ===
        constants.CHATBOT_CONVO_TYPES.PDF ||
      selectedConversationInputType?.label ===
        constants.CHATBOT_CONVO_TYPES.LOCAL_VIDEO ||
      selectedConversationInputType?.label ===
        constants.CHATBOT_CONVO_TYPES.TEXT
    ) {
      if (chatbotDataFiles && chatbotDataFiles.length > 0)
        dispatch(setContinueDisabled(false));
      else dispatch(setContinueDisabled(true));
    }
  }, [chatbotURLs, chatbotDataFiles]);

  const llmMenuItems = llmData?.map((llm) => {
    return { id: llm.llm_id, title: llm.label, status: llm.status };
  });

  //selected dropdown items constants
  const DEFAULT_LLM = llmData && {
    id: llmData[0]?.llm_id,
    title: llmData[0]?.label,
  };

  // callback function for loadNewConvo action
  const callbackLoadNewConv = (respPromise, dispatch, getState) => {
    respPromise
      .then((resp) => {
        if (resp.data?.status?.status_type === "SUCCESS") {
          const user = selectUser(getState());
          dispatch(loadConversations(user.id));
          // /////// below lines needs to have a different logic if using both apps //////////////
          dispatch(setSelectedConversation(resp?.data?.data));
          navigate(`/cb/${resp?.data?.data.conversation_id}`);
        }
      })
      .catch((_) => {
        _;
      })
      .finally(() => {
        dispatch(setFileUploading(false));
        dispatch(setUrl(null));
        dispatch(setCbFilesNull(null));
        dispatch(setContinueDisabled(false));
      });
  };

  const fileDataIncluded =
    selectedConversationInputType?.label ===
      constants.CHATBOT_CONVO_TYPES.PDF ||
    selectedConversationInputType?.label ===
      constants.CHATBOT_CONVO_TYPES.LOCAL_VIDEO ||
    selectedConversationInputType?.label === constants.CHATBOT_CONVO_TYPES.TEXT;

  const handleClick = () => {
    dispatch(setFileUploading(true));
    dispatch(setContinueDisabled(true));
    const title = fileDataIncluded
      ? chatbotDataFiles?.map((file) => file?.name).join(", ")
      : `Chatbot for ${chatbotURLs?.substring(0, 240)}`;

    const convoDetails = {
      title: title,
      status: "active",
      llm: selectedLLMData?.id,
      conversation_input_type: selectedConversationInputType?.id,
      content: fileDataIncluded ? chatbotDataFiles : chatbotURLs,
    };

    dispatch(
      loadNewChatBotConv(convoDetails, callbackLoadNewConv, fileDataIncluded)
    );
  };

  const handleDisclaimerClose = () => {
    setIsDisclaimerClosed(true);
  };

  return (
    <>
      <div className="content__outercontainer">
        <div className={`disclaimer-testcase ${isDisclaimerClosed ? 'no-display' : ''}`}>
          <Disclaimer small={true} closeHandler={handleDisclaimerClose} />
        </div>
        <div className="content__innercontainer">
          <div>
            <div className="dropdown__container--new-chat">
              {llmData ? (
                <DropDown
                  disabled={false}
                  prefix_icon={<Vector />}
                  placeholder={"Select Large Language Model"}
                  dataSetter={selectedLLM}
                  dataLoader={loadLLMs}
                  selectedItem={selectedLLMData ? selectedLLMData : DEFAULT_LLM}
                  menuItems={llmMenuItems}
                  entityText={
                    <span style={{ display: 'flex', alignItems: 'center' }}>
                      Select a model
                      <InfoTooltip content="Choose the AI model engine that will process your request." />
                    </span>
                  }
                />
              ) : null}
            </div>
          </div>
          <div className="content__child-container">
            <ChatEntityTiles />
            <div className="uploader__container">
              {selectedConversationInputType &&
                (!fileDataIncluded ? (
                  <URLInput onConfirm={handleClick} />
                ) : (
                  <FileDragger
                    onConfirm={handleClick}
                    type={selectedConversationInputType?.label}
                  />
                ))}
              <div className="uploader__controls">
                <Button
                  onClick={handleClick}
                  disabled={continueDisabled}
                  className="chatbot__continue-btn"
                >
                  Continue
                </Button>
                {isFileUploading && (
                  <div className="spinner__container">
                    <Spinner small={true} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default EmptyChatbotWindow;