import { Content, Footer, Header } from "antd/es/layout/layout";
import React, { useEffect } from "react";
import LLMHeader from "../../common/LLMHeader/LLMHeader";
import { Button, Layout } from "antd";
import ChatInput from "../../common/ChatInput/ChatInput";
import ChatComponent from "../ChatComponent/ChatComponent";
import "./ChatWindow.scss";
import { useDispatch, useSelector } from "react-redux";
import {
  selectSelectedConvInputType,
  selectRegeneratedMsgId,
  selectEmbedStatus,
  selectSelectedConversation,
  selectAddedInprocessConvIds,
  selectIsNewChat,
} from "../../../store/selectors/chatSelectors";
import {
  addToToolkitInprocess,
  loadLLMResponse,
  removeFromToolkitInprocess,
  setEmbedStatus,
} from "../../../store/actions/chatActions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRotateRight } from "@fortawesome/free-solid-svg-icons";
import CommonModal from "../../common/CommonModal/CommonModal";
import APISpecForm from "../../Features/APISpecForm/APISpecForm";
import {
  selectApiSpecDescription,
  selectApiSpecMethod,
  selectApiSpecParamsData,
  selectApiSpecURL,
  selectApiSpecInputType,
  selectApiSpecJsonData,
  selectApiSpecOpenState,
} from "../../../store/selectors/apiSpecSelector";
import { createSpecObj, jsonValidator } from "../../../libs/apiSpecFilters";
import { loadNextConversation } from "../../../store/actions/chatActions";
import { cancelHandler } from "../../../constants/apiSpecCancelHandler";
import { setAPIspecOpenState } from "../../../store/actions/apiSpecAction";
import Spinner from "../../common/Spinner/Spinner";
import {
  loadProcessStatus,
  retryProcess,
} from "../../../store/actions/chatbotAction";
import constants from "../../../constants";
import FailureMessageBox from "../../common/FailureMessageBox/FailureMessageBox";
import ConfirmMessageBox from "../../common/ConfirmMessageBox/ConfirmMessageBox";
import { selectSelectedApp } from "../../../store/selectors/appSelector";
import { setTaskLoading } from "../../../store/actions/testcodeActions";
import InfoTooltip from "../../common/InfoTooltip";

