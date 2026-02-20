import React, { useEffect, useRef, useState } from "react";
import { Input } from "antd";

import "./ChatInput.scss";
import { ReactComponent as Sendbtn } from "./../../../assets/arrow-circle-right.svg";
import { useDispatch, useSelector } from "react-redux";
import {
  selectAddedInprocessConvIds,
  selectIsNewChat,
  selectSelectedConvInputType,
  selectSelectedConversation,
  selectSelectedLLM,
  selectSelectedPromptExample,
} from "../../../store/selectors/chatSelectors";
import {
  addToToolkitInprocess,
  loadConversations,
  loadNewConvo,
  loadNextConversation,
  setSelectedConversation,
  setSelectedPromptExample,
} from "../../../store/actions/chatActions";
import { selectUser } from "../../../store/selectors/authSelectors";
import { useNavigate } from "react-router-dom";
import constants from "../../../constants";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleStop } from "@fortawesome/free-regular-svg-icons";
import { faUpload, faXmark } from "@fortawesome/free-solid-svg-icons";
import fileTypeValidator from "../../../constants/fileTypeValidator";
import { selectSelectedApp } from "../../../store/selectors/appSelector";
import { selectProjectId, selectUserProfile } from "../../../store/selectors/RagSelectors";

// import fileTypeValidator from "../../../constants/fileTypeValidator";

const ChatInput = ({ showsubmit = true }) => {
  const selectedApp = useSelector(selectSelectedApp);

  const [prompt, setPrompt] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [userFile, setUserFile] = useState(null);
  const uploadedFileRef = useRef();

  const isNewChat = useSelector((state) => selectIsNewChat(state));
  const selectedLLM = useSelector((state) => selectSelectedLLM(state));
  const selectedLLMid = selectedLLM?.id;
  const selectedConvInputType = useSelector((state) =>
    selectSelectedConvInputType(state)
  );
  const selectedConvInputTypeid = selectedConvInputType?.id;

  const selectedConversation = useSelector((state) =>
    selectSelectedConversation(state)
  );

  const selectedPromptExample = useSelector(selectSelectedPromptExample);

  const selectSelectedAddedInprocessConvIds = useSelector(
    selectAddedInprocessConvIds
  );
  const Users = useSelector(selectUserProfile);
  useEffect(() => {
    if (selectedPromptExample) {
      let promptToSet = "";
      switch (selectedPromptExample) {
        case "API Specification":
          promptToSet = constants.API_SPECIFICATION_PROMPT;
          break;
        case "Program Statement":
          promptToSet = constants.PROGRAM_STATEMENT_PROMPT;
          break;
        default:
          break;
      }
      setPrompt(promptToSet);
      dispatch(setSelectedPromptExample(null));
    }
  }, [selectedPromptExample]);

  const callbackLoadNewConv = (respPromise, dispatch, getState) => {
    respPromise
      .then((resp) => {
        if (resp.data?.status?.status_type === "SUCCESS") {
          const user = selectUser(getState());
          const projectId = selectProjectId(getState());
          dispatch(loadConversations(user.id,projectId));
          navigate(`/chat/${resp?.data?.data?.conversation_id}`);
          dispatch(setSelectedConversation(resp?.data?.data));
        }
      })
      .catch();
  };

  const dataSetter = (data, title = "", newConvo = false, fileData = false) => {
    if (newConvo) {
      const dataObj = {
        title: title,
        status: "active",
        conversation_input_type: selectedConvInputTypeid,
        llm: selectedLLMid,
        content: data,
        project: Users?.current_project,
      };
      dispatch(loadNewConvo(dataObj, callbackLoadNewConv, fileData));
    } else {
      const dataObj = {
        content: data,
        message_type: "user",
        status: "active",
      };
      dispatch(
        loadNextConversation(
          selectedConversation?.conversation_id,
          dataObj,
          fileData
        )
      );
    }
  };

  const removeFile = () => {
    try {
      uploadedFileRef.current.value = null;
    } catch (_) {
      _;
    }
  };

  const handleEvent = (event) => {
    let dataObject = {
      data: {},
      title: "",
      newConvo: false,
      fileData: false,
    };
    if ((event.key == "Enter" && !event.shiftKey) || event.type == "click") {
      event.preventDefault();
      if (prompt.trim().length > 0 || userFile) {
        if (isNewChat && selectedApp === constants.TESTCASE_GENERATION) {
          if (
            selectedConvInputType?.title === "User Story" &&
            userFile !== null
          ) {
            dataObject.data = userFile;
            dataObject.title = userFile?.name;
            dataObject.newConvo = true;
            dataObject.fileData = true;
          } else {
            dataObject.data = prompt;
            dataObject.title = prompt.slice(0, 50);
            dataObject.newConvo = true;
          }
        } else {
          dispatch(
            addToToolkitInprocess(selectedConversation?.conversation_id)
          );
          if (selectedConvInputType?.title === "User Story" && userFile) {
            dataObject.data = userFile;
            dataObject.title = "";
            dataObject.newConvo = false;
            dataObject.fileData = true;
          } else {
            dataObject.data = prompt;
          }
        }
        const { data, title, newConvo, fileData } = dataObject;
        dataSetter(data, title, newConvo, fileData);
        setPrompt("");
        if (selectedApp === constants.TESTCASE_GENERATION) {
          setUserFile(null);
          removeFile();
        }
      }
    }
  };

  const handleFileUpload = (event) => {
    if (fileTypeValidator(event.target.files[0]))
      setUserFile(event.target.files[0]);
  };

  const handleCancel = () => {
    setUserFile(null);
    removeFile();
  };

  return (
    <div
      className="chatInput__container"
      tabIndex={0}
      onKeyDown={
        selectSelectedAddedInprocessConvIds.includes(
          selectedConversation?.conversation_id
        )
          ? null
          : handleEvent
      }
    >
      <div
        className={`chatInput__upper-container ${
          userFile ? "container-top-padding" : ""
        }`}
      >
        {!userFile && (
          <Input.TextArea
            placeholder="Send a message"
            className="custom-input"
            autoSize={{ minRows: 1, maxRows: 6 }}
            onChange={(event) => {
              setPrompt(event.target.value);
            }}
            value={prompt}
          />
        )}
        {selectSelectedAddedInprocessConvIds.includes(
          selectedConversation?.conversation_id
        ) ? (
          <FontAwesomeIcon
            className="custom-icon stop-icon"
            icon={faCircleStop}
          />
        ) : (
          showsubmit && (
            <Sendbtn className="custom-icon" onClick={handleEvent} />
          )
        )}
      </div>
      {selectedConvInputType?.title === "User Story" && prompt?.length == 0 && (
        <div className="chatInput__lower-container">
          <label htmlFor="file_uploader" className="upload__label">
            <FontAwesomeIcon className="upload-icon" icon={faUpload} />
          </label>
          <input
            ref={uploadedFileRef}
            type="file"
            id="file_uploader"
            className="file-input"
            onChange={handleFileUpload}
            accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
          />
          {userFile && (
            <div className="files__container">
              <div className="file-name">
                <p>{userFile.name}</p>
              </div>
              <div className="remove-icon__container">
                <FontAwesomeIcon
                  onClick={handleCancel}
                  className="remove-icon"
                  icon={faXmark}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ChatInput;
