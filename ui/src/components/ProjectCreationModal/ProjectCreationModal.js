import React, { useEffect } from "react";
import {
  Modal,
  Button,
  Input,
  Spin,
  message,
  Radio,
  ConfigProvider,
} from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import PropTypes from "prop-types";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { callToast } from "../../components/common/Toast/toastHelper";
import constants from "../../constants";
import "./ProjectCreationModal.scss";
import DropDown from "../common/DropDown/DropDown";
import { ReactComponent as Vector } from "../../assets/Vector.svg";
import {
  selectLLM,
  selectSelectedLLM,
} from "../../store/selectors/chatSelectors";
import { loadLLMs, setSelectedLLM } from "../../store/actions/chatActions";

import InfoTooltip from "../common/InfoTooltip";

const ProjectCreationModal = ({
  open,
  setOpen,
  title,
  onSave,
  apiResponseStatus,
}) => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(loadLLMs());
  }, []);
  const llmData = useSelector(selectLLM);
  const llmMenuItems = llmData?.map((llm) => ({
    id: llm.llm_id,
    title: llm.label,
    status: llm.status,
  }));

  const DEFAULT_LLM = llmData?.length
    ? {
      id: llmData[0]?.llm_id,
      title: llmData[0]?.label,
      status: llmData[0]?.status,
    }
    : null;

  const formik = useFormik({
    initialValues: {
      projectName: "",
      projectDescription: "",
      llm: null,
      permission: 0,
    },
    validationSchema: Yup.object({
      projectName: Yup.string().trim().required("Project name is required."),
      projectDescription: Yup.string().trim(),
    }),
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
      try {
        if (!values.llm && DEFAULT_LLM) {
          values.llm = DEFAULT_LLM;
        }
        if (typeof onSave === "function") {
          await onSave(values);
        } else {
          message.error("unable to save the project");
        }
        setOpen(false);
        resetForm();
      } catch (error) {
        message.error("Failed to save project.");
      }
      setSubmitting(false);
    },
  });

  const selectedLLM = (selected_llm) => {
    if (!selected_llm || !selected_llm.id) {
      callToast(
        {
          title: constants.ERROR,
          description: constants.VALID_LLM,
        },
        constants.ERROR_TOAST
      );
      return; // Stop the action dispatch if LLM is invalid
    }
    formik.setFieldValue("llm", selected_llm);
    return dispatch(setSelectedLLM(selected_llm));
  };

  const handleCancel = () => {
    setOpen(false);
    formik.resetForm();
  };

  const selectedLLMData = useSelector((state) => selectSelectedLLM(state));

  return (
    <Modal
      open={open}
      title={title}
      onCancel={handleCancel}
      width={1035}
      style={{ height: "max-height" }}
      className="project-creation-modal"
      footer={[
        <Button className="Cancel" key="cancel" onClick={handleCancel}>
          Cancel
        </Button>,
        <Button
          className="save_button"
          key="save"
          onClick={formik.handleSubmit}
          disabled={formik.isSubmitting}
          aria-label="Save project"
        >
          {formik.isSubmitting && (
            <Spin
              indicator={<LoadingOutlined spin />}
              size="small"
              style={{ marginRight: 8 }}
            />
          )}
          Save
        </Button>,
      ]}
    >
      <div className="projectllm">
        {llmData?.length > 0 && (
          <div className="new-llm-dropdown">
            <DropDown
              disabled={false}
              prefix_icon={<Vector />}
              placeholder="Select Large Language Model"
              dataSetter={selectedLLM}
              dataLoader={loadLLMs}
              selectedItem={selectedLLMData ? selectedLLMData : DEFAULT_LLM}
              menuItems={llmMenuItems}
              entityText={
                <span style={{ display: 'flex', alignItems: 'center' }}>
                  Select LLM: <span style={{ color: "red", marginRight: '4px' }}>*</span>
                  <InfoTooltip content="Select the Large Language Model to power this project." />
                </span>
              }
            />
          </div>
        )}
      </div>
      <div className="DetailsContainer">
        <div className="projectname">
          <div className="pname" style={{ display: 'flex', alignItems: 'center' }}>
            Project Name
            <InfoTooltip content="Enter a unique name for the project (max 100 chars)." />
          </div>
          <div className="pdetail">
            <Input
              name="projectName"
              className="pdetail"
              placeholder="Enter project name"
              value={formik.values.projectName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              status={
                formik.errors.projectName && formik.touched.projectName
                  ? "error"
                  : ""
              }
              maxLength={100}
            />
            {formik.errors.projectName && formik.touched.projectName && (
              <div className="error-message">{formik.errors.projectName}</div>
            )}
          </div>
        </div>
        <div className="projectDescription">
          <div className="pdname">Project Description</div>
          <div className="pd-detail">
            <Input.TextArea
              name="projectDescription"
              placeholder="Enter project description"
              value={formik.values.projectDescription}
              rows={3}
              className="custom-textarea"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              status={
                formik.errors.projectDescription &&
                  formik.touched.projectDescription
                  ? "error"
                  : ""
              }
              maxLength={1000}
            />
            {formik.errors.projectDescription &&
              formik.touched.projectDescription && (
                <div className="error-message">
                  {formik.errors.projectDescription}
                </div>
              )}
          </div>
        </div>
        <div className="project-permissions">
          <div className="projectPermission">
            <div className="permission-title" style={{ display: 'flex', alignItems: 'center' }}>
              Permissions
              <InfoTooltip content="Set permissions to define who can update the RAG resources for the project." />
            </div>
            <ConfigProvider
              theme={{
                components: {
                  Radio: {
                    buttonSolidCheckedBg: "#7453c8",
                    buttonSolidCheckedActiveBg: "#7453c8",
                  },
                },
              }}
            >
              <Radio.Group
                name="permission"
                value={formik.values.permission}
                onChange={formik.handleChange}
                options={[
                  {
                    value: 0,
                    className: "poption",
                    label: "No One",
                  },
                  {
                    value: 1,
                    className: "poption",
                    label: "Admins/Onwers only",
                  },
                  {
                    value: 2,
                    className: "poption",
                    label: "All project members",
                  },
                ]}
              />
            </ConfigProvider>
          </div>
        </div>
        {apiResponseStatus === "FAILURE" && (
          <div className="error-message">Saving failed. Please try again.</div>
        )}
      </div>
    </Modal>
  );
};

ProjectCreationModal.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  onSave: PropTypes.func.isRequired,
  apiResponseStatus: PropTypes.string,
};

export default ProjectCreationModal;
