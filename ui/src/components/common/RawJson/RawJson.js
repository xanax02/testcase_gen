import TextArea from "antd/es/input/TextArea";
import React, { useEffect, useState } from "react";
import _ from "lodash";

import "./RawJson.scss";
import { useDispatch, useSelector } from "react-redux";
import {
  selectApiSpecJsonData,
  selectApiSpecOpenState,
} from "../../../store/selectors/apiSpecSelector";
import { setAPISpecJsonData } from "../../../store/actions/apiSpecAction";
import { jsonValidator } from "../../../libs/apiSpecFilters";
import { selectIsNewChat } from "../../../store/selectors/chatSelectors";

const RawJson = () => {
  const jsonVal = useSelector((state) => selectApiSpecJsonData(state));
  const isNewChat = useSelector((state) => selectIsNewChat(state));
  const [jsonData, setJsonData] = useState(
    jsonVal && !isNewChat ? jsonVal : ""
  );
  const dispatch = useDispatch();
  const [validJson, setValidJson] = useState(true);

  const modalOpenState = useSelector(selectApiSpecOpenState);

  useEffect(() => {
    setValidJson(jsonValidator(jsonData));
  }, [jsonData]);

  useEffect(() => {
    const deb = _.debounce(() => {
      dispatch(setAPISpecJsonData(jsonData));
    }, 100);

    deb();

    return () => {
      deb.cancel();
    };
  }, [jsonData]);

  useEffect(() => {
    if (modalOpenState === false) {
      setJsonData("");
    }
  }, [modalOpenState]);

  const handleChange = (event) => {
    setJsonData(event.target.value);
  };

  const handleKeyDown = (event) => {
    const caretPos = event.target.selectionStart;
    const textAreaValue = event.target.value;
    if (event.shiftKey && event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();

      const textBeforeCursor = textAreaValue.substring(0, caretPos);
      const textAfterCursor = textAreaValue.substring(caretPos);
      const updatedTextAreaValue = textBeforeCursor + "\n" + textAfterCursor;
      setJsonData(updatedTextAreaValue);
      event.target.value = updatedTextAreaValue;
      event.target.selectionStart = event.target.selectionEnd = caretPos + 1;
    }
  };

  return (
    <div className="raw-json__container">
      <div className="raw-json__heading">
        <h4>Raw OpenApi Specifications(json)</h4>
      </div>
      <div className="json-desc__container">
        <TextArea
          autoSize={{ minRows: 15, maxRows: 15 }}
          className="raw-json__textarea"
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          value={jsonData}
        />
        {!validJson && jsonData?.length > 0 && <p>Please enter a valid json</p>}
      </div>
    </div>
  );
};

export default RawJson;
