import DropDown from "../../common/DropDown/DropDown";
import { ReactComponent as Vector } from "../../../assets/Vector.svg";
import { useDispatch, useSelector } from "react-redux";
import {
  loadConversations,
  loadFirstMsgAndGenerateResp,
  loadLLMs,
  loadNewUserStoryConv,
  setSelectedConversation,
  setSelectedLLM,
} from "../../../store/actions/chatActions";
import { useEffect, useState } from "react";
import {
  selectLLM,
  selectSelectedLLM,
} from "../../../store/selectors/chatSelectors";
import "./EmptyUserStoryWindow.scss";
import { Input } from "antd";
import Disclaimer from "../../common/Disclaimer/Disclaimer";
import { useNavigate } from "react-router-dom";
import { ReactComponent as Sendbtn } from "./../../../assets/arrow-circle-right.svg";
import InfoTooltip from "../../common/InfoTooltip";

const EmptyUserStoryWindow = () => {
  const [prompt, setPrompt] = useState("");
  const [isDisclaimerClosed, setIsDisclaimerClosed] = useState(false);

  const selectedLLMData = useSelector((state) => selectSelectedLLM(state));
  const llmData = useSelector((state) => selectLLM(state));

  const dispatch = useDispatch();
  const token = sessionStorage.getItem("Token");

  useEffect(() => {
    if (token) {
      dispatch(loadLLMs());
    }
  }, []);

  const selectedLLM = (selected_llm) => {
    return dispatch(setSelectedLLM(selected_llm));
  };

  const DEFAULT_LLM = llmData && {
    id: llmData[0]?.llm_id,
    title: llmData[0]?.label,
  };

  const llmMenuItems = llmData?.map((llm) => {
    return { id: llm.llm_id, title: llm.label , status: llm.status };
  });

  const handleChange = (event) => {
    setPrompt(event.target.value);
  };

  const navigate = useNavigate();

  const userStoryApiCallback = (respPromise, dispatch) => {
    respPromise
      .then((resp) => {
        if (resp.data?.status?.status_type === "SUCCESS") {
          dispatch(loadConversations());
          navigate(`/us/${resp?.data?.data?.conversation_id}`);
          dispatch(setSelectedConversation(resp?.data?.data));
          dispatch(
            loadFirstMsgAndGenerateResp(resp?.data?.data?.conversation_id)
          );
        }
      })
      .catch(() => {});
  };

  const newChatSubmitHandler = () => {
    if (!prompt) return;
    const convoDetails = {
      conversation_title: `User story for ${prompt.slice(0, 30)}`,
      llm: selectedLLMData.id,
      content: prompt,
      message_type: "user",
    };
    dispatch(loadNewUserStoryConv(convoDetails, userStoryApiCallback));
  };

  const handleDisclaimerClose = () => {
    setIsDisclaimerClosed(true);
  };

  const handleKeyDown = (event) => {
    if (event.key == "Enter" && !event.shiftKey) {
      event.preventDefault();
      newChatSubmitHandler();
    }
  };

  return (
    <>
      <div className="content__outercontainer--userstory">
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
                    <InfoTooltip content="Choose the AI model engine to generate your user stories." />
                  </span>
                }
              />
            ) : null}
          </div>

          <div className="tc__chat__container">
            <div className="footer__input">
              <div className="userstory-input__container">
                <Input.TextArea
                  placeholder="Enter Teststeps"
                  className="userstory-input"
                  autoSize={{ minRows: 1, maxRows: 8 }}
                  onChange={handleChange}
                  style={{ border: "none" }}
                  onKeyDown={handleKeyDown}
                />
                <div>
                  <div type="primary" className="open-modal-button">
                    <Sendbtn
                      className="custom-icon"
                      onClick={newChatSubmitHandler}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmptyUserStoryWindow;
