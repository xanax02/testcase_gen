import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setIsUpdating,
  setSelectedConversation,
  setUpdatedConvo,
  setNewSwaggerConversationValue,
  setSelectedLLM,
  setFocusedSwaggerConversation,
} from "../../../store/actions/chatActions";
import { routes } from "../../../constants/routes";
import { CLOSEDRAWER } from "../../../store/actiontypes";

import "./ConversationItem.scss";
import { Tooltip } from "antd";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMessage, faPen, faTrash } from "@fortawesome/free-solid-svg-icons";
import {
  selectConvoInputType,
  selectLLM,
} from "../../../store/selectors/chatSelectors";
import constants from "../../../constants";

const ConversationItem = ({
  selectedApp,
  selectedConversation,
  setOpen,
  conversation,
  swaggerConv,
}) => {
  const dispatch = useDispatch();
  const [icon, setIcon] = useState(faMessage);

  const inputTypes = useSelector(selectConvoInputType);
  const selectedInputTypeId = conversation.conversation_input_type;
  const llmData = useSelector((state) => selectLLM(state));

  const setConversationIcon = (inputTypes, selectedInputTypeId) => {
    const convoType = inputTypes?.find(
      (type) => type.id === selectedInputTypeId
    );

    if (convoType) {
      const selectedIcon = constants.CHATBOT_ICONS[convoType.label];
      if (selectedIcon) {
        setIcon(selectedIcon);
      }
    }
  };

  useEffect(() => {
    setConversationIcon(inputTypes, selectedInputTypeId);
  }, [inputTypes]);

  const llmMenuItems = llmData?.map((llm) => {
    return { id: llm.llm_id, title: llm.label, status: llm.status };
  });

  const handleConversationClick = (conversation) => {
    if (swaggerConv) {
      const fixedLLm = llmMenuItems?.find(
        (inst) => inst.id === conversation.llm
      );
      dispatch(setSelectedLLM(fixedLLm));
      dispatch(setNewSwaggerConversationValue(false));
      dispatch(setSelectedConversation(conversation));
      dispatch(setFocusedSwaggerConversation(conversation));
    } else {
      if (
        selectedConversation?.conversation_id !== conversation.conversation_id
      ) {
        dispatch(setSelectedConversation(conversation));
        dispatch(setUpdatedConvo(null));
      }
    }
    dispatch({ type: CLOSEDRAWER });
  };

  const handleDeleteConversation = (event) => {
    event.stopPropagation();
    setOpen(true);
  };

  const handleEdit = (event, conv) => {
    event.stopPropagation();
    dispatch(setIsUpdating({ ...conv }));
  };

  return (
    <Tooltip placement="top" title={conversation.title} mouseEnterDelay={0.8}>
      <NavLink
        to={
          swaggerConv
            ? selectedApp
              ? `${routes[selectedApp].NEW_SWAGGER_CHAT}${conversation.conversation_id}`
              : routes.ROOT
            : selectedApp
            ? `${routes[selectedApp].PATH}${conversation.conversation_id}`
            : routes.ROOT
        }
        isActive={(match, location) => {
          if (!match) return false;
          const pathname = location.pathname;
          const conversationId = conversation.conversation_id;
          return !pathname.endsWith("new") && pathname.includes(conversationId);
        }}
      >
        {({ isActive }) => {
          const isActiveBlock = isActive;
          return (
            <div
              className={`chat-history__block ${
                isActiveBlock ? "chat-history__block--isActive" : ""
              } ${
                selectedApp === constants.TESTCODE_GENERATION
                  ? "chat-history__block--testcode"
                  : ""
              }`}
              onClick={() => handleConversationClick(conversation)}
            >
              <div className="block__message">
                <FontAwesomeIcon
                  icon={icon}
                  className={
                    isActiveBlock ? "icon--active block-icon" : "block-icon"
                  }
                />
                <p
                  className={
                    isActiveBlock ? "block__title--isActive" : "block__title"
                  }
                >
                  {conversation.title}
                </p>
              </div>
              <div
                className={
                  isActiveBlock
                    ? "block__action block__action--isActive"
                    : "block__action"
                }
              >
                <FontAwesomeIcon
                  icon={faPen}
                  onClick={(event) => {
                    handleEdit(event, conversation);
                  }}
                />
                <FontAwesomeIcon
                  icon={faTrash}
                  onClick={(event) => {
                    handleDeleteConversation(event);
                  }}
                />
              </div>
            </div>
          );
        }}
      </NavLink>
    </Tooltip>
  );
};

export default ConversationItem;
