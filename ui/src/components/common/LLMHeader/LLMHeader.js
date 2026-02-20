import React from "react";

import "./LLMHeader.scss";
import DropDown from "../../common/DropDown/DropDown";
import { ReactComponent as Vector } from "../../../assets/Vector.svg";
import { useSelector } from "react-redux";
import { selectSelectedLLM } from "../../../store/selectors/chatSelectors";

const LLMHeader = () => {
  const currentConversationLLM = useSelector((state) =>
    selectSelectedLLM(state),
  );

  return (
    <div className="header__llm">
      {currentConversationLLM && (
        <DropDown
          prefix_icon={<Vector />}
          placeholder={
            currentConversationLLM ? currentConversationLLM.title : "Chat GPT"
          }
          disabled={true}
        />
      )}
    </div>
  );
};

export default LLMHeader;