function ChatWindow(props) {
  const { convoMessages } = props;
  const dispatch = useDispatch();
  const regenrateMsgId = useSelector(selectRegeneratedMsgId);
  const selectedConversation = useSelector(selectSelectedConversation);
  const isNewChat = useSelector(selectIsNewChat);

  const selectedConvoInputType = useSelector((state) =>
    selectSelectedConvInputType(state)
  );
  const embeddingsStatus = useSelector(selectEmbedStatus);
  const selectedApp = useSelector(selectSelectedApp);

  const handleRegenerateClick = () => {
    const foundId = convoMessages?.find(
      (message) => message.message_id === regenrateMsgId
    );
    if (
      selectedApp === constants.TESTCODE_GENERATION ||
      selectedApp === constants.TESTCASE_GENERATION
    ) {
      const taskId = convoMessages?.at(-1).task_id;
      if (taskId) {
        dispatch(retryProcess(taskId));
      }
    } else {
      dispatch(addToToolkitInprocess(selectedConversation?.conversation_id));
      dispatch(
        loadLLMResponse(
          selectedConversation?.conversation_id,
          foundId?.message_id
        )
      );
    }
    if (foundId !== -1) {
      dispatch(removeFromToolkitInprocess(foundId));
    }
  };

  const isRegenerateAvailable = convoMessages?.some(
    (message) => message.message_id === regenrateMsgId
  );

  useEffect(() => {
    let callInterval;
    if (selectedApp === constants.CHATBOT) {
      if (constants.TASK_CREATED.includes(selectedConversation?.task_status)) {
        dispatch(setEmbedStatus(selectedConversation?.task_status));
        callInterval = setInterval(() => {
          dispatch(loadProcessStatus(selectedConversation?.task_id));
        }, 5000);
      } else {
        dispatch(setEmbedStatus(selectedConversation?.task_status));
      }
    } else if (
      selectedApp === constants.TESTCODE_GENERATION &&
      convoMessages?.length > 0
    ) {
      const lastConvoMessage = convoMessages[convoMessages?.length - 1];
      if (
        constants.TASK_CREATED.includes(lastConvoMessage?.task_status)
        // \\ lastConvoMessage?.task_status === "Finished"
      ) {
        dispatch(setEmbedStatus(lastConvoMessage?.task_status)); // this might not be needed now in testcode, but not removing now as it can break something
        dispatch(setTaskLoading(true)); // this new action will handle the testcode polling loading instead of setEmbedStatus
        callInterval = setInterval(() => {
          dispatch(loadProcessStatus(lastConvoMessage?.task_id));
        }, 5000);
      } else {
        dispatch(setEmbedStatus(lastConvoMessage?.task_status));
        dispatch(setTaskLoading(false));
      }
    } else if (
      selectedApp === constants.TESTCASE_GENERATION &&
      convoMessages?.length > 0
    ) {
      const lastConvoMessage = convoMessages[convoMessages?.length - 1];
      if (constants.TASK_CREATED.includes(lastConvoMessage?.task_status)) {
        dispatch(setEmbedStatus(lastConvoMessage?.task_status));
        callInterval = setInterval(() => {
          dispatch(loadProcessStatus(lastConvoMessage?.task_id));
        }, 5000);
      } else {
        dispatch(setEmbedStatus(lastConvoMessage?.task_status));
        dispatch(setTaskLoading(false));
      }
    }
    return () => {
      if (callInterval) clearInterval(callInterval);
    };
  }, [selectedConversation, convoMessages]);

  ///////////////////////////// API SPEC FUNCTIONS ???????????????????

  const handleAPImodal = () => {
    dispatch(setAPIspecOpenState(true));
  };

  const selectedAPISpecUrl = useSelector((state) => selectApiSpecURL(state));
  const selectedAPISpecMethod = useSelector((state) =>
    selectApiSpecMethod(state)
  );
  const selectedAPISpecDesc = useSelector((state) =>
    selectApiSpecDescription(state)
  );
  const selectedAPISpecParams = useSelector((state) =>
    selectApiSpecParamsData(state)
  );
  const loading = useSelector((state) => selectAddedInprocessConvIds(state));

  const selectedAPISpecInputType = useSelector((state) =>
    selectApiSpecInputType(state)
  );
  const selectedAPISpecJsonData = useSelector((state) =>
    selectApiSpecJsonData(state)
  );
  const modalOpenState = useSelector(selectApiSpecOpenState);

  const dispatchFunc = (content) => {
    dispatch(addToToolkitInprocess(selectedConversation?.conversation_id));
    dispatch(
      loadNextConversation(selectedConversation?.conversation_id, {
        content: content,
        message_type: "user",
        status: "active",
      })
    );
  };

  const handleConfirm = () => {
    if (selectedAPISpecInputType === "FORM") {
      if (selectedAPISpecUrl?.length > 0 && selectedAPISpecDesc?.length > 0) {
        try {
          const filterdSpecObject = createSpecObj({
            api_endpoint: selectedAPISpecUrl,
            method: selectedAPISpecMethod,
            description: selectedAPISpecDesc,
            parameters: selectedAPISpecParams,
          });

          dispatchFunc(filterdSpecObject);
          dispatch(setAPIspecOpenState(false));
        } catch (_) {
          _;
        }
      }
    } else {
      if (selectedAPISpecJsonData?.length > 0) {
        if (jsonValidator(selectedAPISpecJsonData)) {
          dispatchFunc(selectedAPISpecJsonData);
          dispatch(setAPIspecOpenState(false));
        }
      }
    }
  };

  let confirmMessage;
  const typeSelected = selectedConvoInputType?.title;
  if (
    typeSelected == "Google Drive" ||
    typeSelected == "Youtube" ||
    typeSelected == "Website"
  )
    confirmMessage = constants.CONFIRM_MESSAGE.LINK;
  else if (typeSelected == "Local Video")
    confirmMessage = constants.CONFIRM_MESSAGE.VIDEO;
  else confirmMessage = constants.CONFIRM_MESSAGE.DOCUMENT;

  /////////////////////////////////////
  // content
  let invalid_file_message = "";
  const invalidFilesInfo = selectedConversation?.extras?.errors;
  if (invalidFilesInfo) {
    invalid_file_message = "\n\n**Errors**:\n\n";
    for (let i = 0; i < invalidFilesInfo.length; i += 2) {
      const reason = invalidFilesInfo[i];
      const file = invalidFilesInfo[i + 1];
      invalid_file_message += `* ${reason},  ${file} \n\n`;
    }
  }

  const messagesComponent = (
    <>
      <Header className="conversation__header">
        <LLMHeader />
      </Header>
      {selectedApp === constants.CHATBOT &&
        convoMessages?.length === 0 &&
        open &&
        !invalidFilesInfo && <ConfirmMessageBox message={confirmMessage} />}
      {selectedApp === constants.CHATBOT &&
        convoMessages?.length === 0 &&
        invalidFilesInfo && (
          <FailureMessageBox
            erroredFiles={invalidFilesInfo}
            message={`${confirmMessage} ${invalid_file_message}`}
          />
        )}
      {selectedApp !== constants.CHATBOT && convoMessages?.length === 0 && (
        <Spinner />
      )}
      <Layout className="conversation__wrapper">
        <CommonModal
          childComp={APISpecForm}
          defaultModal={false}
          open={modalOpenState}
          setOpen={setAPIspecOpenState}
          title={"API Specification"}
          okText={"Continue"}
          handleConfirm={handleConfirm}
          onCancel={() => cancelHandler(dispatch)}
        />
        <Content className="conversation__content">
          {convoMessages && <ChatComponent convoMessages={convoMessages} />}
        </Content>
        <Footer className="conversation__footer">
          <div className="footer__input">
            {isRegenerateAvailable ? (
              <>
                {selectedConvoInputType?.title === "API specification" && (
                  <div style={{ display: 'inline-flex', alignItems: 'center', marginRight: '10px' }}>
                    <Button
                      className="regenerate__action--btn"
                      onClick={handleAPImodal}
                    >
                      Add Api
                    </Button>
                    <InfoTooltip content="Define or update the API specification parameters." />
                  </div>
                )}
                <Button
                  className="regenerate__action--btn"
                  onClick={handleRegenerateClick}
                >
                  <FontAwesomeIcon
                    className="regenerate__action--icon"
                    icon={faRotateRight}
                  />
                  <span>Regenerate</span>
                </Button>
              </>
            ) : selectedConvoInputType?.title === "API specification" &&
              selectedApp == constants.TESTCASE_GENERATION ? (
              loading.length == 0 && (
                <div style={{ display: 'inline-flex', alignItems: 'center' }}>
                  <Button
                    className="regenerate__action--btn"
                    onClick={handleAPImodal}
                  >
                    {isNewChat ? "Add API" : "Edit API"}
                  </Button>
                  <InfoTooltip content="Configure the API endpoint, method, and parameters to generate relevant test cases." />
                </div>
              )
            ) : (
              selectedApp !== constants.TESTCODE_GENERATION &&
              selectedApp !== constants.RESUME_RATING &&
              selectedApp !== constants.INTERVIEW_QUESTION && <ChatInput />
            )}
          </div>
        </Footer>
      </Layout>
    </>
  );
  let content;

  if (selectedApp === constants.CHATBOT) {
    if (embeddingsStatus === "Finished") {
      content = messagesComponent;
    }

    if (embeddingsStatus === "Failed" || embeddingsStatus === "Cancelled") {
      content = (
        <>
          <Header className="conversation__header">
            <LLMHeader />
          </Header>
          <FailureMessageBox
            message={selectedConversation?.task_error_message}
          />
        </>
      );
    }

    if (constants.TASK_CREATED.includes(embeddingsStatus)) {
      content = <Spinner text={"Please wait for the process to complete"} />;
    }
  } else {
    content = messagesComponent;
  }

  return content;
}

export default ChatWindow;
