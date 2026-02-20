import React from "react";
import "./KeyValueDisplay.scss"; // Import the custom styles

const KeyValueDisplay = ({ keyText, valueText }) => {
  return (
    <div className="License_element">
      <div className="key">{keyText}</div>
      <div className="symbol">:</div>
      <div className="value">{valueText}</div>
    </div>
  );
};

export default KeyValueDisplay;
