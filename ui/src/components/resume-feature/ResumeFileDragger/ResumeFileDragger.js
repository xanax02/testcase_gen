import React, { useEffect, useState } from "react";
import "./ResumeFileDragger.scss";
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

const FileDragger = ({ onConfirm }) => {
  const dispatch = useDispatch();
  const fileList = useSelector(selectFileList);
  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState(false);
  const [inputKey, setInputKey] = useState(0);

  const { PDF } = constants.CHATBOT_CONVO_TYPES;

  const accepter = {
    [PDF]: "application/pdf",
  };

  const isDuplicateFile = (existingFiles, newFile) => {
    return existingFiles?.some(
      (file) =>
        file.name === newFile.name &&
        file.size === newFile.size &&
        file.lastModified === newFile.lastModified,
    );
  };

  const setFiles = (fileListObj) => {
    const filesArray = Array.from(fileListObj);
    const validFiles = filesArray.filter((file) => pdfValidator(file));
    const updatedValidFiles = validFiles.filter(
      (file) => !isDuplicateFile(fileList, file),
    );
    if (updatedValidFiles.length > 0) {
      setError(false);
      dispatch(setFileList([...(fileList || []), ...updatedValidFiles]));
    } else {
      setError(true);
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
      <div className="input__display-text">
        <h3 className="input_resume">Upload Resume PDFs</h3>
      </div>
      <div
        className={`drag__container ${isDragOver ? "hover" : ""}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
      >
        <p className="drag__header--text">Drag and Drop files here</p>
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
          multiple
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

export default FileDragger;
