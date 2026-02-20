import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheckCircle,
  faTimesCircle,
} from "@fortawesome/free-solid-svg-icons";
import "./StatusComponent.scss"; // Import the CSS file for styling

const GetStatusComponent = ({ status }) => {
  // Function to determine the icon and color based on status
  const getStatusDetails = () => {
    switch (status) {
      case "active":
        return { icon: faCheckCircle, color: "#22C55E", text: "Active" };
      case "installed":
        return { icon: faCheckCircle, color: "#60A5FA", text: "Available" };
      case "expired":
        return { icon: faTimesCircle, color: "#F87171", text: "Expired" };
      case "deactivated":
        return { icon: faTimesCircle, color: "#F87171", text: "Expired" };
      default:
        return { icon: null, color: "black", text: "" };
    }
  };

  const { icon, color, text } = getStatusDetails(); // Get the icon, color, and text

  return (
    <div className="status-icon-container" style={{ color: color }}>
      <FontAwesomeIcon icon={icon} className="status-icon" />
      <span className="status-text">{text}</span>
    </div>
  );
};

export default GetStatusComponent;
