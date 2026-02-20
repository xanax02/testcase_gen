import React from "react";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./ConfirmMessageBox.scss";

const ConfirmMessageBox = (props) => {
  return (
    <div className="confirm__container">
      <div className="icon__container">
        <FontAwesomeIcon className="confirm__icon" icon={faCircleCheck} />
      </div>
      <div className="info__container">
        <p>{props.message}</p>
      </div>
    </div>
  );
};

export default ConfirmMessageBox;
