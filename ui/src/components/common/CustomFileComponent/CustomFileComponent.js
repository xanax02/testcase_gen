import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFile } from "@fortawesome/free-solid-svg-icons";
import { faCircleDown } from "@fortawesome/free-regular-svg-icons";
import { b64toBlob, formatFileSize } from "../../../libs/customFileUtils";
import PropTypes from "prop-types";

import "./CustomFileComponent.scss";

/**
 * CustomFileComponent functional component.
 *
 * This component renders a custom file component with download functionality.
 * It accepts a base64 string of the object containing file_name, file_content(base64 string), file_extension, file_size
 *
 * @param {string} b64fileData base64 string containing file data
 * @returns {JSX.Element} react custom file component
 */

function CustomFileComponent(props) {
  const { b64fileData } = props;
  var { file_name, file_extension, file_content, file_size } = JSON.parse(
    atob(b64fileData),
  );

  const lastIndex = file_name.lastIndexOf(".");

  const fileName = file_name.substring(0, lastIndex);
  const fileType = file_name.substring(lastIndex + 1);

  const handleDownload = () => {
    const blob = b64toBlob(file_content, file_extension);
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = blobUrl;
    link.download = file_name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  };

  return (
    <>
      <div className="file__container">
        <div className="file__container--icon-container">
          <FontAwesomeIcon className="file__container--icon" icon={faFile} />
        </div>
        <div className="file__container--name-container">
          <div>
            <p className="file__container--name">{fileName}</p>
            <p className="file__container--details">
              {formatFileSize(file_size)}
              {<span className="separator">&#183;</span>}
              {fileType}
            </p>
          </div>
          <FontAwesomeIcon
            className="file__download--icon"
            icon={faCircleDown}
            onClick={handleDownload}
          />
        </div>
      </div>
    </>
  );
}

export default CustomFileComponent;

CustomFileComponent.propTypes = {
  b64fileData: PropTypes.string.isRequired,
};
