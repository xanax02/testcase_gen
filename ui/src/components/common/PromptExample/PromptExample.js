import React from "react";

import "./PromptExample.scss";
import { useDispatch } from "react-redux";
import { setSelectedPromptExample } from "../../../store/actions/chatActions";

const PromptExample = ({ title, content }) => {
  const dispatch = useDispatch();
  const handleExampleClick = () => {
    dispatch(setSelectedPromptExample(title));
  };
  return (
    <>
      <div className="prompt__container" onClick={handleExampleClick}>
        {title && <p className="prompt__header">{title}</p>}
        {content && <pre className="prompt__content">{content}</pre>}
      </div>
    </>
  );
};

export default PromptExample;
