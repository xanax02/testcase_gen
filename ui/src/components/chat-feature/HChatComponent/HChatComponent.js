import React, { useState, useCallback,useEffect} from "react";
import "./HChatComponent.scss";
import {
  selectUserAvatarColor,
  userDetailSelector,
} from "../../../store/selectors/authSelectors";
import { useDispatch, useSelector } from "react-redux";
import CustomFileComponent from "../../common/CustomFileComponent/CustomFileComponent";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen } from "@fortawesome/free-solid-svg-icons";
import CommonModal from "../../common/CommonModal/CommonModal";
import TemplateTile from "../../testcode-feature/TemplateTile/TemplateTile";
import ReadOnlyTemplate from "../../testcode-feature/ReadOnlyTemplate/ReadOnlyTemplate";
import { Button, Input } from "antd";

import TestcodeTemplate from "../../testcode-feature/TestcodeTemplate/TestcodeTemplate";
import {
  selectTestTemplateCode,
  selectTestTemplateSteps,
  selectTestTemplateId,
  selectTestTemplateName,
} from "../../../store/selectors/testcodeSelector";
import {
  selectSelectedConversation,
  selectSelectedConvInputType,
  selectSelectedLLM,
} from "../../../store/selectors/chatSelectors";
import { selectUser } from "../../../store/selectors/authSelectors";
import {
  addToToolkitInprocess,
  loadConversations,
  loadNextConversation,
  setSelectedConversation,
} from "../../../store/actions/chatActions";
import { useNavigate } from "react-router-dom";
import {
  editTemplate,
  loadNewTestcodeConv,
  setFlag,
  setTestTemplateCode,
  setTestTemplateId,
  setTestTemplateName,
  setTestTemplateSteps,
} from "../../../store/actions/testcodeActions";
import toast from "react-hot-toast";
import { selectSelectedApp } from "../../../store/selectors/appSelector";
import constants from "../../../constants";
import { callToast } from "../../common/Toast/toastHelper";
import { selectProjectId } from "../../../store/selectors/RagSelectors";
import InfoTooltip from "../../common/InfoTooltip";

