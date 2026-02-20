import React, { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import "./FileDragger.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilePdf, faXmark } from "@fortawesome/free-solid-svg-icons";
import { formatFileSize } from "../../../libs/fileFormatUtils";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFileFromList,
  setFileList,
  setContinueDisabled,
} from "../../../store/actions/chatbotAction";
import { selectFileList } from "../../../store/selectors/chatbotSelectors";
import {
  pdfValidator,
  textValidator,
  videoValidator,
  licValidator,
  tarValidator,
} from "../../../constants/fileTypeValidator";
import { selectSelectedConvInputType } from "../../../store/selectors/chatSelectors";
import constants from "../../../constants";
import { setUploadedLicFile } from "../../../store/actions/licenseActions";
import {
  setUploadedTextFile,
  setUploadedZipFile,
} from "../../../store/actions/RagActions";
import {
  selectUploadedTextFile,
  selectUploadedZipFile,
} from "../../../store/selectors/RagSelectors";

const FileDragger = ({ onConfirm, type, disabled = false }) => {
  const dispatch = useDispatch();
  const fileList = useSelector(selectFileList);
  const fileInputRef = useRef();

  const rawZipList = useSelector(selectUploadedZipFile) || [];
  const rawTextList = useSelector(selectUploadedTextFile) || [];

  const ZipList = Array.isArray(rawZipList) ? rawZipList : [rawZipList];
  const Textlist = Array.isArray(rawTextList) ? rawTextList : [rawTextList];
  const selectedInputType = useSelector(selectSelectedConvInputType);
  const [isDragOver, setIsDragOver] = useState(false);
  const [, setInputKey] = useState(0);
  const [invalidFiles, setInvalidFiles] = useState([]);
  const [duplicateFiles, setDuplicateFiles] = useState([]);
  // const typeChange = useState(type);
  const [currType, setCurrType] = useState("");

  const location = useLocation();
  const isSettingsPage = location.pathname.includes("/settings");
  const isMyProjectsPage =
    location.pathname.includes("my-projects") ||
    location.pathname.includes("projects");
  const accepter = {
    [constants.CHATBOT_CONVO_TYPES.PDF]: "application/pdf",
    [constants.CHATBOT_CONVO_TYPES.TEXT]: "text/plain",
    [constants.CHATBOT_CONVO_TYPES.LOCAL_VIDEO]: "video/*",
    LIC: ".lic",
    ZIP: [
      "application/zip",
      "application/x-zip-compressed",
      "multipart/x-zip",
      "application/x-tar",
      "application/gzip",
      "application/x-gzip",
    ],
  };

  // const validators = {
  //   [constants.CHATBOT_CONVO_TYPES.PDF]: pdfValidator,
  //   [constants.CHATBOT_CONVO_TYPES.TEXT]: textValidator,
  //   [constants.CHATBOT_CONVO_TYPES.LOCAL_VIDEO]: videoValidator,
  //   LIC: licValidator,
  //   ZIP: tarValidator,
  // };

  useEffect(() => {
    if (type) {
      setCurrType(fileTypeAccepter(type));
    }
  }, [type]);

  const isDuplicateFile = (existingFiles, newFile) =>
    existingFiles?.some(
      (file) =>
        file.name === newFile.name &&
        file.size === newFile.size &&
        file.lastModified === newFile.lastModified
    );

  const setFiles = (fileListObj) => {
    let validator = () => {};
    if (isMyProjectsPage) {
      if (type === "textFile") {
        validator = textValidator; // Use the text validator for text files
      }
      if (type === "zipFile") {
        validator = tarValidator; // Use the tar validator for zip files
      }
    } else if (isSettingsPage) {
      validator = licValidator;
    } else if (selectedInputType?.label === constants.CHATBOT_CONVO_TYPES.PDF) {
      validator = pdfValidator;
    } else if (
      selectedInputType?.label === constants.CHATBOT_CONVO_TYPES.LOCAL_VIDEO
    ) {
      validator = videoValidator;
    } else if (
      selectedInputType?.label === constants.CHATBOT_CONVO_TYPES.TEXT
    ) {
      validator = textValidator;
    }

    const filesArray = Array.from(fileListObj);
    const validFiles = [];
    const invalidTypeFiles = [];
    const duplicateFiles = [];

    filesArray.forEach((file) => {
      if (validator(file)) {
        if (!isDuplicateFile(fileList, file)) validFiles.push(file);
        else duplicateFiles.push(file?.name);
      } else {
        invalidTypeFiles.push(file?.name);
      }
    });

    setInvalidFiles(invalidTypeFiles);
    setDuplicateFiles(duplicateFiles);

    if (validFiles.length > 0) {
      if (isSettingsPage) {
        dispatch(setUploadedLicFile(validFiles[0]));
        dispatch(setFileList([validFiles[0]]));
      } else if (isMyProjectsPage) {
        if (type === "textFile") {
          dispatch(setUploadedTextFile(validFiles[0]));
          dispatch(setFileList([validFiles[0]]));
        } else if (type === "zipFile") {
          dispatch(setFileList([]));
          dispatch(setUploadedZipFile(validFiles[0]));
          dispatch(setFileList([validFiles[0]]));
        }
      } else {
        dispatch(setFileList([...(fileList || []), ...validFiles]));
      }
    }
  };

  useEffect(() => {
    if (fileList === null) setInvalidFiles([]);
    setDuplicateFiles([]);
  }, [selectedInputType]);

  const handleDrop = (event) => {
    event.preventDefault();
    setFiles(event.dataTransfer.files);
    setIsDragOver(false);
  };

  const removeFile = (fileIndex) => {
    dispatch(removeFileFromList(fileIndex));
    dispatch(setContinueDisabled(true));
  };
  const removeZipFile = () => {
    dispatch(setUploadedZipFile([]));
    dispatch(setFileList([]));
  };
  const removeTextFile = () => {
    dispatch(setUploadedTextFile([]));
    dispatch(setFileList([]));
  };

  const handleBrowseClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    setFiles(event.target.files);
    setInputKey((prevKey) => prevKey + 1);
  };

  const keyDownHandler = (e) => {
    if (e.key === "Enter" && fileList) onConfirm();
  };

  useEffect(() => {
    document.addEventListener("keydown", keyDownHandler);
    return () => document.removeEventListener("keydown", keyDownHandler);
  }, [fileList]);

  const fileTypeAccepter = (ftype) => {
    if (isMyProjectsPage) {
      if (ftype === "zipFile") {
        return accepter.ZIP;
      } else if (ftype === "textFile") {
        return accepter[constants.CHATBOT_CONVO_TYPES.TEXT];
      }
    } else if (isSettingsPage) {
      return accepter.LIC;
    } else {
      return accepter[selectedInputType?.label];
    }
  };

  return (
    <>
      <div
        className={`drag__container ${isDragOver ? "hover" : ""}`}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onDragEnter={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
      >
        <p className="drag__header--text">Drag and Drop files here</p>
        {!isSettingsPage && (
          <p className="drag__limit--text">Limit 3GB per file</p>
        )}
        <span
          className={!disabled ? "drag__browse--btn" : "disabled__browse-btn"}
          id="file-browse"
          onClick={handleBrowseClick}
        >
          Browse
        </span>
        <input
          ref={fileInputRef}
          type="file"
          style={{ display: "none" }}
          onChange={handleFileChange}
          accept={currType}
          multiple={!isSettingsPage || !isMyProjectsPage}
          data-testid={`file-input-${type || "default"}`}
          disabled={disabled}
        />
      </div>

      <div className="files__holder--container">
        {isSettingsPage && (
          <div className="supported-type">Supported file: .lic</div>
        )}

        {/* Conditional rendering for My Projects Page */}
        {isMyProjectsPage && type === "zipFile" && ZipList?.length > 0 && (
          <div className="file__contanier">
            {/* Use ZipList for zip files */}
            {ZipList.map((file, index) => (
              <div className="file__contanier" key={index}>
                <FontAwesomeIcon className="file__icon" icon={faFilePdf} />
                <div className="file__desc-div">
                  <p>{file?.name}</p>
                  <p className="file__desc--size">
                    {formatFileSize(file?.size)}
                  </p>
                </div>
                <FontAwesomeIcon
                  className="file__cancel-icon"
                  icon={faXmark}
                  onClick={() => removeZipFile()}
                />
              </div>
            ))}
          </div>
        )}

        {isMyProjectsPage && type === "textFile" && Textlist?.length > 0 && (
          <div className="file__contanier">
            {/* Use TextList for text files */}
            {Textlist.map((file, index) => (
              <div className="file__contanier" key={index}>
                <FontAwesomeIcon className="file__icon" icon={faFilePdf} />
                <div className="file__desc-div">
                  <p>{file?.name}</p>
                  <p className="file__desc--size">
                    {formatFileSize(file?.size)}
                  </p>
                </div>
                <FontAwesomeIcon
                  className="file__cancel-icon"
                  icon={faXmark}
                  onClick={() => removeTextFile()}
                />
              </div>
            ))}
          </div>
        )}

        {/* Render fileList only for other cases */}
        {!isMyProjectsPage &&
          fileList?.map((file, index) => (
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

        {invalidFiles.length > 0 && (
          <p className="filetype__error">
            {`${invalidFiles.join(", ")} ${
              invalidFiles.length === 1
                ? "has an invalid file type."
                : "have invalid file types."
            }`}
          </p>
        )}

        {duplicateFiles.length > 0 && (
          <p className="filetype__error">
            {`${duplicateFiles.join(", ")} ${
              duplicateFiles.length === 1
                ? "is a duplicate file."
                : "are duplicate files."
            }`}
          </p>
        )}
      </div>
    </>
  );
};

export default FileDragger;
