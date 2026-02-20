import React, { useEffect, useState } from "react";
import {
  loadConversations,
  loadConvoInputType,
  loadLLMs,
  loadNewConvo,
  setSelectedConversation,
  setselectedConvoInputType,
  setSelectedLLM,
} from "../../../store/actions/chatActions";
import "./EmptyChatWindow.scss";
import PromptExample from "../../common/PromptExample/PromptExample";
import ChatInput from "../../common/ChatInput/ChatInput";
import DropDown from "../../common/DropDown/DropDown";
import { ReactComponent as Vector } from "../../../assets/Vector.svg";
import {
  selectConvoInputType,
  selectLLM,
  selectSelectedConvInputType,
  selectSelectedLLM,
} from "../../../store/selectors/chatSelectors";
import { useDispatch, useSelector } from "react-redux";
import constants from "../../../constants";
import { Footer } from "antd/es/layout/layout";
import CommonModal from "../../common/CommonModal/CommonModal";
import APISpecForm from "../../Features/APISpecForm/APISpecForm";
import { Button } from "antd";
import { selectUser } from "../../../store/selectors/authSelectors";
import {
  selectApiSpecDescription,
  selectApiSpecMethod,
  selectApiSpecParamsData,
  selectApiSpecURL,
  selectApiSpecInputType,
  selectApiSpecJsonData,
  selectApiSpecOpenState,
  selectApiSpecFirstRender,
} from "../../../store/selectors/apiSpecSelector";
import { createSpecObj, jsonValidator } from "../../../libs/apiSpecFilters";
import { useNavigate } from "react-router-dom";

import { cancelHandler } from "../../../constants/apiSpecCancelHandler";
import {
  setAPISpecFirstDesc,
  setAPISpecFirstRender,
  setAPISpecFirstUrl,
  setAPIspecOpenState,
} from "../../../store/actions/apiSpecAction";
import Disclaimer from "../../common/Disclaimer/Disclaimer";
import {
  selectProjectId,
  selectUserProfile,
} from "../../../store/selectors/RagSelectors";
import InfoTooltip from "../../common/InfoTooltip";

