import React, { useEffect, useState } from "react";

import "./EmptyTestcodeWindow.scss";
import { useDispatch, useSelector } from "react-redux";
import DropDown from "../../common/DropDown/DropDown";
import { ReactComponent as Vector } from "../../../assets/Vector.svg";
import {
  loadConversations,
  loadLLMs,
  ResetTestcaseData,
  setSelectedConversation,
  setSelectedLLM,
} from "../../../store/actions/chatActions";
import { Modal, Tooltip, Button } from "antd";
import {
  selectLLM,
  selectSelectedLLM,
} from "../../../store/selectors/chatSelectors";
import {
  selectTestTemplateCode,
  selectTestTemplateId,
  selectTestTemplateSteps,
  selectTestcodeSteps,
  selectTestcodeTemplates,
  selectTestTemplateName,
} from "../../../store/selectors/testcodeSelector";
import {
  editTemplate,
  loadNewTestcodeConv,
  setFlag,
  setTestTemplateCode,
  setTestTemplateId,
  setTestTemplateName,
  setTestTemplateSteps,
  setTestcodeTemplate,
  setTestcodeTemplateTop,
} from "../../../store/actions/testcodeActions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuestionCircle } from "@fortawesome/free-solid-svg-icons";
import CommonModal from "../../common/CommonModal/CommonModal";
import TestcodeTemplate from "../TestcodeTemplate/TestcodeTemplate";
import { generateId } from "../../../libs/idGenerator";
import { selectUser } from "../../../store/selectors/authSelectors";
import { useLocation, useNavigate } from "react-router-dom";
import Disclaimer from "../../common/Disclaimer/Disclaimer";
import PromptExample from "../../common/PromptExample/PromptExample";
import constants from "../../../constants";
import {
  fetchTemplate,
  userProfile,
  fetchTemplateClearResults,
  loadProjectDetails,
} from "../../../store/actions/RagActions";
import {
  selectDetails,
  selectGetTemplate,
  selectUserProfile,
  selectRagLoading,
} from "../../../store/selectors/RagSelectors";
import { callToast } from "../../common/Toast/toastHelper";
import DndContextProvider from "../../common/DndPlaygound/DndContextProvider";
import TestcaseForm from "../TestcaseForm/TestcaseForm";
import { popFolderId } from "../../../libs/testCodeUtils";
import {
  fetchFolders,
  loadFolderConversations,
} from "../../../store/actions/folderAction";
import InfoTooltip from "../../common/InfoTooltip";

