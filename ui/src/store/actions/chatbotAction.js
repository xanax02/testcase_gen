import constants from "../../constants";
import { actionFactory } from "../../libs/actionFactory";
import {
  REMOVE_FILE_FROM_LIST,
  SET_CHATBOT_ENTITY,
  SET_CONTINUE_DISABLED,
  SET_FILES_NULL,
  SET_FILE_LIST,
  SET_FILE_UPLOADING,
  SET_POLLING,
  SET_POLLING_NULL,
  SET_URL,
} from "../actiontypes";
import { selectSelectedApp } from "../selectors/appSelector";
import { selectUserId } from "../selectors/authSelectors";
import {
  selectMessages,
  selectSelectedConversation,
} from "../selectors/chatSelectors";
import {
  getAndSetSelectedConversation,
  loadConversations,
  loadLLMResponse,
  loadMessages,
} from "./chatActions";
import { setTaskLoading } from "./testcodeActions";

export const setChatbotEntitiy = (chatbotEntity) => {
  return {
    type: SET_CHATBOT_ENTITY,
    payload: chatbotEntity,
  };
};

export const setFileList = (fileList) => {
  return {
    type: SET_FILE_LIST,
    payload: fileList,
  };
};

export const removeFileFromList = (fileIndex) => {
  return {
    type: REMOVE_FILE_FROM_LIST,
    payload: fileIndex,
  };
};

export const setUrl = (payload) => {
  return {
    type: SET_URL,
    payload,
  };
};

export const setPollingIds = (payload) => {
  return {
    type: SET_POLLING,
    payload,
  };
};

export const setPollingIdsNull = () => {
  return { type: SET_POLLING_NULL };
};

export const setCbFilesNull = () => {
  return { type: SET_FILES_NULL };
};

export const loadProcessStatus = (task_id) => {
  return actionFactory({
    api: "get/api/rtask/rest/polling/task_id",
    failureToast: true,
    actionBase: "LOAD_PROCESS_STATUS",
    actionBody: {
      task_id,
    },
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === "SUCCESS") {
            if (constants.TASK_ENDED.includes(resp?.data?.data?.status_name)) {
              if (selectSelectedApp(getState()) === constants.CHATBOT) {
                dispatch(loadConversations(selectUserId(getState())));
              } else if (
                selectSelectedApp(getState()) === constants.TESTCODE_GENERATION
              ) {
                dispatch(
                  loadMessages(
                    selectSelectedConversation(getState()).conversation_id
                  )
                );
                dispatch(
                  getAndSetSelectedConversation(
                    selectSelectedConversation(getState()).conversation_id
                  )
                );

                const messageId = selectMessages(getState())?.at(
                  -1
                )?.message_id;
                if (resp.data?.data?.status_name === "Finished") {
                  dispatch(setTaskLoading(false));
                  if(selectSelectedApp(getState()) === constants.CHATBOT ||selectSelectedApp(getState()) === constants.USER_STORY_APP )
                  dispatch(
                    loadLLMResponse(
                      selectSelectedConversation(getState()).conversation_id,
                      messageId
                    )
                  );
                  else
                  {
                    return;
                  }
                } else if (resp.data?.data?.status_name === "Failed") {
                  dispatch(setTaskLoading(false));
                }
              } else if (
                selectSelectedApp(getState()) === constants.TESTCASE_GENERATION
              ) {
                if (resp.data?.data?.status_name === "Finished") {
                  dispatch(loadMessages(selectSelectedConversation(getState()).conversation_id));
                  
                } else {
                  dispatch(
                    loadMessages(
                      selectSelectedConversation(getState()).conversation_id
                    )
                  );
                }
              }
            }
          }
        })
        .catch((_) => {
          _;
        });
    },
  });
};

export const retryProcess = (task_id) => {
  return actionFactory({
    api: "post/api/rtask/rest/retry/task_id/",
    actionBase: "RETRY_PROCESS",
    actionBody: {
      task_id,
    },
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === "SUCCESS") {
            if (selectSelectedApp(getState()) === constants.CHATBOT) {
              dispatch(loadConversations(selectUserId(getState())));
            } else if (
              selectSelectedApp(getState()) === constants.TESTCODE_GENERATION ||
              selectSelectedApp(getState()) === constants.TESTCASE_GENERATION
            ) {
              dispatch(
                loadMessages(
                  selectSelectedConversation(getState()).conversation_id
                )
              );
            }
          }
        })
        .catch((_) => {
          _;
        });
    },
  });
};

export const setFileUploading = (payload) => {
  return { type: SET_FILE_UPLOADING, payload };
};

export const setContinueDisabled = (payload) => {
  return { type: SET_CONTINUE_DISABLED, payload };
};
