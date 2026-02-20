import React, { useEffect, useState } from "react";
import { ConfigProvider, Modal, Switch, Tooltip } from "antd";
import PropTypes from "prop-types";
import "./DummyComponent.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleQuestion } from "@fortawesome/free-regular-svg-icons";
import { useSelector } from "react-redux";
import { selectSelectedConversation } from "../../store/selectors/chatSelectors";

const DummyComponent = ({
  open,
  setOpen,
  title,
  okText,
  hideFooter = false,
  handleGenerateReview, // Accept function as a prop
}) => {
  const [feedback, setFeedback] = useState("");
  const [autoImprove, setAutoImprove] = useState(true);
  const [autoImproveDisabled, setAutoImproveDisabled] = useState(false);
  const selectedConversation = useSelector(selectSelectedConversation);

  useEffect(() => {
    if (selectedConversation?.auto_review) {
      setAutoImproveDisabled(true);
      setAutoImprove(false);
    }
  }, [selectedConversation]);

  const handleChange = (e) => {
    setFeedback(e.target.value);
  };

  const handleSubmit = () => {
    handleGenerateReview(feedback || "", autoImprove);
    setOpen(false);
    setAutoImprove(false);
  };

  const handleSwitchToggle = (event) => {
    setAutoImprove(event);
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#7453C8",
        },
      }}
    >
      <Modal
        className="small__modal"
        title={title}
        open={open}
        onOk={handleSubmit} // Call handleSubmit on submit
        okButtonProps={{ disabled: !autoImprove && feedback?.length == 0 }}
        onCancel={() => setOpen(false)}
        okText={okText}
        centered
        maskClosable={false}
        {...(hideFooter ? { footer: null } : {})}
      >
        <div className="dummy-container">
          <div className="toggle-container">
            <Switch
              onChange={handleSwitchToggle}
              disabled={autoImproveDisabled}
              checked={autoImprove}
            />
            <Tooltip
              title={
                "If Auto-Improve is enabled, entering a review is optional. If Auto-Improve is disabled, a review must be provided."
              }
              mouseEnterDelay={0.5}
            >
              <FontAwesomeIcon
                className="question-icon"
                icon={faCircleQuestion}
              />
            </Tooltip>
            <p>Auto improve</p>
          </div>
          <div className="text-container">
            <textarea
              className="dummy-textarea"
              placeholder="Enter your feedback line by line..."
              value={feedback}
              onChange={handleChange}
            />
          </div>
        </div>
      </Modal>
    </ConfigProvider>
  );
};

export default DummyComponent;

DummyComponent.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  handleConfirm: PropTypes.func.isRequired,
  okText: PropTypes.string.isRequired,
  hideFooter: PropTypes.bool,
  handleGenerateReview: PropTypes.func.isRequired, // Added PropTypes for new prop
};
