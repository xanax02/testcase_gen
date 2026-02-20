import React, { useState, useEffect, useMemo } from "react";
import { Input, Button, ConfigProvider, Radio, Select } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { updateProject } from "../../store/actions/RagActions";
import { selectMembersRole } from "../../store/selectors/RagSelectors";
import "./ProjectInfo.scss";
import constants from "../../constants";
import { selectLLM } from "../../store/selectors/chatSelectors";
import { loadLLMs } from "../../store/actions/chatActions";
import InfoTooltip from "../common/InfoTooltip";

const { TextArea } = Input;

const ProjectInfo = ({ projectDetails }) => {
  const dispatch = useDispatch();
  const [projectName, setProjectName] = useState(projectDetails?.project_name);
  const [description, setDescription] = useState(projectDetails?.description);
  const [permission, setPermission] = useState(projectDetails?.rag_update);
  const [llm, setLLM] = useState({});
  const projectLLMId = projectDetails?.llm;
  const [isSaving, setIsSaving] = useState(false);
  const [isChanged, setIsChanged] = useState(false);
  const [error, setError] = useState("");
  const role = useSelector(selectMembersRole);
  const llmData = useSelector(selectLLM);
  // const selectedLLMData = useSelector((state) => selectSelectedLLM(state));

  const llmMenuItems = useMemo(() => {
    if (!llmData) {
      return [];
    }
    return llmData.map((item) => ({
      id: item.llm_id,
      title: item.label,
      status: item.status,
    }));
  }, [llmData]);

  useEffect(() => {
    if (projectDetails) {
      setProjectName(projectDetails.project_name);
      setDescription(projectDetails.description);
      setPermission(projectDetails?.rag_update);
      if (llmData) {
        const selectedLLMData = llmData?.find(
          (item) => item.llm_id === projectLLMId
        );
        if (selectedLLMData) setLLM(selectedLLMData);
      }
    }
  }, [projectDetails, llmData]);

  useEffect(() => {
    dispatch(loadLLMs());
  }, [dispatch]);

  // Validate project name on every change
  const validateProjectName = (value) => {
    if (!value) {
      setError("project name is required.");
      return false;
    }
    if (/\s/.test(value)) {
      setError("project name should not contain spaces.");
      return false;
    }
    setError("");
    return true;
  };

  const handleProjectNameChange = (e) => {
    const value = e.target.value;
    setIsChanged(true);
    setProjectName(value);
    validateProjectName(value);
  };

  const handleSave = async () => {
    // Final validation before saving
    if (!validateProjectName(projectName)) {
      return;
    }

    setIsSaving(true);
    setIsChanged(false);

    try {
      const updatedDetails = {};
      if (projectName !== projectDetails?.project_name) {
        updatedDetails.project_name = projectName;
      }
      if (description !== projectDetails?.description) {
        updatedDetails.description = description;
      }
      if (llm?.llm_id && llm?.llm_id !== projectDetails?.llm) {
        updatedDetails.llm = llm.llm_id;
      }

      if (permission !== projectDetails?.rag_update) {
        updatedDetails.permission = permission;
      }

      if (Object.keys(updatedDetails).length > 0) {
        dispatch(updateProject(projectDetails?.id, updatedDetails));
      }
    } catch (err) {
      setError("Failed to update project.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleLLMSelectChange = (e) => {
    if (llmData) {
      const userSelectedLLM = llmData.find((item) => item.llm_id === e);
      if (userSelectedLLM.llm_id !== projectDetails.llm) {
        setIsChanged(true);
        setLLM(userSelectedLLM);
      }
    }
  };

  return (
    <div className="project-info">
      <div className="project-info-header">
        <h2 className="project-info-heading">Project Details</h2>
      </div>
      <div className="info-section-container">
        <div className="info-section">
          <div className="project-name" style={{ display: 'flex', alignItems: 'left' }}>
            <label htmlFor="projectName">
              <strong>Project Name:</strong>
              <span id="mandatory"> *</span>
              <InfoTooltip content="Unique identifier for your project. Must not contain spaces." />
            </label>
          </div>
          <div className="project-description">
            <Input
              id="projectName"
              value={projectName}
              placeholder="Enter Project Name"
              onChange={handleProjectNameChange}
              onBlur={() => validateProjectName(projectName)}
              readOnly={role !== constants.RAG.LABELS.ROLE[0]}
              maxLength={100}
            />
          </div>
        </div>
        <div className="info-section">
          <label className="description-label" htmlFor="description">
            <strong className="project-name">Project Description:</strong>
          </label>
          <TextArea
            className=""
            id="description"
            value={description}
            placeholder="Enter Description"
            onChange={(e) => {
              setDescription(e.target.value);
              setIsChanged(true);
            }}
            rows={4}
            readOnly={role !== constants.RAG.LABELS.ROLE[0]}
            maxLength={1000}
          />
        </div>

        <div className="llm-section">
          {llmData && (
            <div className="custom-llm-dropdown">
              <label className="llm-heading" htmlFor="llm" style={{ display: 'flex', alignItems: 'center' }}>
                <strong>LLM:</strong>
                <InfoTooltip content="Select the Large Language Model that will generate AI responses." />
              </label>
              <Select
                id="llm"
                value={llm?.label}
                onChange={handleLLMSelectChange}
                style={{ width: "100%" }}
                disabled={role !== constants.RAG.LABELS.ROLE[0]}
              >
                {llmMenuItems.map((item) => (
                  <Select.Option key={item.id} value={item.id}>
                    {item.title}
                  </Select.Option>
                ))}
              </Select>
            </div>
          )}
        </div>

        <div
          className={
            role === constants.RAG.LABELS.ROLE[0]
              ? "update-project-permissions"
              : "update-project-permissions update-project-permissions-no-footer"
          }
        >
          <div className="update-projectPermission">
            <div className="update-permission-title" style={{ display: 'flex', alignItems: 'center' }}>
              Permissions
              <InfoTooltip content="Set permissions to define who can update the RAG resources for the project." />
            </div>
            <ConfigProvider
              theme={{
                components: {
                  Radio: {
                    colorPrimary: "oklch(58.5% 0.233 277.117)",
                    buttonSolidCheckedBg: "#7453c8",
                    buttonSolidCheckedActiveBg: "#7453c8",
                  },
                },
              }}
            >
              <Radio.Group
                name="permission"
                value={permission}
                onChange={(event) => {
                  setPermission(event?.target?.value);
                  setIsChanged(true);
                }}
                disabled={role !== constants.RAG.LABELS.ROLE[0]}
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
      </div>

      {/* {role === constants.RAG.LABELS.ROLE[0] && ( */}
      {role === constants.RAG.LABELS.ROLE[0] && (
        <div className="action-section">
          {error && <div className="error-message">{error}</div>}
          <Button
            className="button_class"
            onClick={handleSave}
            disabled={
              !isChanged ||
              isSaving ||
              error ||
              role !== constants.RAG.LABELS.ROLE[0]
            }
            loading={isSaving}
          >
            {isSaving ? "Saving..." : "Save"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProjectInfo;