import React, { useEffect, useState } from "react";

import "./URLInput.scss";
import { ConfigProvider, Input } from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  setContinueDisabled,
  setUrl,
} from "../../../store/actions/chatbotAction";
import { selectFileUploading } from "../../../store/selectors/chatbotSelectors";
import { selectSelectedConvInputType } from "../../../store/selectors/chatSelectors";
import constants from "../../../constants";
import _ from "lodash";
import InfoTooltip from "../../common/InfoTooltip";

const URLInput = (props) => {
  const dispatch = useDispatch();
  const [inputURL, setInputUrl] = useState("");
  const [urlError, setUrlError] = useState(false);
  const isFileUploading = useSelector(selectFileUploading);
  const selectedConversationInputType = useSelector(
    selectSelectedConvInputType,
  );

  const handleChange = (event) => {
    dispatch(setUrl(event.target.value));
    setInputUrl(event.target.value);
  };

  useEffect(() => {
    setInputUrl("");
  }, [selectedConversationInputType]);

  const isDuplicateURL = (urls) => {
    const urlsArray = urls.split(";").map((url) => url.trim());
    const uniqueUrls = [...new Set(urlsArray.filter(Boolean))];
    return urlsArray.length !== uniqueUrls.length;
  };

  useEffect(() => {
    const deb = _.debounce(() => {
      if (inputURL.length > 0) {
        if (isDuplicateURL(inputURL)) {
          setUrlError(true);
          dispatch(setContinueDisabled(true));
        } else {
          setUrlError(false);
          dispatch(setContinueDisabled(false));
        }
      } else {
        setUrlError(false);
      }
    }, 500);

    deb();

    return () => {
      deb.cancel();
    };
  }, [inputURL]);

  const keyDownHandler = (e) => {
    if (e.key === "Enter" && inputURL?.length > 0) {
      props.onConfirm();
    }
  };

  const selectedConvoInputType = useSelector(
    selectSelectedConvInputType,
  )?.label;
  let type;
  if (selectedConvoInputType === constants.CHATBOT_CONVO_TYPES.DRIVE)
    type = "google drive";
  else if (selectedConvoInputType === constants.CHATBOT_CONVO_TYPES.YOUTUBE)
    type = "youtube";
  else type = "website";

  useEffect(() => {
    if (!isFileUploading) setInputUrl("");
  }, [isFileUploading]);

  return (
    <>
      <ConfigProvider
        theme={{
          components: {
            Input: {
              colorPrimary: "#d9d9d9",
              colorPrimaryHover: "#d9d9d9",
              controlOutlineWidth: 0,
              borderRadius: "4px",
            },
          },
        }}
      >
        <div className="input__display-text" style={{ display: 'flex', alignItems: 'center' }}>
          <span>{`Please enter ${type} URLs, separated by ';'`}</span>
          <InfoTooltip content={`Enter valid ${type} links. You can analyze multiple sources simultaneously by separating URLs with a semicolon (;).`} />
        </div>
        <Input
          onChange={handleChange}
          placeholder="https://www.example.com"
          onKeyDown={keyDownHandler}
          value={inputURL}
        />
        {urlError && (
          <p className="url_error">
            Ensure there are no duplicate URLs and remove any unwanted
            separators from the input.
          </p>
        )}
      </ConfigProvider>
    </>
  );
};

export default URLInput;