import React from "react";
import "./copyCodeButton.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy, faCheckCircle } from "@fortawesome/free-solid-svg-icons";
// import { useLocation } from "react-router-dom";
import { callToast } from "../common/Toast/toastHelper";
import constants from "../../constants";

// Define the CodeCopyBtn component, with the new `isSettingsPage` prop.
export default function CodeCopyBtn({ children, isSettingsPage = false }) {
  const [copyOk, setCopyOk] = React.useState(false);
  // const location = useLocation();
  const icon = copyOk ? faCheckCircle : faCopy;

  const handleClick = () => {
    navigator.clipboard.writeText(children.props.children);
    callToast(
      {
        title: "Copied!",
        description: "Code copied to clipboard",
      },
      constants.SUCCESS_TOAST,
    );
    setCopyOk(true);
    setTimeout(() => {
      setCopyOk(false);
    }, 5000);
  };

  return (
    <div>
      <div className="code-copy-btn" onClick={handleClick}>
        <FontAwesomeIcon
          icon={icon}
          className="copy-icon"
          style={{
            color: isSettingsPage ? "#6b7280" : "#000", // Apply conditional styling
          }}
        />
        {!isSettingsPage && <div className="copy-code-text">Copy Code</div>}
      </div>
    </div>
  );
}
