import React, { useState } from "react";

import "./Disclaimer.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import FailureMessageBox from "../FailureMessageBox/FailureMessageBox";

const DISCLAIMER = process.env.REACT_APP_DISCLAIMER;

const Disclaimer = ({ center = false, small = false, closeHandler }) => {
  const [open, setOpen] = useState(true);

  const isDisclaimerPresent = !!DISCLAIMER && DISCLAIMER.length > 0;
  if (!isDisclaimerPresent && closeHandler) {
    closeHandler();
    return null;
  }

  const handleClose = () => {
    setOpen(false);
    if (closeHandler) {
      closeHandler();
    }
  };

  return (
    <div
      className={
        open && DISCLAIMER?.length > 0
          ? "disclaimer__container"
          : "disclaimer__container no-display"
      }
    >
      <FailureMessageBox
        message={DISCLAIMER}
        erroredFiles={true}
        center={center}
        small={small}
      />
      {!center && (
        <div onClick={handleClose} className="close-btn__container">
          <FontAwesomeIcon className="close-btn" icon={faXmark} />
        </div>
      )}
    </div>
  );
};

export default Disclaimer;
