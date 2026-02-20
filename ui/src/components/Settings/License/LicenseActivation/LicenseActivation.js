import React, { useState } from "react";
import { Modal, Button, Checkbox, Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

import {
  selectIsDisabled,
  selectIsLicenseLoading,
} from "../../../../store/selectors/licenseSelector";
import PropTypes from "prop-types";
import { useSelector } from "react-redux";
import "./LicenseActivation.scss";

const LicenseActivationModal = ({
  open,
  setOpen,
  title,
  scheduleHeading,
  scheduleText,
  activationHeading,
  activationText,
  onActivate,
  apiResponseStatus,
}) => {
  const [activateNow, setActivateNow] = useState(true);
  const [, setSpinning] = useState(false);
  const isLoading = useSelector(selectIsLicenseLoading);
  const isDisabled = useSelector(selectIsDisabled);

  const handleCancel = () => setOpen(false);

  const handleOk = async () => {
    if (onActivate && activateNow) {
      setSpinning(true);
      await onActivate();
    }
  };

  return (
    <Modal
      open={open}
      title={title}
      onCancel={handleCancel}
      width={1035}
      bodyStyle={{ height: 250 }}
      className="license-activation-modal" // Add a unique class
      footer={[
        <Button
          className="Cancel"
          key="back"
          onClick={handleCancel}
          disabled={isDisabled}
        >
          Cancel
        </Button>,
        <Button
          className="Apply"
          key="submit"
          onClick={handleOk}
          disabled={isDisabled}
          style={{
            backgroundColor: isDisabled ? "#cccccc" : undefined,
            color: isDisabled ? "#888888" : undefined,
            cursor: isDisabled ? "not-allowed" : undefined,
            opacity: isDisabled ? 0.6 : 1,
          }}
        >
          {isLoading ? (
            <Spin
              indicator={<LoadingOutlined spin />}
              size="small"
              style={{ marginRight: 8 }}
            />
          ) : null}
          Apply
        </Button>,
      ]}
    >
      <div className="ActivationContainer">
        <div className="schedule-content">
          <div className="schedule-checkbox">
            <Checkbox
              disabled={activateNow}
              onChange={() => setActivateNow(false)}
            ></Checkbox>
          </div>
          <div className="s-content">
            <div className="schedule-heading">{scheduleHeading}</div>
            <div className="schedule-text">{scheduleText}</div>
          </div>
        </div>

        <div className="activation-content">
          <div className="activation-checkbox">
            <Checkbox
              checked={activateNow}
              onChange={() => setActivateNow(true)}
            ></Checkbox>
          </div>
          <div className="a-content">
            <div className="activation-heading">{activationHeading}</div>
            <div className="activation-text">{activationText}</div>
          </div>
        </div>

        {apiResponseStatus === "FAILURE" && (
          <div className="error-message">
            Activation failed. Please try again.
          </div>
        )}
      </div>
    </Modal>
  );
};

LicenseActivationModal.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  scheduleHeading: PropTypes.string.isRequired,
  scheduleText: PropTypes.string.isRequired,
  activationHeading: PropTypes.string.isRequired,
  activationText: PropTypes.string.isRequired,
  onActivate: PropTypes.func.isRequired,
  apiResponseStatus: PropTypes.string,
};

const LicenseActivation = ({
  title,
  scheduleHeading,
  scheduleText,
  activationHeading,
  activationText,
  buttonText,
  onActivate,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const buttonClass =
    buttonText === "Activate" ? "activate_button" : "deactivate_button";

  return (
    <>
      <button className={buttonClass} onClick={() => setIsModalOpen(true)}>
        {buttonText}
      </button>

      <LicenseActivationModal
        open={isModalOpen}
        setOpen={setIsModalOpen}
        title={title}
        scheduleHeading={scheduleHeading}
        scheduleText={scheduleText}
        activationHeading={activationHeading}
        activationText={activationText}
        onActivate={onActivate}
      />
    </>
  );
};

LicenseActivation.propTypes = {
  title: PropTypes.string.isRequired,
  scheduleHeading: PropTypes.string.isRequired,
  scheduleText: PropTypes.string.isRequired,
  activationHeading: PropTypes.string.isRequired,
  activationText: PropTypes.string.isRequired,
  buttonText: PropTypes.string.isRequired,
  onActivate: PropTypes.func.isRequired,
};

export default LicenseActivation;