const HChatComponent = (props) => {
  const dispatch = useDispatch();
  const imgsrc = sessionStorage.getItem("picture");
  const { prompt, fileData, timeAgo, templates } = props;
  const userDetails = useSelector(userDetailSelector);
  const userAvatarColorHex = useSelector(selectUserAvatarColor);
  const [open, setOpen] = useState(false);

  const selectedTestTemplateId = useSelector(selectTestTemplateId);
  const selectedTestTemplateCode = useSelector(selectTestTemplateCode);
  const selectedTestTemplateSteps = useSelector(selectTestTemplateSteps);
  const selectedConvoInputType = useSelector(selectSelectedConvInputType);
  const selectedTestTemplateName = useSelector(selectTestTemplateName);

  const selectedLLMData = useSelector((state) => selectSelectedLLM(state));
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [editedPrompt, setEditedPrompt] = useState(prompt);
  const [editedTemplates, setEditedTemplates] = useState(templates || []);

  useEffect(() => {
    if (templates) {
      setEditedTemplates(templates);
    }
  }, [templates]);

  const selectedApp = useSelector(selectSelectedApp);
  const selectedConversation = useSelector(selectSelectedConversation);
  const selectedLLM = useSelector(selectSelectedLLM);
  const selectedConvInputType = useSelector(selectSelectedConvInputType);

  const handleTemplateClick = (template) => {
    if (template) {
      dispatch(setTestTemplateId(template.template_id));
      dispatch(setTestTemplateCode(template.test_code));
      dispatch(setTestTemplateSteps(template.test_steps));
      dispatch(setTestTemplateName(template.template_name));
      dispatch(setFlag());
      setOpen(true);
    }
  };

  const handleConfirm = () => {
    // Create the updated template with the new values
    const updatedTemplate = {
      template_id: selectedTestTemplateId,
      test_code: selectedTestTemplateCode,
      test_steps: selectedTestTemplateSteps,
      template_name: selectedTestTemplateName,
    };
    // Update editedTemplates by replacing the edited template
    const updatedTemplates = editedTemplates.map((template) =>
      template.template_id === selectedTestTemplateId
        ? updatedTemplate
        : template
    );
    // Update local state
    setEditedTemplates(updatedTemplates);
    // Dispatch actions for global state
    dispatch(
      editTemplate({
        id: selectedTestTemplateId,
        testcode: selectedTestTemplateCode,
        teststeps: selectedTestTemplateSteps,
        template_name: selectedTestTemplateName,
      })
    );
    // Reset the template editing state
    dispatch(setTestTemplateId(null));
    dispatch(setTestTemplateCode(null));
    dispatch(setTestTemplateSteps(null));
    dispatch(setTestTemplateName());
    dispatch(setFlag());
    setOpen(false);
  };

  const onCancel = () => {
    dispatch(setFlag());
    dispatch(setTestTemplateId(null));
    dispatch(setTestTemplateCode(null));
    dispatch(setTestTemplateSteps(null));
    dispatch(setTestTemplateName());
    setOpen(false);
  };

  const loadNewTestcodeConvCallback = (respPromise, dispatch, getState) => {
    respPromise
      .then((resp) => {
        if (resp.data?.status?.status_type === "SUCCESS") {
          const user = selectUser(getState());
          const currentProjectId = selectProjectId(getState()); 
          dispatch(loadConversations(user.id, currentProjectId));
          navigate(`/tc/${resp?.data?.data?.conversation_id}`);
          dispatch(setSelectedConversation(resp?.data?.data));
        }
      })
      .catch((error) => {
        toast.error("Error loading new test code conversation:", error);
      });
  };

  const handleTestcodeEditSubmit = (e) => {
    if ((e.key == "Enter" && !e.shiftKey) || e.type == "click") {
      if (editedTemplates?.length > 0) {
        // Map the edited templates to the required format
        const templates = editedTemplates.map((template) => {
          return {
            testcode: template.test_code, // Note: changed from testcode to test_code to match template structure
            teststeps: template.test_steps, // Note: changed from teststeps to test_steps to match template structure
            template_name: template.template_name,
          };
        });
        const content = {
          conversation_title: editedPrompt?.slice(0, 50), // Using editedPrompt instead of selectTestcodeStepsData
          conversation_status: "active",
          llm: selectedLLMData.id,
          content: {
            testcodeSteps: editedPrompt, // Using editedPrompt instead of selectTestcodeStepsData
            testcodeTemplates: templates,
          },
          message_type: "user",
          status: "active",
        };
        dispatch(loadNewTestcodeConv(content, loadNewTestcodeConvCallback));
      } else {
        toast.error("The template is not changed"); // setNoTempError(false);
      }
    }
    setIsEditing(false);
  };

  const handleTestcaseEditSubmit = (event) => {
    setIsEditing(false);
    event.preventDefault();
    if (editedPrompt?.trim().length > 0) {
      //stroing ids of currently processing conversation
      dispatch(addToToolkitInprocess(selectedConversation?.conversation_id));
      const dataObj = {
        title: "",
        status: "active",
        message_type: "user",
        conversation_input_type: selectedConvInputType?.id,
        llm: selectedLLM?.id,
        content: editedPrompt || "",
      };
      dispatch(
        loadNextConversation(
          selectedConversation?.conversation_id,
          dataObj,
          false
        )
      );
    }
  };

  const getSubmitHandler = useCallback(() => {
    switch (selectedApp) {
      case constants.TESTCODE_GENERATION:
        return handleTestcodeEditSubmit;
      case constants.TESTCASE_GENERATION:
      case constants.USER_STORY_APP:
        return handleTestcaseEditSubmit;
      default:
        return () => {
          callToast(
            {
              title: constants.ERROR,
              description:
                "Submit handler not defined for selected app: " + selectedApp,
            },
            constants.ERROR_TOAST
          );
        };
    }
  }, [selectedApp, handleTestcodeEditSubmit, handleTestcaseEditSubmit]);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setEditedPrompt(prompt);
    setEditedTemplates(templates || []);
    setIsEditing(false);
  };

  const handlePromptChange = (e) => {
    setEditedPrompt(e.target.value);
  };

  const modalProps = {
    open,
    setOpen,
    defaultModal: false,
    onEnterSubmit: false,
  };

  const modalContent = isEditing
    ? {
        childComp: TestcodeTemplate,
        handleConfirm: handleConfirm,
        okText: "Save",
        title: "Edit Template",
        onCancel: onCancel,
      }
    : {
        childComp: ReadOnlyTemplate,
        handleConfirm: () => setOpen(false),
        okText: "Ok",
        title: "Template",
        hideFooter: true,
      };

  return (
    <>
      <CommonModal {...modalProps} {...modalContent} />

      <div className="convo-prompt__container">
        <div className="convo-prompt__container--content">
          <div className="prompt__body">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
              {userAvatarColorHex ? (
                <div
                  className="user__avatar"
                  style={{ backgroundColor: userAvatarColorHex }}
                >
                  <span>{userDetails?.username[0].toUpperCase()}</span>
                </div>
              ) : (
                <img src={imgsrc} />
              )}
              {/* Optional: Add a subtle info tooltip here if needed, or remove this wrapper if not */}
            </div>
            
            <div className="prompt-text__container">
              {fileData ? (
                <div className="prompt-file-info">
                  <div className="prompt-convo-input-details">
                    {selectedConvoInputType && (
                      <p>{selectedConvoInputType?.title}</p>
                    )}
                  </div>
                  <CustomFileComponent b64fileData={fileData} />
                </div>
              ) : (
                <div className="prompt-text">
                  <div className="prompt-convo-input-details">
                    {selectedConvoInputType && (
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <p>{selectedConvoInputType?.title}</p>
                        <InfoTooltip content="Your selected input type for this conversation." />
                      </div>
                    )}
                  </div>
                  {isEditing ? (
                    <Input.TextArea
                      value={editedPrompt}
                      onChange={handlePromptChange}
                      autoSize={{ minRows: 1, maxRows: 6 }}
                      className="prompt-edit-input"
                      style={{ minWidth: "300px" }}
                    />
                  ) : (
                    <p>{prompt}</p>
                  )}

                  {templates && (
                    <div className="prompt-temlates">
                      {editedTemplates.map((template, index) => {
                        return (
                          <TemplateTile
                            title={template.template_name}
                            key={template.template_id}
                            id={template.template_id}
                            index={index + 1}
                            // title={template.test_steps}
                            lang={template.lang || "python"}
                            setOpenCallback={() =>
                              handleTemplateClick(template)
                            }
                            isClosable={true}
                            score={template?.score?.toString() || ""}
                          />
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="prompt__action">
            <p>{timeAgo}</p>
            {isEditing ? (
              <div className="edit-actions">
                <Button onClick={handleCancelEdit} className="cancel__button">
                  Cancel
                </Button>
                <Button
                  onClick={(e) => getSubmitHandler()(e)}
                  type="primary"
                  className="send__button"
                >
                  Send
                </Button>
              </div>
            ) : (
              prompt &&
              (selectedApp === constants.TESTCASE_GENERATION ||
                selectedApp === constants.TESTCODE_GENERATION ||
                selectedApp === constants.USER_STORY_APP) && (
                <div>
                  <FontAwesomeIcon
                    icon={faPen}
                    onClick={handleEditClick}
                    className="edit__button"
                  />
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default HChatComponent;