function EmptyTestcodeWindow() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const llmData = useSelector((state) => selectLLM(state));
  const selectedLLMData = useSelector((state) => selectSelectedLLM(state));
  const selectedLLM = (selected_llm) => {
    return dispatch(setSelectedLLM(selected_llm));
  };
  const token = sessionStorage.getItem("Token");
  const [disabled, setDisabled] = useState(true);
  const selectTestcodeStepsData = useSelector(selectTestcodeSteps);
  const [open, setOpen] = useState(false);
  const selectedTestTemplateId = useSelector(selectTestTemplateId);
  const selectedTestTemplateName = useSelector(selectTestTemplateName);
  const selectedTestTemplateCode = useSelector(selectTestTemplateCode);
  const selectedTestTemplateSteps = useSelector(selectTestTemplateSteps);
  const selectedTestcodeTemplates = useSelector(selectTestcodeTemplates);
  const userProfileProject = useSelector(selectUserProfile);
  const rag_template = useSelector(selectGetTemplate);
  const Loading = useSelector(selectRagLoading);
  const ragResource = useSelector(selectDetails)?.rag_resources || null;

  const [title, setTitle] = useState("");
  const [onSubmit, setOnSubmit] = useState("CONFIRM");
  const [addTemplateDisabled, setAddTemplateDisabled] = useState(false);
  const [noTempError, setNoTempError] = useState(true);
  const query = useSelector(selectTestcodeSteps);
  const [, setProcessedRagTemplates] = useState(0);
  const [fetchTemplateDisabled, setFetchTemplateDisabled] = useState(true);
  const [addTcFlags, setAddTcFlags] = useState({});
  const [isDisclaimerClosed, setIsDisclaimerClosed] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);
  const location = useLocation();

  const handleAddTcToggle = (templateId) => {
    setAddTcFlags((prevFlags) => {
      const updatedFlags = {
        ...prevFlags,
        [templateId]: !prevFlags[templateId], // Toggle flag for the template
      };
      return updatedFlags;
    });
  };

  const handleChangeCheckbox = (id) => {
    if (!id || typeof handleAddTcToggle !== "function") return;

    setAddTcFlags((prevFlags) => ({
      ...prevFlags,
      [id]: !prevFlags[id] || false, // Ensures boolean toggle behavior
    }));
  };

  useEffect(() => {
    if (token) {
      dispatch(loadLLMs(userProfileProject?.current_project));
    }
  }, []);

  useEffect(() => {
    return () => {
      dispatch(fetchTemplateClearResults());
      dispatch(loadLLMs(userProfileProject?.current_project));
    };
  }, []);

  useEffect(() => {
    if (selectTestcodeStepsData?.length > 0) setFetchTemplateDisabled(false);
    else setFetchTemplateDisabled(true);
  }, [selectTestcodeStepsData]);

  useEffect(() => {
    if (selectedTestcodeTemplates?.length >= 3) {
      setAddTemplateDisabled(true);
    } else {
      setAddTemplateDisabled(false);
    }
  }, [selectedTestcodeTemplates]);

  useEffect(() => {
    if (userProfileProject?.current_project) {
      dispatch(loadProjectDetails(userProfileProject?.current_project));
      dispatch(loadLLMs(userProfileProject?.current_project));
    }
  }, [dispatch, userProfileProject?.current_project]);

  useEffect(() => {
    if (selectTestcodeStepsData?.length > 0) setDisabled(false);
    else setDisabled(true);
  }, [selectTestcodeStepsData]);

  const llmMenuItems = llmData?.map((llm) => {
    return { id: llm.llm_id, title: llm.label, status: llm.status };
  });

  useEffect(() => {
    dispatch(userProfile());
  }, []);

  useEffect(() => {
    if (userProfileProject?.id) {
      dispatch(
        loadConversations(
          userProfileProject.id,
          userProfileProject.current_project
        )
      );
    }
  }, [userProfileProject]);
  //selected dropdown items constants
  const DEFAULT_LLM = llmData && {
    id: llmData[0]?.llm_id,
    title: llmData[0]?.label,
  };

  const handleConfirm = () => {
    const id = generateId();
    const template = {
      id: id,
      testcode: selectedTestTemplateCode,
      teststeps: selectedTestTemplateSteps,
      add_tc: addTcFlags[selectedTestTemplateId] || false,
      source: "add", // Add this line to indicate source
      manually_add: true,
      template_name: selectedTestTemplateName,
      order: selectedTestcodeTemplates?.length + 1,
    };
    dispatch(setTestcodeTemplateTop(template));
    dispatch(setTestTemplateId(null));
    dispatch(setTestTemplateCode(null));
    dispatch(setTestTemplateSteps(null));
    dispatch(setTestTemplateName(""));
    dispatch(setFlag());
    setAddTcFlags((prev) => ({
      ...prev,
      [id]: false,
    }));
    setOpen(false);
  };

  const handleEdit = () => {
    const template = {
      id: selectedTestTemplateId,
      template_name: selectedTestTemplateName,
      testcode: selectedTestTemplateCode,
      teststeps: selectedTestTemplateSteps,
      add_tc: addTcFlags[selectedTestTemplateId] || false,
      source: "add",
      // add_tc: true,
    };
    dispatch(editTemplate(template));
    dispatch(setTestTemplateCode(null));
    dispatch(setTestTemplateSteps(null));
    dispatch(setTestTemplateName(""));
    dispatch(setFlag());
    setOpen(false);
  };
  const onCancel = () => {
    dispatch(setFlag());
    dispatch(setTestTemplateId(null));
    dispatch(setTestTemplateCode(null));
    dispatch(setTestTemplateSteps(null));
    dispatch(setTestTemplateName(""));
  };

  const handleTemplateClick = (id) => {
    const template = selectedTestcodeTemplates?.find((temp) => temp.id === id);
    if (template) {
      dispatch(setTestTemplateId(template.id));
      dispatch(setTestTemplateCode(template.testcode));
      dispatch(setTestTemplateSteps(template.teststeps));
      dispatch(setTestTemplateName(template.template_name));
      dispatch(setFlag());
      setOnSubmit("EDIT");
    }
    const title =
      "Edit " + (template.template_name ? template.template_name : "Template");
    setTitle(title);
    setOpen(true);
  };

  const loadNewTestcodeConvCallback = (respPromise, dispatch, getState) => {
    respPromise
      .then((resp) => {
        if (resp.data?.status?.status_type === "SUCCESS") {
          const user = selectUser(getState());
          dispatch(
            loadConversations(user.id, userProfileProject?.current_project)
          );
          if (!popFolderId(location?.search))
            dispatch(fetchFolders(userProfileProject?.current_project, false));
          dispatch(loadFolderConversations(resp?.data?.data?.folder_id));
          navigate(`/tc/${resp?.data?.data?.conversation_id}`);
          dispatch(setSelectedConversation(resp?.data?.data));
          dispatch(ResetTestcaseData());
        }
      })
      .catch((_) => {
        _;
      });
  };

  const handleEvent = (e) => {
    if ((e.key === "Enter" && !e.shiftKey) || e.type === "click") {
      if (selectedTestcodeTemplates?.length > 0) {
        const templates = [];
        const missingTeststeps = [];
        const missingTestcode = [];

        selectedTestcodeTemplates.forEach((template, index) => {
          const teststeps = template.teststeps?.trim();
          const testcode = template.testcode?.trim();

          if (!teststeps) {
            missingTeststeps.push(`template ${index + 1}`);
          }
          if (!testcode) {
            missingTestcode.push(`template ${index + 1}`);
          }

          templates.push({
            template_name: template.template_name,
            testcode: template.testcode,
            teststeps: template.teststeps,
            add_tc: addTcFlags[template.id] || false,
            order: index + 1,
            score: template?.score?.toString() || "",
          });
        });

        // If any field is missing, show a combined error
        if (missingTeststeps.length || missingTestcode.length) {
          let errorMessage = "Missing";

          if (missingTeststeps.length) {
            errorMessage += ` 'teststeps' in ${missingTeststeps.join(", ")}`;
          }

          if (missingTestcode.length) {
            if (missingTeststeps.length) {
              errorMessage += " and";
            }
            errorMessage += ` 'testcode' in ${missingTestcode.join(", ")}`;
          }

          callToast(
            {
              title: constants.ERROR,
              description: errorMessage,
            },
            constants.ERROR_TOAST
          );

          return; // prevent dispatching if error exists
        }
        const content = {
          conversation_title: selectTestcodeStepsData?.slice(0, 50),
          conversation_status: "active",
          folder_id: popFolderId(location?.search) ?? null,
          llm: selectedLLMData.id,
          project: userProfileProject.current_project,
          content: {
            testcodeSteps: selectTestcodeStepsData,
            testcodeTemplates: templates,
          },
          message_type: "user",
          status: "active",
        };

        dispatch(
          loadNewTestcodeConv(
            content,
            loadNewTestcodeConvCallback,
            userProfileProject.current_project
          )
        );
      } else {
        setNoTempError(false);
      }
    }
  };

  const handleFetchTemplate = () => {
    if (!query || !userProfileProject?.current_project) return;
    setProcessedRagTemplates(0);
    dispatch(fetchTemplate(query, userProfileProject.current_project));
  };

  // Helper function to check if template is a duplicate
  const isDuplicateTemplate = (existingTemplates, newTemplate) => {
    return existingTemplates.some(
      (template) =>
        template.testcode === newTemplate.testcode &&
        template.teststeps === newTemplate.teststeps
    );
  };

  useEffect(() => {
    if (!Loading && rag_template && Array.isArray(rag_template)) {
      // Calculate remaining slots (max 3 total templates)
      const remainingSlots = Math.max(0, 3 - selectedTestcodeTemplates?.length);

      if (remainingSlots <= 0) {
        callToast(
          {
            title: "Info",
            description:
              "Maximum of 3 templates reached. Remove some templates to add more.",
          },
          "info"
        );
        return;
      }

      // Filter out duplicates and take only up to remaining slots
      const uniqueNewTemplates = rag_template
        .filter((template) => {
          const potentialTemplate = {
            testcode: template.template_code,
            teststeps: template.template_steps,
          };
          return !isDuplicateTemplate(
            selectedTestcodeTemplates,
            potentialTemplate
          );
        })
        .slice(0, remainingSlots);

      uniqueNewTemplates.forEach((template, index) => {
        if (template && "template_code" in template) {
          const id = generateId();
          const roundedScore = Number(template.score.toFixed(3));

          const newTemplate = {
            id: id,
            testcode: template.template_code,
            teststeps: template.template_steps,
            add_tc: template.add_tc || false,
            score: roundedScore,
            template_name: template.template_name,
            source: "fetch",
            manually_add: false,
            order: selectedTestcodeTemplates.length + index + 1,
          };
          setAddTcFlags((prev) => ({
            ...prev,
            [id]: newTemplate.add_tc,
          }));

          dispatch(setTestcodeTemplate(newTemplate));
        }
      });

      // Update the number of processed templates
      setProcessedRagTemplates(
        (prevCount) => prevCount + uniqueNewTemplates.length
      );
    }
  }, [Loading, rag_template]);

  const handleAddTemplateClick = () => {
    setTitle("Add Template");
    setOnSubmit("CONFIRM");
    setOpen(true);
    setNoTempError(true);
    dispatch(setTestTemplateCode(""));
    dispatch(setTestTemplateSteps(""));
  };

  const AddTemplateButton = (
    <Button
      className={`action-button ${
        addTemplateDisabled || Loading || !isFormValid ? "disabled" : ""
      }`}
      disabled={addTemplateDisabled || Loading || !isFormValid}
      onClick={() => {
        handleAddTemplateClick();
      }}
    >
      Add Template
    </Button>
  );

  const FETCH_TEMPLATE_BUTTON = (
    <Button
      className={`action-button ${
        !ragResource ||
        Loading ||
        fetchTemplateDisabled ||
        !userProfileProject?.current_project ||
        !isFormValid ||
        selectedTestcodeTemplates?.length >= 3
          ? "disabled"
          : ""
      }`}
      onClick={handleFetchTemplate}
      disabled={
        !ragResource ||
        Loading ||
        fetchTemplateDisabled ||
        !userProfileProject?.current_project ||
        !isFormValid ||
        selectedTestcodeTemplates?.length >= 3
      }
    >
      {constants.RAG.LABELS.TEMPLATE}
    </Button>
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleModalOk = () => {
    setIsModalOpen(false);
  };
  const handleModalCancel = () => {
    setIsModalOpen(false);
  };

  const handleDisclaimerClose = () => {
    setIsDisclaimerClosed(true);
  };

  return (
    <>
      <CommonModal
        childComp={TestcodeTemplate}
        handleConfirm={onSubmit === "CONFIRM" ? handleConfirm : handleEdit}
        okText={"Save"}
        open={open}
        setOpen={setOpen}
        title={title}
        defaultModal={false}
        onEnterSubmit={false}
        onCancel={onCancel}
        score={
          selectedTestcodeTemplates?.find(
            (temp) => temp.id === selectedTestTemplateId
          )?.score
        }
      />
      <div className="content__outercontainer--testcode">
        <div
          className={`disclaimer-testcase ${
            isDisclaimerClosed ? "no-display" : ""
          }`}
        >
          <Disclaimer small={true} closeHandler={handleDisclaimerClose} />
        </div>
        <div className="content__innercontainer">
          <div className="dropdown__container--new-chat">
            {llmData ? (
              <DropDown
                disabled={false}
                prefix_icon={<Vector />}
                placeholder={"Select Large Language Model"}
                dataSetter={selectedLLM}
                dataLoader={loadLLMs}
                selectedItem={selectedLLMData ? selectedLLMData : DEFAULT_LLM}
                menuItems={llmMenuItems}
                entityText={
                  <span style={{ display: 'flex', alignItems: 'center' }}>
                    Select a model
                    <InfoTooltip content="Choose the AI model engine for generating test code." />
                  </span>
                }
              />
            ) : null}
          </div>

          <div className="tc__chat__container">
            {!noTempError && (
              <p className="no-temp-error">Atleast 1 template is required.</p>
            )}
            <div className="footer__input">
              <div className="testcode-input__container">
                <TestcaseForm onValidationChange={setIsFormValid} />
                <div>
                  <div
                    type="primary"
                    onClick={showModal}
                    className="open-modal-button"
                  >
                    <FontAwesomeIcon
                      className="question-tooltip-icon"
                      icon={faQuestionCircle}
                      size="xl"
                      color="#a4a7b7"
                    />
                  </div>
                  <Modal
                    className="prompt-modal-testcode"
                    open={isModalOpen}
                    onOk={handleModalOk}
                    onCancel={handleModalCancel}
                    footer={false}
                    centered
                    width={750}
                    bodyStyle={{ padding: "0", width: "100px !importent" }}
                  >
                    <PromptExample
                      title={constants.TG_ENTITY.TESTCODE_GENERATION}
                      content={constants.TESTCODE_GENERATION_PROMPT}
                    />
                  </Modal>
                </div>
              </div>
            </div>
          </div>

          <div className="footer__controls">
            <Tooltip
              placement="top"
              title={
                addTemplateDisabled
                  ? "Only 3 templates are allowed"
                  : "Add Template"
              }
              mouseEnterDelay={0.2}
            >
              {AddTemplateButton}
            </Tooltip>

            <Tooltip
              placement="top"
              title={
                addTemplateDisabled
                  ? "Only 3 templates are allowed"
                  : "Fetch Template"
              }
              mouseEnterDelay={0.2}
            >
              {FETCH_TEMPLATE_BUTTON}
            </Tooltip>
          </div>

          {selectedTestcodeTemplates?.length > 0 && (
            <DndContextProvider
              templateData={selectedTestcodeTemplates}
              handleTemplateClick={handleTemplateClick}
              addTcFlags={addTcFlags}
              handleChangeCheckbox={handleChangeCheckbox}
            />
          )}

          <Button
            onClick={
              !disabled && selectedTestcodeTemplates.length > 0
                ? handleEvent
                : null
            }
            className={`input__controls ${
              disabled || selectedTestcodeTemplates.length === 0
                ? "input__controls-disabled"
                : ""
            }`}
            disabled={
              disabled || selectedTestcodeTemplates.length === 0 || !isFormValid
            }
          >
            Generate Testcode
          </Button>
        </div>
      </div>
    </>
  );
}

export default EmptyTestcodeWindow;
