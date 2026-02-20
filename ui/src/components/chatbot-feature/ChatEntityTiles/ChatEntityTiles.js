import React, { useEffect } from "react";
import "./ChatEntityTiles.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileLines,
  faFilePdf,
  faGlobe,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import {
  selectConvoInputType,
  selectSelectedConvInputType,
} from "../../../store/selectors/chatSelectors";
import {
  loadConvoInputType,
  setselectedConvoInputType,
} from "../../../store/actions/chatActions";
import constants from "../../../constants";
import { faGoogleDrive, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { setFileList, setUrl } from "../../../store/actions/chatbotAction";
import InfoTooltip from "../../common/InfoTooltip";

const EntityBox = ({ icon, text, disabled = false, onClick = null, description }) => {
  const selectedConvoInputType = useSelector(selectSelectedConvInputType);

  let active = false;
  if (text === selectedConvoInputType?.label) {
    active = true;
  }
  return (
    <>
      <div
        className={`entity__outer-box ${
          active ? "entity__outer-box--active" : ""
        }`}
        onClick={() => {
          if (onClick) onClick();
        }}
      >
        <div
          className={`entity__outer-box--container ${
            disabled ? "entity__outer-box--disabled" : ""
          }`}
        >
          <FontAwesomeIcon className="entity__outer-box--icon" icon={icon} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p className="entity__outer-box--text">{text}</p>
            {description && (
              <div onClick={(e) => e.stopPropagation()} style={{ marginLeft: "6px" }}>
                <InfoTooltip content={description} />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

const ChatEntitySelectors = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadConvoInputType(constants.CHATBOT));
  }, []);

  const convoInputTypeData = useSelector(selectConvoInputType);

  const handleTileClick = (convoTypeData) => {
    dispatch(setFileList(null));
    dispatch(setUrl(null));
    dispatch(setselectedConvoInputType(convoTypeData));
  };

  const type = constants.CHATBOT_CONVO_TYPES;

  // Descriptions for each input type
  const descriptions = {
    [type.PDF]: "Upload PDF documents to chat with their content.",
    [type.WEBSITE]: "Chat with content scraped from a provided URL.",
    [type.YOUTUBE]: "Summarize and chat about YouTube videos.",
    [type.LOCAL_VIDEO]: "Upload local video files to analyze and chat.",
    [type.TEXT]: "Paste raw text to analyze and discuss.",
    [type.DRIVE]: "Select files directly from your Google Drive.",
  };

  return (
    <>
      <div className="entities__outer-container">
        {convoInputTypeData?.map((convoType) => {
          if (convoType.status === "active") {
            switch (convoType.label) {
              case type.PDF:
                return (
                  <EntityBox
                    key={convoType.id}
                    icon={faFilePdf}
                    text={convoType.label}
                    description={descriptions[type.PDF]}
                    onClick={() => handleTileClick(convoType)}
                  />
                );
              case type.WEBSITE:
                return (
                  <EntityBox
                    key={convoType.id}
                    icon={faGlobe}
                    text={convoType.label}
                    description={descriptions[type.WEBSITE]}
                    onClick={() => handleTileClick(convoType)}
                  />
                );
              case type.YOUTUBE:
                return (
                  <EntityBox
                    key={convoType.id}
                    icon={faYoutube}
                    text={convoType.label}
                    description={descriptions[type.YOUTUBE]}
                    onClick={() => handleTileClick(convoType)}
                  />
                );
              case type.LOCAL_VIDEO:
                return (
                  <EntityBox
                    key={convoType.id}
                    icon={faVideo}
                    text={convoType.label}
                    description={descriptions[type.LOCAL_VIDEO]}
                    onClick={() => handleTileClick(convoType)}
                  />
                );
              case type.TEXT:
                return (
                  <EntityBox
                    key={convoType.id}
                    icon={faFileLines}
                    text={convoType.label}
                    description={descriptions[type.TEXT]}
                    onClick={() => handleTileClick(convoType)}
                  />
                );
              case type.DRIVE:
                return (
                  <EntityBox
                    key={convoType.id}
                    icon={faGoogleDrive}
                    text={convoType.label}
                    description={descriptions[type.DRIVE]}
                    onClick={() => handleTileClick(convoType)}
                  />
                );

              default:
                break;
            }
          } else if (convoType.status === "coming_soon") {
            return (
              <EntityBox
                key={convoType.id}
                disabled
                icon={faGlobe}
                text={convoType.label}
                description="This feature is coming soon."
              />
            );
          }
        })}
      </div>
    </>
  );
};

export default ChatEntitySelectors;
