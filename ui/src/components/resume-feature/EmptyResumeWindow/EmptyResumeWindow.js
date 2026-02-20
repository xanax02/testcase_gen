import React, { useEffect, useRef, useState } from "react";
import "./EmptyResumeWindow.scss";
import { useDispatch, useSelector } from "react-redux";
import DropDown from "../../common/DropDown/DropDown";
import { ReactComponent as Vector } from "../../../assets/Vector.svg";
import {
  loadLLMs,
  setMessages,
  setSelectedLLM,
} from "../../../store/actions/chatActions";
import ResumeFileDragger from "../ResumeFileDragger/ResumeFileDragger";
import { Button, Input } from "antd";
import {
  selectLLM,
  selectSelectedLLM,
} from "../../../store/selectors/chatSelectors";
import {
  selectFileList,
  selectFileUploading,
} from "../../../store/selectors/chatbotSelectors";
import { useNavigate } from "react-router-dom";
import {
  setCbFilesNull,
  setFileUploading,
} from "../../../store/actions/chatbotAction";
import Spinner from "../../common/Spinner/Spinner";
import { loadNewResumeConv } from "../../../store/actions/resumeAction";
import { routes } from "../../../constants/routes";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUpload, faXmark } from "@fortawesome/free-solid-svg-icons";
import { pdfValidator } from "../../../constants/fileTypeValidator";
import Disclaimer from "../../common/Disclaimer/Disclaimer";
import InfoTooltip from "../../common/InfoTooltip";

function EmptyResumeWindow() {
  const dispatch = useDispatch();
  const llmData = useSelector((state) => selectLLM(state));
  const selectedLLMData = useSelector((state) => selectSelectedLLM(state));
  const selectedLLM = (selected_llm) => {
    return dispatch(setSelectedLLM(selected_llm));
  };
  const token = sessionStorage.getItem("Token");
  const isFileUploading = useSelector(selectFileUploading);
  const chatbotDataFiles = useSelector(selectFileList);
  const [prompt, setPrompt] = useState("");
  const [continueDisabled, setContinueDisabled] = useState(true);
  const navigate = useNavigate();
  const uploadedFileRef = useRef();
  const [userFile, setUserFile] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isDisclaimerClosed, setIsDisclaimerClosed] = useState(false);

  useEffect(() => {
    if (token) {
      dispatch(loadLLMs());
    }
  }, []);

  useEffect(() => {
    if (
      (chatbotDataFiles && chatbotDataFiles.length > 0 && prompt?.length > 0) ||
      (userFile && chatbotDataFiles && chatbotDataFiles.length > 0)
    ) {
      setContinueDisabled(false);
    } else {
      setContinueDisabled(true);
    }
  }, [chatbotDataFiles, prompt, userFile]);

  const llmMenuItems = llmData?.map((llm) => {
    return { id: llm.llm_id, title: llm.label, status: llm.status };
  });

  // Selected dropdown items constants
  const DEFAULT_LLM = llmData && {
    id: llmData[0]?.llm_id,
    title: llmData[0]?.label,
  };

  // Callback function for loadNewConvo action
  const callbackLoadNewConv = (respPromise, dispatch) => {
    respPromise
      .then((resp) => {
        if (resp.status === 200) {
          dispatch(setMessages([resp.data]));
          navigate(routes.RESUME_RATING.CONVERSATION);
        }
      })
      .catch((_) => {
        _;
      })
      .finally(() => {
        dispatch(setFileUploading(false));
        dispatch(setCbFilesNull(null));
        setContinueDisabled(false);
      });
  };

  const handleClick = () => {
    dispatch(setFileUploading(true));
    setContinueDisabled(true);

    const convoDetails = {
      llm_id: selectedLLMData?.id,
      content: chatbotDataFiles,
      jd_text: prompt,
      jd_file: userFile,
    };

    dispatch(loadNewResumeConv(convoDetails, callbackLoadNewConv, true));
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (pdfValidator(file)) {
        setErrorMessage("");
        setUserFile(file);
      } else {
        setErrorMessage("File type not supported. Please upload a PDF file.");
        setUserFile(null);
        event.target.value = null;
      }
    }
  };

  const handleCancel = () => {
    setUserFile(null);
    removeFile();
  };

  const removeFile = () => {
    try {
      uploadedFileRef.current.value = null;
    } catch (_) {
      _;
    }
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
            <div className="uploader__container">
              <div className="input__display-text" style={{ display: 'flex', alignItems: 'center' }}>
                <h3>Enter Job Description</h3>
                <InfoTooltip content="Paste the job description or upload a PDF file to compare against resumes." />
              </div>
              <div className="custom_input_container">
                <div
                  className={`input_textarea_container ${
                    userFile ? "container-top-padding" : ""
                  }`}
                >
                  {!userFile && (
                    <Input.TextArea
                      placeholder="Upload or write Job description here"
                      className="custom-input"
                      autoSize={{ minRows: 1, maxRows: 6 }}
                      onChange={(event) => {
                        setPrompt(event.target.value);
                      }}
                      value={prompt}
                    />
                  )}
                </div>
                <div className="pdf_file_container">
                  {!prompt && (
                    <label htmlFor="file_uploader" className="upload__label">
                      <FontAwesomeIcon
                        className="upload-icon"
                        icon={faUpload}
                      />
                    </label>
                  )}
                  <input
                    ref={uploadedFileRef}
                    type="file"
                    id="file_uploader"
                    className="file-input"
                    onChange={handleFileUpload}
                    accept="application/pdf"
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
              </div>
              {errorMessage && (
                <div className="error-message">
                  <p>{errorMessage}</p>
                </div>
              )}
              <ResumeFileDragger onConfirm={handleClick} />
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

export default EmptyResumeWindow;
