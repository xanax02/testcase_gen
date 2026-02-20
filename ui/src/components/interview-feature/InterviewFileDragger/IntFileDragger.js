import React, { useEffect, useState } from "react";
import "./IntFileDragger.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilePdf, faXmark } from "@fortawesome/free-solid-svg-icons";
import { formatFileSize } from "../../../libs/fileFormatUtils";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFileFromList,
  setFileList,
} from "../../../store/actions/chatbotAction";
import { selectFileList } from "../../../store/selectors/chatbotSelectors";
import { pdfValidator } from "../../../constants/fileTypeValidator";
import constants from "../../../constants";
import InfoTooltip from "../../common/InfoTooltip";

const IntFileDragger = ({ onConfirm }) => {
  const dispatch = useDispatch();
  const fileList = useSelector(selectFileList);
  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState(false);
  const [inputKey, setInputKey] = useState(0);

  const { PDF } = constants.CHATBOT_CONVO_TYPES;

  const accepter = {
    [PDF]: "application/pdf",
  };

  const setFiles = (fileListObj) => {
    const filesArray = Array.from(fileListObj);
    const validFiles = filesArray.filter((file) => pdfValidator(file));
    const invalidFiles = filesArray.filter((file) => !pdfValidator(file));

    if (invalidFiles.length > 0) {
      setError(true);
      dispatch(setFileList([]));
    } else if (validFiles.length > 0) {
      setError(false);
      dispatch(setFileList(validFiles.slice(0, 1)));
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    setFiles(files);
    setIsDragOver(false);
  };

  const removeFile = (fileIndex) => {
    dispatch(removeFileFromList(fileIndex));
  };

  const handleBrowseClick = () => {
    document.getElementById("fileInput").click();
  };

  const handleFileChange = (event) => {
    const files = event.target.files;
    setFiles(files);
    setInputKey((prevKey) => prevKey + 1);
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const keyDownHandler = (e) => {
    if (e.key === "Enter" && fileList) {
      onConfirm();
    }
  };

  useEffect(() => {
    document.addEventListener("keydown", keyDownHandler);

    return () => {
      document.removeEventListener("keydown", keyDownHandler);
    };
  }, [fileList]);

  return (
    <>
      <div className="input__display-text" style={{ display: 'flex', alignItems: 'center' }}>
        <h3 className="input_resume">Upload Resume PDF</h3>
        <InfoTooltip content="Upload the candidate's resume (PDF) to generate interview questions based on their specific skills and experience." />
      </div>
      <div
        className={`drag__container ${isDragOver ? "hover" : ""}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
      >
        <p className="drag__header--text">Drag and Drop file here</p>
        <p className="drag__limit--text">Limit 3GB per file</p>
        <span className="drag__browse--btn" onClick={handleBrowseClick}>
          Browse
        </span>
        <input
          id="fileInput"
          key={inputKey}
          type="file"
          style={{ display: "none" }}
          onChange={handleFileChange}
          accept={accepter[PDF]}
        />
      </div>

      <div className="files__holder--container">
        {fileList?.map((file, index) => (
          <div className="file__contanier" key={index}>
            <FontAwesomeIcon className="file__icon" icon={faFilePdf} />
            <div className="file__desc-div">
              <p>{file?.name}</p>
              <p className="file__desc--size">{formatFileSize(file?.size)}</p>
            </div>
            <FontAwesomeIcon
              className="file__cancel-icon"
              icon={faXmark}
              onClick={() => removeFile(index)}
            />
          </div>
        ))}
      </div>
      {error && (
        <p className="filetype__error">{`File type not supported. Please upload a PDF file.`}</p>
      )}
    </>
  );
};

export default IntFileDragger;