function EmptyChatWindow() {
  const llmData = useSelector((state) => selectLLM(state));
  const convInputTypeData = useSelector((state) => selectConvoInputType(state));
  const dispatch = useDispatch();
  const selectedLLMData = useSelector((state) => selectSelectedLLM(state));
  const selectedConvoInputType = useSelector((state) =>
    selectSelectedConvInputType(state)
  );
  const modalOpenState = useSelector(selectApiSpecOpenState);
  const user = useSelector((state) => selectUser(state));
  const token = sessionStorage.getItem("Token");
  const projectId = useSelector(selectProjectId);
  const firstApiSpec = useSelector(selectApiSpecFirstRender);

  const [isDisclaimerClosed, setIsDisclaimerClosed] = useState(false);

  const navigate = useNavigate();
  const Users = useSelector(selectUserProfile);

  //selected dropdown items constants
  const DEFAULT_LLM = llmData && {
    id: llmData[0]?.llm_id,
    title: llmData[0]?.label,
  };
  const DEFAULT_CONV_INPUT_TYPE = convInputTypeData && {
    id: convInputTypeData[0]?.id,
    title: convInputTypeData[0]?.label,
  };

  // have all llms and input types before sending to dropdown
  // changed logic -> have all data here and  pass to dropdown
  // rather that calling data in dropdown as it is giving bugs
  // only pass the data Setter which will change state of selected llms
  // and input types in store

  // for now dropdown has param for dataLoader if required
  useEffect(() => {
    if (token) {
      dispatch(loadLLMs());
      dispatch(loadConvoInputType());
    }
  }, []);

  useEffect(() => {
    if (
      selectedConvoInputType?.title === "API specification" &&
      !firstApiSpec
    ) {
      dispatch(setAPIspecOpenState(true));
    }
  }, [selectedConvoInputType]);

  useEffect(() => {
    if (convInputTypeData) {
      dispatch(
        setselectedConvoInputType({
          id: convInputTypeData[0]?.id,
          title: convInputTypeData[0]?.label,
        })
      );
    }
  }, [convInputTypeData]);

  const llmMenuItems = llmData?.map((llm) => {
    return { id: llm.llm_id, title: llm.label, status: llm.status };
  });

  const convoInputMenuItems = convInputTypeData?.map((item) => {
    return { id: item.id, title: item.label, status: item.status };
  });

  const selectedLLM = (selected_llm) => {
    return dispatch(setSelectedLLM(selected_llm));
  };

  const selectedConvInputType = (selected_conv_input_type) => {
    return dispatch(setselectedConvoInputType(selected_conv_input_type));
  };

  const selectedAPISpecUrl = useSelector((state) => selectApiSpecURL(state));
  const selectedAPISpecMethod = useSelector((state) =>
    selectApiSpecMethod(state)
  );
  const selectedAPISpecDesc = useSelector((state) =>
    selectApiSpecDescription(state)
  );
  const selectedAPISpecParams = useSelector((state) =>
    selectApiSpecParamsData(state)
  );

  const selectedAPISpecInputMethod = useSelector((state) =>
    selectApiSpecInputType(state)
  );
  const selectedAPISpecJsonData = useSelector((state) =>
    selectApiSpecJsonData(state)
  );

  const callbackLoadNewConv = (respPromise, dispatch) => {
    respPromise
      .then((resp) => {
        if (resp.data?.status?.status_type === "SUCCESS") {
          dispatch(loadConversations(user?.id, projectId));
          navigate(`/chat/${resp?.data?.data?.conversation_id}`);
          dispatch(setSelectedConversation(resp?.data?.data));
          // dispatch(
          //   loadLLMResponse(
          //     resp.data?.data?.conversation_id,
          //     resp.data?.data?.mappings[0],
          //   ),
          // );
        }
      })
      .catch(() => {});
  };

  const dispatchFunc = (content) => {
    let title = "";
    if (selectedAPISpecMethod === "FORM")
      title = `Testcases for api ${selectedAPISpecUrl}`;
    else {
      title = `Testcases for ${content.slice(1, 30)}`;
    }
    dispatch(
      loadNewConvo(
        {
          title: title,
          status: "active",
          conversation_input_type: selectedConvoInputType?.id,
          llm: selectedLLMData?.id,
          userid: user?.id,
          content: content,
          project: Users?.current_project,
        },
        callbackLoadNewConv
      )
    );
  };

  const handleConfirm = () => {
    if (selectedAPISpecInputMethod === "FORM") {
      if (selectedAPISpecUrl?.length > 0 && selectedAPISpecDesc?.length > 0) {
        const filterdSpecObject = createSpecObj({
          api_endpoint: selectedAPISpecUrl,
          method: selectedAPISpecMethod,
          description: selectedAPISpecDesc,
          parameters: selectedAPISpecParams,
        });
        dispatchFunc(filterdSpecObject);
        dispatch(setAPIspecOpenState(false));
        dispatch(setAPISpecFirstDesc(true));
        dispatch(setAPISpecFirstUrl(true));
      }
    } else {
      if (selectedAPISpecJsonData?.length > 0) {
        if (jsonValidator(selectedAPISpecJsonData)) {
          dispatchFunc(selectedAPISpecJsonData);
          dispatch(setAPIspecOpenState(false));
        }
      }
    }
  };

  const handleDisclaimerClose = () => {
    setIsDisclaimerClosed(true);
  };

  return (
    <>
      <CommonModal
        childComp={APISpecForm}
        defaultModal={false}
        open={modalOpenState}
        setOpen={setAPIspecOpenState}
        title={"API Specification"}
        handleConfirm={handleConfirm}
        okText={"Continue"}
        onCancel={() => cancelHandler(dispatch)}
      />
      <div className="content__outercontainer">
        <div
          className={`disclaimer-testcase ${
            isDisclaimerClosed ? "no-display" : ""
          }`}
        >
          <Disclaimer small={true} closeHandler={handleDisclaimerClose} />
        </div>
        <div className="content__innercontainer">
          <div>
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
                      <InfoTooltip content="Choose the AI model engine that will process your request." />
                    </span>
                  }
                />
              ) : null}
            </div>
            {/* select entity to generate testcase */}
            <div className="entity__container">
              {convInputTypeData ? (
                <DropDown
                  disabled={false}
                  placeholder={"Select Large Input type"}
                  dataSetter={selectedConvInputType}
                  dataLoader={loadConvoInputType}
                  entityText={
                    <span style={{ display: 'flex', alignItems: 'center' }}>
                      Generated testcases
                      <InfoTooltip content="Select the type of source input (e.g., API Spec, Code) you will provide." />
                    </span>
                  }
                  selectedItem={
                    selectedConvoInputType
                      ? selectedConvoInputType
                      : DEFAULT_CONV_INPUT_TYPE
                  }
                  menuItems={convoInputMenuItems}
                />
              ) : null}
            </div>
          </div>

          {/* example prompts */}
          <div className="chat__container">
            {/* {selectedConvoInputType?.title === "API specification" && (
              <PromptExample
                title={constants.TG_ENTITY.API_SPECIFICATION}
                content={constants.API_SPECIFICATION_PROMPT}
              />
            )} */}
            {selectedConvoInputType?.title === "Problem Statement/Code" && (
              <PromptExample
                title={constants.TG_ENTITY.PROGRAM_STATEMENT}
                content={constants.PROGRAM_STATEMENT_PROMPT}
              />
            )}
          </div>
        </div>
      </div>
      <Footer className="empty-chat__footer">
        <div className="empty-chat__input">
          {/* {(selectedConvoInputType?.title === "Problem Statement/Code" ||
            "User Story") && } */}
          {selectedConvoInputType?.title === "API specification" ? (
            !modalOpenState && (
              <div style={{ display: 'inline-flex', alignItems: 'center' }}>
                <Button
                  className="regenerate__action--btn"
                  onClick={() => {
                    dispatch(setAPISpecFirstRender(false));
                    dispatch(setAPIspecOpenState(true));
                  }}
                >
                  <span>Add API </span>
                </Button>
                <InfoTooltip content="Configure the API details including endpoint, method, and parameters." />
              </div>
            )
          ) : (
            <ChatInput />
          )}
        </div>
      </Footer>
    </>
  );
}

export default EmptyChatWindow;