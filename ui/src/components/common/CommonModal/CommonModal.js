import React, { useState, useEffect } from "react";
import { ConfigProvider, Modal } from "antd";
import PropTypes from "prop-types";

import "./CommonModal.scss";
import { useSelector } from "react-redux";
import {
  selectApiSpecDescription,
  selectApiSpecInputType,
  selectApiSpecJsonData,
  selectApiSpecURL,
  selectInvalidTableDataIds,
} from "../../../store/selectors/apiSpecSelector";
import constants from "../../../constants";
import {
  commanModalHandler,
  testcaseModalHandler,
} from "../../../constants/commanModalHandler";
import { selectSelectedApp } from "../../../store/selectors/appSelector";
import {
  selectTestTemplateCode,
  selectTestTemplateSteps,
} from "../../../store/selectors/testcodeSelector";

/**
 *
 * @param {object} Props containing following properties.
 * @param {ReactNode}      childComp       React component displayed as modal
 * @param {bool}           defaultModal    set false to apply custom styles defined in CommonModal.scss
 * @param {bool}           open            to handle the opening and closing of modal
 * @param {function}       setOpen         changes the state of Open
 * @returns {ReactNode}    react modal component
 */

const CommonModal = ({
  childComp: DisplayComponent,
  defaultModal = true,
  open,
  setOpen,
  title,
  handleConfirm,
  okText,
  onCancel = () => {},
  onEnterSubmit = true,
  hideFooter = false,
  ...rest
}) => {
  const handleCancel = () => {
    onCancel();
    setOpen(false);
  };

  const selectedRawJson = useSelector(selectApiSpecJsonData);
  const selectedAPIInputType = useSelector(selectApiSpecInputType);
  const url = useSelector(selectApiSpecURL);
  const desc = useSelector(selectApiSpecDescription);
  const InvalidTableDataIds = useSelector(selectInvalidTableDataIds);
  const [styles, setStyles] = useState(constants.CUSTOM_STYLES);
  const [disabled, setDisabled] = useState(false);
  const selectedApp = useSelector(selectSelectedApp);
  const selectedTestTemplateCode = useSelector(selectTestTemplateCode);
  const selectedTestTemplateSteps = useSelector(selectTestTemplateSteps);

  useEffect(() => {
    if (selectedApp === constants.TESTCASE_GENERATION) {
      commanModalHandler(
        selectedAPIInputType,
        selectedRawJson,
        defaultModal,
        disabled,
        styles,
        url,
        desc,
        InvalidTableDataIds,
        setStyles,
        setDisabled
      );
    } else if (selectedApp === constants.TESTCODE_GENERATION) {
      testcaseModalHandler(
        selectedTestTemplateCode,
        selectedTestTemplateSteps,
        defaultModal,
        disabled,
        styles,
        setStyles,
        setDisabled
      );
    }
  }, [
    selectedAPIInputType,
    selectedRawJson,
    url,
    desc,
    InvalidTableDataIds,
    selectedTestTemplateCode,
    selectedTestTemplateSteps,
    selectedApp,
  ]);

  const handleKeyDown = (e) => {
    if (onEnterSubmit && e.keyCode === 13 && InvalidTableDataIds.length === 0) {
      e.preventDefault();
      handleConfirm();
    }
  };

  return (
    <>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#7453C8",
          },
        }}
      >
        <div onKeyDown={handleKeyDown}>
          <Modal
            styles={{
              body: hideFooter ? { paddingBottom: "1rem", height: "80vh" } : {},
            }}
            className={defaultModal ? "default__modal" : styles}
            title={title}
            open={open}
            onOk={handleConfirm}
            onCancel={handleCancel}
            okText={okText}
            centered
            destroyOnClose
            maskClosable={false}
            okButtonProps={{
              disabled: disabled,
            }}
            {...(hideFooter ? { footer: null } : {})}
          >
            <DisplayComponent {...rest} />
          </Modal>
        </div>
      </ConfigProvider>
    </>
  );
};
export default CommonModal;

CommonModal.propTypes = {
  childComp: PropTypes.func.isRequired,
  defaultModal: PropTypes.bool,
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  handleConfirm: PropTypes.func.isRequired,
  okText: PropTypes.string.isRequired,
  score: PropTypes.number,
};
