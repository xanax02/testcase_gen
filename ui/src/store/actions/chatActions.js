/* eslint-disable no-unused-vars */

import {
  LOAD_CONV_INPUT_TYPE,
  LOAD_LLMS,
  LOAD_MY_CONVERSATIONS,
  SELECTED_CONV_INPUT_TYPE,
  SELECTED_LLM,
  SELECT_CONVERSATION,
  LOAD_NEW_CONVO,
  LOAD_NEW_SWAGGER_CONVO,
  SET_IS_NEW_CONVO,
  LOAD_MESSAGES,
  LOAD_LLM_RESPONSE,
  DELETE_CONVERSATION,
  DELETE_SWAGGER_CONVERSATION,
  SET_MESSAGES,
  LOAD_SELECTED_LLM,
  SELECT_TESTCASES_IDS,
  SELECT_TESTCASE_MESSAGE_ID,
  GET_PYTEST_CODE,
  GENERATE_CODE_LOADER_ID,
  GET_TESTCASES_FILE,
  SET_PROMPT_EXAMPLE,
  REMOVE_FROM_INPROCESS,
  ADD_CONV_TO_INPROCESS,
  CONVO_SWTICH_LOADING,
  UPDATECONVERSATION,
  UPDATE_SWAGGER_CONVERSATION,
  ADD_CONV_TO_TOOLKIT_INPROCESS,
  REMOVE_FROM_TOOLKIT_INPROCESS,
  UPDATED_CONVERSATION,
  LOAD_SELECTED_CONVO_INPUT_TYPE,
  REGENERATE_MSG_ID,
  RECREATE_USER_MSG,
  SET_EMBEDDING_STATUS,
  LOAD_NEW_CHATBOT_CONVO,
  ADD_TABLE_DATA,
  LOAD_MY_SWAGGER_CONVERSATIONS,
  LOAD_MY_FOCUSED_SWAGGER_CONVERSATION,
  LOAD_MY_NEW_SWAGGER_CONVERSATION,
  LOAD_MY_SWAGGER_URL,
  SWAGGER_API_JSON,
  SWAGGER_API_ENDPOINT_JSON_DATA,
  GET_SWAGGER_API_ENDPOINTS_DATA,
  SAVE_SWAGGER_API_ENDPOINTS,
  UPDATE_SWAGGER_API_ENDPOINTS_DATA,
  UPDATE_MY_SWAGGER_CONVERSATIONS_TITLE,
  SWAGGER_FETCH_FAILED,
  SET_MY_SWAGGER_API_FILTERS,
  SET_CODE_MESSAGE_ID,
  LOAD_NEW_USER_STORY_CONV,
  LOAD_USER_STORY_MESSAGES,
  LOAD_SELECTED_CONVERSATION,
  SET_SWAGGER_PAGINATION_LOADING,
  SET_SELECTED_TESTCASES,
  FETCH_TESTCASE_DATA,
  FETCH_TESTCASE_DATA_SUCCESS,
  FETCH_TESTCASE_DATA_FAILURE,
  SET_TESTCASE_DATA_LOADING,
  LOADING_CONVERSATIONS,
  PARTIAL_UPDATE_FOLDER,
} from "../actiontypes/index";
import { actionFactory } from "../../libs/actionFactory";
import { selectUser } from "../selectors/authSelectors";
import {
  selectAddedInprocessConvIds,
  selectConversations,
  selectIsNewChat,
  selectSelectedConversation,
  selectTaskStatus,
  selectUpdatedConvo,
} from "../selectors/chatSelectors";
import {
  setAPISpecDescription,
  setAPISpecURL,
  setAPIspecMethod,
  setTableNull,
  setAPISpecJsonData,
  setAPISpecFirstDesc,
  setAPISpecFirstUrl,
  setAPISpecFirstRender,
} from "./apiSpecAction";
import constants from "../../constants";
import { injector } from "../../libs/apiModder";
import { selectSelectedApp } from "../selectors/appSelector";
import { selectProjectId, selectUserProfile } from "../selectors/RagSelectors";
import {
  setTaskLoading,
  setTestCodeSteps,
  setTestcodeTemplateNull,
} from "./testcodeActions";
import { sortLLMDataByDefault } from "../../libs/testCodeUtils";
import { callToast } from "../../components/common/Toast/toastHelper";
import { loadFolderConversations } from "./folderAction";

//                         CONVERSATION ACTIONS

// set prompt example in input

export const setcodeMessageId = (message_id) => ({
  type: SET_CODE_MESSAGE_ID,
  payload: message_id,
});

export const setSelectedPromptExample = (title) => {
  return { type: SET_PROMPT_EXAMPLE, payload: title };
};

export const setLoadingConversations = (payload) => {
  return { type: LOADING_CONVERSATIONS, payload: payload };
};

// LOAD_CONVERSATION -> loads conversation for sidebar
export const loadConversations = (user_id, projectId, params) => {
  const urlInjector = injector();

  // Determine if projectId should be included
  const shouldIncludeProjectId = urlInjector === "" || urlInjector === "tc";

  // Construct the URL conditionally
  const url =
    shouldIncludeProjectId && projectId
      ? `get/api/${urlInjector}conversations/?project_id=${projectId}`
      : `get/api/${urlInjector}conversations/`;

  // Conditionally include userId in params
  const finalParams = shouldIncludeProjectId
    ? { ...params } // Don't include userId
    : { ...params, userId: user_id };

  return actionFactory({
    api: url,
    actionBody: {
      params: finalParams,
    },
    actionBase: LOAD_MY_CONVERSATIONS,
    callback: (respPromise, dispatch, getState) => {
      dispatch(setLoadingConversations(true)); // Set loading to true before fetching
      respPromise
        .then((resp) => {
          dispatch(setConversations(resp["data"].data));
          dispatch(setLoadingConversations(false));
        })
        .catch((_) => {
          dispatch(setLoadingConversations(false)); // Ensure loading is set to false on error
        });
    },
  });
};

export const setConversations = (payload) => {
  return { type: LOAD_MY_CONVERSATIONS, payload: payload };
};

//SET_SELECTED_CONVERSATION -> to select currently ongoing conversation in redux store
export const setSelectedConversation =
  (conversation) => (dispatch, getState) => {
    if (conversation === null) {
      dispatch({ type: SELECT_CONVERSATION, payload: null });
      dispatch(setAPISpecDescription(null));
      dispatch(setAPISpecURL(null));
      dispatch(setAPIspecMethod("GET"));
      dispatch(setTableNull());
    } else if (conversation?.swagger_url) {
      dispatch({ type: SELECT_CONVERSATION, payload: conversation });
      dispatch(setSwaggerUrl(conversation?.swagger_url));
    } else {
      dispatch({ type: SELECT_CONVERSATION, payload: conversation });
      if (
        selectSelectedApp(getState()) !== constants.TESTCODE_GENERATION &&
        selectSelectedApp(getState()) !== constants.USER_STORY_APP
      ) {
        dispatch(
          loadSelectedConvoInputType(conversation.conversation_input_type)
        );
      }
      if (
        selectUpdatedConvo(getState())?.conversation_id !==
        conversation.conversation_id
      ) {
        dispatch(setConvoSwitchLoading(true));
        if (constants.TASK_CREATED.includes(selectTaskStatus(getState()))) {
          dispatch(setConvoSwitchLoading(false));
        } else {
          dispatch(loadMessages(conversation.conversation_id));
        }
      }
      dispatch(setIsNewChat(false));
      dispatch(
        loadSelectedLLM(
          conversation.llm instanceof Object
            ? conversation.llm.id
            : conversation.llm
        )
      );
      dispatch(setAPISpecDescription(null));
      dispatch(setAPISpecURL(null));
      dispatch(setTableNull());
      dispatch(setAPIspecMethod("GET"));
      dispatch(setIsUpdating(null));
      dispatch(setAPISpecJsonData(null));
      dispatch(setAPISpecFirstDesc(true));
      dispatch(setAPISpecFirstUrl(true));
      dispatch(setAPISpecFirstRender(true));
    }
  };

export const getAndSetSelectedConversation = (
  conversation_id,
  set_data = false
) => {
  const urlInjector = injector();
  return actionFactory({
    api: `get/api/${urlInjector}conversations/${conversation_id}`,
    failureToast: true,
    actionBase: LOAD_SELECTED_CONVERSATION,
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type == "SUCCESS") {
            dispatch({ type: SELECT_CONVERSATION, payload: resp?.data?.data });
            if (set_data) {
              dispatch(setSelectedConversation(resp?.data?.data));
            }
          } else {
            dispatch(setIsUpdating(null));
          }
        })
        .catch((_) => {
          dispatch(setIsUpdating(null));
        });
    },
  });
};

//LOAD_NEW_CONVO ->  initializing first chat and making new conversation
//                   the callback will contain navigate object which will navigate user to newly created conversation
export const loadNewConvo = (convoDetails, callback, fileData = false) => {
  let reqBody = {
    conversation_title: convoDetails.title,
    conversation_status: convoDetails.status,
    llm: convoDetails.llm,
    conversation_input_type: convoDetails.conversation_input_type,
    message_type: "user",
    project: convoDetails?.project,
  };

  if (fileData) {
    reqBody.file = convoDetails.content;
  } else {
    reqBody.content = convoDetails.content;
  }
  if (!convoDetails.project) {
    callToast(
      {
        tittle: "Error",
        description: "Project is required",
      },
      constants.ERROR_TOAST
    );
    return () => {};
  }
  const urlInjector = injector(true);
  return actionFactory({
    api: `post/api/${urlInjector}conversations/initialize_conversation/`,
    failureToast: true,
    actionBase: LOAD_NEW_CONVO,
    multipartReq: true,
    actionBody: {
      body: reqBody,
    },
    callback: callback,
  });
};

export const loadNewChatBotConv = (
  convoDetails,
  callback,
  fileData = false
) => {
  let reqBody = {
    title: convoDetails.title,
    status: convoDetails.status,
    llm: convoDetails.llm,
    conversation_input_type: convoDetails.conversation_input_type,
    message_type: "user",
  };

  if (fileData) {
    reqBody.file_data = convoDetails.content;
  } else {
    reqBody.extras = JSON.stringify({ web_url: convoDetails.content });
  }

  const urlInjector = injector();
  return actionFactory({
    api: `post/api/${urlInjector}conversations/`,
    failureToast: true,
    actionBase: LOAD_NEW_CHATBOT_CONVO,
    multipartReq: true,
    actionBody: {
      body: reqBody,
    },
    callback: callback,
  });
};
export const loadNewUserStoryConv = (convoDetails, callback) => {
  return actionFactory({
    api: "post/api/us_gen_conversations/",
    failureToast: true,
    actionBase: LOAD_NEW_USER_STORY_CONV,
    actionBody: {
      body: convoDetails,
    },
    callback,
  });
};

export const setSwaggerPaginationLoading = (loadingState) => {
  return {
    type: SET_SWAGGER_PAGINATION_LOADING,
    payload: loadingState,
  };
};

//DELETE_CONVERSATION -> deleting conversation fom db.
export const deleteConversation = (convId, extendedTask = null) => {
  const urlInjector = injector();
  return actionFactory({
    api: `delete/api/${urlInjector}conversations/${convId}/`,
    actionBase: DELETE_CONVERSATION,
    failureToast: true,
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp?.status == 204) {
            const user = selectUser(getState());
            const UserProfile = selectUserProfile(getState());
            dispatch(loadConversations(user.id, UserProfile?.current_project));
            dispatch(setSelectedConversation(null));
            dispatch(setMessages(null));
            dispatch(setIsNewChat(true));
            dispatch(setTestCodeSteps(null));
            dispatch(setTestcodeTemplateNull());
            dispatch(setRegenerateMsgId(null));
            if (extendedTask) {
              extendedTask();
            }
          }
        })
        .catch((_) => {});
    },
  });
};

//UPDATE_CONVERSATION -> updating the title of conversation
export const setUpdatedTitle = (conv, title, projectId, folderId = null) => {
  const urlInjector = injector();
  return actionFactory({
    api: `patch/api/${urlInjector}conversations/${conv.conversation_id}/`,
    actionBase: UPDATECONVERSATION,
    failureToast: true,
    successToast: "Saved Successfully",
    actionBody: {
      body: {
        title,
        status: conv.status,
        conversation_input_type: conv.conversation_input_type,
        llm: conv.llm,
        userId: conv.user_id,
        // folder_id: folderId,
      },
    },
    initialization: (p, dispatch, getState) => {
      const selectedApp = selectSelectedApp(getState());
      const conversations = selectConversations(getState());
      if(selectedApp === constants.TESTCODE_GENERATION){
        dispatch({type: PARTIAL_UPDATE_FOLDER, payload: {folderId, conversationId: conv.conversation_id, data: {...conv, title: title}}})
      }
      else {
        const conversationArray = Object.values(conversations).flat();
        const updatedConvos = conversationArray.map((convo) => {  
        if (
          convo.conversation_id ===
          selectSelectedConversation(getState()).conversation_id
        ) {
          return { ...convo, title: title };
        }
        return convo;
      });
      dispatch({
        type: LOAD_MY_CONVERSATIONS,
        payload: updatedConvos,
      });
      }
    },
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type == "SUCCESS") {
            const selectedAPp = selectSelectedApp(getState());
            if (selectedAPp == constants.TESTCODE_GENERATION) {
              dispatch(loadFolderConversations(folderId));
            } else {
              dispatch(loadConversations(conv.user_id, projectId));
            }
          } else {
            dispatch(setIsUpdating(null));
          }
        })
        .catch((_) => {
          dispatch(setIsUpdating(null));
        });
    },
  });
};

export const setIsUpdating = (convo) => {
  return {
    type: UPDATECONVERSATION,
    payload: convo,
  };
};

export const setUpdatedConvo = (convo) => {
  return {
    type: UPDATED_CONVERSATION,
    payload: convo,
  };
};

//////////////////////////////////////////////////////////////////////////////////////////////

//                         LLMS ACTIONS

//SET_SELECTED_LLM -> selecting LLM for response
export const setSelectedLLM = (llm) => {
  return { type: SELECTED_LLM, payload: llm };
};

//LOAD_LLMS -> loads and set llms from database
export const loadLLMs = (project_id = null) => {
  // Construct API URL with optional project_id
  let apiUrl = "get/api/llm-type/";
  if (project_id) {
    apiUrl += `?project_id=${project_id}`;
  }
  return actionFactory({
    api: apiUrl,
    failureToast: true,
    actionBase: LOAD_LLMS,
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (project_id) {
            const sortedLLMData = sortLLMDataByDefault(resp["data"]?.data);
            dispatch({ type: LOAD_LLMS, payload: sortedLLMData });
            dispatch(loadSelectedLLM(sortedLLMData[0].llm_id));
          } else {
            dispatch({ type: LOAD_LLMS, payload: resp["data"]?.data });
          }
        })
        .catch((_) => {});
    },
  });
};

//LOAD_SELECTED_LLM -> current conversation LLM
//                  -> if a user selects prev. created conv, this action fetches selected LLM for that convo.
export const loadSelectedLLM = (llm_id) => {
  return actionFactory({
    api: `get/api/llm-type/${llm_id}/`,
    actionBase: LOAD_SELECTED_LLM,
    failureToast: true,
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type == "SUCCESS") {
            dispatch(
              setSelectedLLM({
                id: resp?.data?.data?.llm_id,
                title: resp?.data?.data?.label,
              })
            );
          }
        })
        .catch((_) => {});
    },
  });
};
//////////////////////////////////////////////////////////////////////////////////////////////

//                         CONVOTYPE ACTIONS

// setting convo input for chat
export const setselectedConvoInputType = (convoType) => {
  return { type: SELECTED_CONV_INPUT_TYPE, payload: convoType };
};

//LOAD_CONVO_INPUT_TYPE -> load types of input available for for testcases from db
export const loadConvoInputType = (
  selectedApp = constants.TESTCASE_GENERATION
) => {
  let urlInjector = "";
  if (selectedApp === constants.CHATBOT) urlInjector = "cb";
  if (selectedApp === constants.TESTCODE_GENERATION) urlInjector = "tc";
  return actionFactory({
    api: `get/api/${urlInjector}conversation-type/`,
    failureToast: true,
    actionBase: LOAD_CONV_INPUT_TYPE,
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          dispatch({ type: LOAD_CONV_INPUT_TYPE, payload: resp["data"]?.data });
        })
        .catch((_) => {});
    },
  });
};

//Selected convo input type for the conversation
export const loadSelectedConvoInputType = (convo_type_id) => {
  const urlInjector = injector();
  return actionFactory({
    api: `get/api/${urlInjector}conversation-type/${convo_type_id}/`,
    failureToast: true,
    actionBase: LOAD_SELECTED_CONVO_INPUT_TYPE,
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type == "SUCCESS") {
            dispatch(
              setselectedConvoInputType({
                id: resp?.data?.data?.id,
                title: resp?.data?.data?.label,
              })
            );
          }
        })
        .catch((_) => {
          _;
        });
    },
  });
};
//////////////////////////////////////////////////////////////////////////////////////////////

//                         IS_NEW_CHAT ACTIONS

//SET_IS_NEW_CHAT CONVO -> sets the isNewChat as it is required for creating new conversation and calling loadNewConvo action
//                      -> if it is true the request will be handles by loadNewConvo action otherwise ___ action
export const setIsNewChat = (isNew) => {
  return { type: SET_IS_NEW_CONVO, payload: isNew };
};
//////////////////////////////////////////////////////////////////////////////////////////////

//                         MESSAGES ACTIONS

//SET_MESSAGES -> settingup messages state in redux store
export const setMessages = (messages) => {
  return {
    type: SET_MESSAGES,
    payload: messages,
  };
};

//LOAD_MESSAGES -> loading messages from backend for selected conv
export const loadMessages = (convId) => {
  if (convId === null) {
    return { type: LOAD_MESSAGES, payload: null };
  }
  const urlInjector = injector();
  return actionFactory({
    api: `get/api/${urlInjector}conversations/${convId}/messages/`,
    failureToast: true,
    actionBase: LOAD_MESSAGES,
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp.data?.status?.status_type === "SUCCESS") {
            if (!selectIsNewChat(getState())) {
              const convoMessages = resp?.data?.data;
              dispatch({ type: LOAD_MESSAGES, payload: convoMessages });
              if (convoMessages?.length > 1) {
                if (
                  convoMessages[convoMessages?.length - 1].message_type ===
                  "bot"
                ) {
                  dispatch(
                    setcodeMessageId(
                      convoMessages[convoMessages?.length - 1].message_id
                    )
                  );
                }
              }
              const inProcess_ids = selectAddedInprocessConvIds(getState());
              const inProcess = inProcess_ids.includes(convId);
              if (!inProcess) {
                if (
                  convoMessages &&
                  selectSelectedApp(getState()) !==
                    constants.TESTCODE_GENERATION &&
                  convoMessages[convoMessages.length - 1]?.message_type ===
                    "user" &&
                  !constants.TASK_CREATED.includes(
                    convoMessages?.at(-1)?.task_status
                  )
                ) {
                  dispatch(
                    setRegenerateMsgId(
                      convoMessages[convoMessages.length - 1].message_id
                    )
                  );
                } else if (
                  convoMessages &&
                  selectSelectedApp(getState()) ==
                    constants.TESTCODE_GENERATION &&
                  convoMessages[convoMessages.length - 1]?.message_type ===
                    "user" &&
                  constants.TASK_ENDED.includes(
                    convoMessages?.at(-1)?.task_status
                  )
                ) {
                  dispatch(
                    setRegenerateMsgId(
                      convoMessages[convoMessages.length - 1].message_id
                    )
                  );
                } else {
                  dispatch(setRegenerateMsgId(null));
                }
              }
            }
          }
          dispatch(setConvoSwitchLoading(false));
        })
        .catch((_) => {});
    },
  });
};

export const setRegenerateMsgId = (msgId) => {
  return {
    type: REGENERATE_MSG_ID,
    payload: msgId,
  };
};

export const addToToolkitInprocess = (convId) => {
  return {
    type: ADD_CONV_TO_TOOLKIT_INPROCESS,
    payload: convId,
  };
};

export const removeFromToolkitInprocess = (convId) => {
  return {
    type: REMOVE_FROM_TOOLKIT_INPROCESS,
    payload: convId,
  };
};

export const addConvToProcess = (convId) => {
  return {
    type: ADD_CONV_TO_INPROCESS,
    payload: convId,
  };
};

export const removeConvFromProcess = (convId) => {
  return {
    type: REMOVE_FROM_INPROCESS,
    payload: convId,
  };
};

//load userstory first message and generate response
export const loadFirstMsgAndGenerateResp = (convId) => {
  return actionFactory({
    api: `get/api/us_gen_conversations/${convId}/messages`,
    failureToast: true,
    actionBase: LOAD_USER_STORY_MESSAGES,
    callback: (resPromise, dispatch, getState) => {
      resPromise
        .then((resp) => {
          if (resp.data?.status?.status_type === constants.SUCCESS_TYPE) {
            if (resp.data?.data && resp.data?.data?.length > 0) {
              dispatch(
                loadLLMResponse(
                  resp.data.data[0].conversation_id,
                  resp.data.data[0].message_id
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

//LOAD_LLM_RESPONSE -> getting llm response for user prompt/message
export const loadLLMResponse = (convId, messId) => {
  const urlInjector = injector();
  return actionFactory({
    api: `post/api/${urlInjector}conversations/${convId}/messages/create_bot_message/`,
    failureToast: true,
    actionBase: LOAD_LLM_RESPONSE,
    actionBody: {
      body: {
        message_id: messId,
      },
      convId: convId,
    },
    initialization: (p, dispatch, getState) => {
      dispatch(addConvToProcess(convId));
      dispatch(setRegenerateMsgId(null));
    },
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp.data?.status?.status_type === "SUCCESS") {
            if (
              selectSelectedConversation(getState()).conversation_id === convId
            ) {
              dispatch(loadMessages(convId));
            }
            dispatch(removeConvFromProcess(convId));
            dispatch(removeFromToolkitInprocess(convId));
          } else {
            dispatch(setRegenerateMsgId(messId));
            dispatch(removeConvFromProcess(convId));
            dispatch(removeFromToolkitInprocess(convId));
            dispatch(loadMessages(convId));
          }
        })
        .catch(() => {
          dispatch(setRegenerateMsgId(messId));
          dispatch(removeFromToolkitInprocess(convId));
          dispatch(removeConvFromProcess(convId));
          if (selectSelectedApp(getState()) === constants.TESTCASE_GENERATION) {
            dispatch(loadMessages(convId));
          }
        })
        .finally(() => {
          dispatch(setTaskLoading(false)); // stops the taskLoading status of the testcode app
        });
    },
  });
};

//SELECT_SELECTED_MESSAGE_ID
export const setSelectedMessageId = (messaageId) => {
  return {
    type: SELECT_TESTCASE_MESSAGE_ID,
    payload: messaageId,
  };
};

// this action is for continuing the existing conversation
export const loadNextConversation = (
  conversationId,
  convoDetails,
  fileData
) => {
  let reqBody = {
    message_type: convoDetails.message_type,
    status: convoDetails.status,
  };

  if (fileData) {
    reqBody.file = convoDetails.content;
  } else {
    reqBody.content = convoDetails.content;
  }

  const urlInjector = injector();
  return actionFactory({
    api: `post/api/${urlInjector}conversations/conversationId/messages/create/`,
    actionBase: LOAD_MESSAGES,
    failureToast: true,
    multipartReq: true,
    actionBody: {
      body: reqBody,
      conversationId: conversationId,
    },
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp.data?.status?.status_type === "SUCCESS") {
            dispatch(loadMessages(conversationId));
            if (
              selectSelectedApp(getState()) === constants.CHATBOT ||
              selectSelectedApp(getState()) === constants.USER_STORY_APP
            ) {
              dispatch(
                loadLLMResponse(conversationId, resp.data?.data?.message_id)
              );
            }
          }
        })
        .catch((_) => {});
    },
  });
};

export const regenerateResponse = (conversationId, messaageId) => {
  const urlInjector = injector();
  return actionFactory({
    api: `post/api/${urlInjector}conversations/conversationId/messages/recreate_user_msg/`,
    actionBase: RECREATE_USER_MSG,
    failureToast: true,
    actionBody: {
      body: {
        message_id: messaageId,
      },
      conversationId: conversationId,
    },
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp.data?.status?.status_type === "SUCCESS") {
            dispatch(loadMessages(conversationId));
            // dispatch(
            //   loadLLMResponse(conversationId, resp.data?.data?.message_id)
            // );
          }
        })
        .catch((_) => {
          dispatch(removeFromToolkitInprocess(conversationId));
        });
    },
  });
};
//////////////////////////////////////////////////////////////////////////////////////////////

//                         LOADER ACTIONS
export const setConvoSwitchLoading = (boolean) => {
  return {
    type: CONVO_SWTICH_LOADING,
    payload: boolean,
  };
};

//////////////////////////////////////////////////////////////////////////////////////////////

//                        TESTCASE  ACTIONS

//select testcase
export const setSelectedTestcasesIds = (testcasesIds) => {
  return {
    type: SELECT_TESTCASES_IDS,
    payload: testcasesIds,
  };
};

// In your chatActions.js
export const setSelectedTestcases = (selectedRowsData) => ({
  type: SET_SELECTED_TESTCASES,
  payload: { selectedRowsData },
});

export const setGenerateCodeLoaderId = (messaageId) => {
  return {
    type: GENERATE_CODE_LOADER_ID,
    payload: messaageId,
  };
};

//pytest code action
export const getPytestCode = (
  conversation_id,
  selected_testcase_ids,
  user_message_id
) => {
  return actionFactory({
    api: `post/api/conversations/${conversation_id}/messages/pytest_code_generate/`,
    failureToast: true,
    actionBody: {
      body: {
        test_cases: [...selected_testcase_ids],
        message_id: user_message_id,
      },
    },
    initialization: (p, dispatch, getState) => {
      dispatch(addConvToProcess(conversation_id));
    },
    actionBase: GET_PYTEST_CODE,
    // eslint-disable-next-line no-unused-vars
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp.data?.status?.status_type === "SUCCESS") {
            if (
              selectSelectedConversation(getState()).conversation_id ===
              conversation_id
            ) {
              dispatch(loadMessages(conversation_id));
            }
            dispatch(removeConvFromProcess(conversation_id));
            dispatch(setGenerateCodeLoaderId(null));
            dispatch(removeFromToolkitInprocess(conversation_id));
          } else {
            dispatch(removeConvFromProcess(conversation_id));
            dispatch(setGenerateCodeLoaderId(null));
          }
        })
        .catch((_) => {
          dispatch(removeConvFromProcess(conversation_id));
          dispatch(setGenerateCodeLoaderId(null));
        });
    },
  });
};

export const getTestcasesFile = (conversation_id, selected_testcase_ids) => {
  return actionFactory({
    api: `post/api/conversations/${conversation_id}/messages/testcases/export/`,
    failureToast: true,
    actionBody: {
      body: {
        requestedtc: [...selected_testcase_ids],
      },
    },
    blobResponseType: true,
    actionBase: GET_TESTCASES_FILE,
    // eslint-disable-next-line no-unused-vars
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp?.status === 200) {
            const file = new Blob([resp.data], {
              type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });
            // Create a URL for the Blob object
            const fileUrl = window.URL.createObjectURL(file);

            // Create an anchor element to trigger the download
            const downloadLink = document.createElement("a");
            downloadLink.href = fileUrl;
            downloadLink.setAttribute("download", "testcases.xlsx"); // Set the filename here
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);
          }
        })
        .catch((_) => {});
    },
  });
};

//////////////////////////////////////////////////////////////////////////////////////////////

//                        TABLE  ACTIONS

//add data to table
export const addTableData = (id, data) => {
  return {
    type: ADD_TABLE_DATA,
    payload: { id, data },
  };
};

///////////////////////////////////////////////////////////////////////////////////////////////
//                        EMBEDDINGS_GENERATION_STATUS_ACTIONS

// setting status
export const setEmbedStatus = (payload) => {
  return { type: SET_EMBEDDING_STATUS, payload };
};

// SWAGGER API SPECIFICATION ACTIONS
export const setNewSwaggerConversationValue = (payload) => {
  return { type: LOAD_MY_NEW_SWAGGER_CONVERSATION, payload: payload };
};

export const swaggerApiJson = (payload) => {
  return { type: SWAGGER_API_JSON, payload };
};

export const swaggerApiEndpointJsonData = (payload) => {
  return { type: SWAGGER_API_ENDPOINT_JSON_DATA, payload };
};

export const swaggerFetchFailed = (payload) => {
  return { type: SWAGGER_FETCH_FAILED, payload };
};

export const setSwaggerConversations = (payload) => {
  return { type: LOAD_MY_SWAGGER_CONVERSATIONS, payload: payload };
};

export const setFocusedSwaggerConversation = (payload) => {
  return { type: LOAD_MY_FOCUSED_SWAGGER_CONVERSATION, payload: payload };
};

export const setSwaggerUrl = (payload) => {
  return { type: LOAD_MY_SWAGGER_URL, payload: payload };
};

// Swagger Conversations
export const loadSwaggerConversations = (user_id = null, project_id = null) => {
  const baseUrl = constants.SWAGGER_CONSTANTS.load_swagger_conversations_api;
  const apiUrl = project_id ? `${baseUrl}?project_id=${project_id}` : baseUrl;

  // Build params conditionally (include userId if provided)
  const params = {};
  if (user_id) {
    params.userId = user_id;
  }

  return actionFactory({
    api: apiUrl,
    actionBody: {
      params,
    },
    failureToast: true,
    actionBase: LOAD_MY_SWAGGER_CONVERSATIONS,
    callback: (respPromise, dispatch) => {
      respPromise
        .then((resp) => {
          dispatch(setSwaggerConversations(resp["data"].data));
        })
        .catch((_) => {});
    },
  });
};

export const initializeSwaggerConversation = (convoDetails) => {
  let reqBody = {
    swagger_url: convoDetails.swagger_url,
    title: convoDetails.title,
    llm: convoDetails.llm,
    project: convoDetails.project,
  };
  if (!convoDetails.project) {
    callToast(
      {
        tittle: "Error",
        description: "Project is required",
      },
      constants.ERROR_TOAST
    );
    return () => {};
  }
  return actionFactory({
    api: constants.SWAGGER_CONSTANTS.initialize_swagger_conversation_api,
    failureToast: true,
    actionBody: {
      body: reqBody,
    },
    actionBase: LOAD_NEW_SWAGGER_CONVO,
    callback: (respPromise, dispatch) => {
      respPromise
        .then((resp) => {
          dispatch(fetchSwaggerApiNSave(resp["data"]?.data?.conversation));
        })
        .catch((_) => {
          dispatch(swaggerFetchFailed(true));
        });
    },
  });
};

export const deleteSwaggerConversation = (convId) => {
  return actionFactory({
    api: constants.SWAGGER_CONSTANTS.delete_swagger_conversation_api.replace(
      "{conversation_id}",
      convId
    ),
    actionBase: DELETE_SWAGGER_CONVERSATION,
    failureToast: true,
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp?.status == 204) {
            dispatch(deleteSwaggerApiFilter(convId));
            dispatch(setNewSwaggerConversationValue(true));
            dispatch(setFocusedSwaggerConversation(null));
            dispatch(setSelectedConversation(null));
            dispatch(swaggerApiJson(false));
            const projectId = selectProjectId(getState());
            const userId = selectUserProfile(getState())?.user;
            dispatch(loadSwaggerConversations(userId, projectId));
          }
        })
        .catch((_) => {});
    },
  });
};

export const setUpdatedSwaggerTitle = (conv, title) => {
  return actionFactory({
    api: constants.SWAGGER_CONSTANTS.update_swagger_conversation_title_api.replace(
      "{conversation_id}",
      conv.conversation_id
    ),
    actionBase: UPDATE_SWAGGER_CONVERSATION,
    failureToast: true,
    successToast: "Saved Successfully",
    actionBody: {
      body: {
        swagger_url: conv.swagger_url,
        title: title,
        llm: conv.llm,
      },
    },
    initialization: (p, dispatch, getState) => {
      const conversations = selectConversations(getState());
      const conversationArray = Object.values(conversations).flat(); 
      const updatedConvos = conversationArray.map((convo) => {
        if (
          convo.conversation_id ===
          selectSelectedConversation(getState()).conversation_id
        ) {
          return { ...convo, title: title };
        }
        return convo;
      });
      dispatch({
        type: UPDATE_MY_SWAGGER_CONVERSATIONS_TITLE,
        payload: updatedConvos,
      });
    },
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type == "SUCCESS") {
            const userId = selectUserProfile(getState())?.user;
            const projectId = selectProjectId(getState());
            dispatch(loadSwaggerConversations(userId, projectId));
            dispatch(setIsUpdating(null));
          } else {
            dispatch(setIsUpdating(null));
          }
        })
        .catch((_) => {
          dispatch(setIsUpdating(null));
        });
    },
  });
};

// Swagger Api Endpoints Data
export const fetchAllSwaggerApi = (swagger_conversation, filters) => {
  const page = filters?.page_number ? filters?.page_number : 1;
  const limit = filters?.page_limit
    ? filters?.page_limit
    : constants.SWAGGER_CONSTANTS.table_page_size;
  const offset = (page - 1) * limit; // Calculate the correct offset
  let queryParams = new URLSearchParams({
    limit,
    offset,
    conversation_id: swagger_conversation?.conversation_id,
  });
  if (filters) {
    // Add filters only if they exist
    const encodedFilters = encodeURIComponent(JSON.stringify(filters));
    queryParams.append("filter_by", encodedFilters);
  }
  return actionFactory({
    api: `${
      constants.SWAGGER_CONSTANTS.fetch_swagger_endpoint_data_api
    }?${queryParams.toString()}`,
    failureToast: true,
    actionBase: GET_SWAGGER_API_ENDPOINTS_DATA,
    callback: (respPromise, dispatch) => {
      respPromise
        .then((resp) => {
          const api_list = resp.data?.data;
          dispatch(
            getApiSectionsList(swagger_conversation?.conversation_id, api_list)
          );
          dispatch(
            setSwaggerApiFilters(
              swagger_conversation?.conversation_id,
              page,
              limit,
              filters
            )
          );
          dispatch(setFocusedSwaggerConversation(swagger_conversation));
          dispatch(setSwaggerPaginationLoading(false));
        })
        .catch((_) => {
          dispatch(swaggerApiJson([]));
        });
    },
  });
};

export const fetchSwaggerApiNSave = (swagger_conversation) => {
  return actionFactory({
    api: constants.SWAGGER_CONSTANTS.save_swagger_endpoint_data_api,
    failureToast: true,
    successToast: (resp) => resp?.data?.data,
    actionBase: SAVE_SWAGGER_API_ENDPOINTS,
    actionBody: {
      body: {
        conversation_id: swagger_conversation?.conversation_id,
      },
    },
    callback: (respPromise, dispatch) => {
      respPromise
        .then((_) => {
          dispatch(fetchAllSwaggerApi(swagger_conversation, 10, 0));
        })
        .catch((_) => {
          dispatch(swaggerFetchFailed(true));
          dispatch(
            deleteSwaggerConversation(swagger_conversation?.conversation_id)
          );
        });
    },
  });
};

export const updateSwaggerGeneratedTCEndpoint = (data) => {
  return actionFactory({
    api: constants.SWAGGER_CONSTANTS.update_swagger_generated_testcase_api,
    failureToast: true,
    actionBase: UPDATE_SWAGGER_API_ENDPOINTS_DATA,
    actionBody: {
      body: data,
    },
    callback: (respPromise) => {
      respPromise.then((_) => {}).catch((_) => {});
    },
  });
};

export const getApiSectionsList = (conversation_id, api_list) => {
  return actionFactory({
    api: constants.SWAGGER_CONSTANTS.get_api_sections_list_api.replace(
      "{conversation_id}",
      conversation_id
    ),
    failureToast: true,
    actionBase: LOAD_MY_SWAGGER_CONVERSATIONS,
    callback: (respPromise, dispatch) => {
      respPromise
        .then((resp) => {
          const total_api_data = {
            ...api_list,
            api_sections: resp.data.data,
          };
          dispatch(swaggerApiJson(total_api_data));
        })
        .catch((_) => {});
    },
  });
};

export const setSwaggerApiFilters = (conv_id, page, limit, filters) => {
  return (dispatch, getState) => {
    const currentFilters = getState().chat.swagger_api_filters || [];
    const default_filter = {
      page_number: page ? page : 1,
      page_limit: limit ? limit : constants.SWAGGER_CONSTANTS.table_page_size,
      methods: filters.methods ? filters.methods : null,
      is_generated: filters.is_generated ? filters.is_generated : null,
      sort_criteria: filters.sort_criteria ? filters.sort_criteria : null,
      api_sections: filters.api_sections ? filters.api_sections : null,
      search_value: filters.search_value ? filters.search_value : null,
    };
    const newFilter = {
      swagger_conversation_id: conv_id,
      table_filters: default_filter,
    };

    // Check if conv_id already exists in the list
    const existingIndex = currentFilters.findIndex(
      (item) => item.swagger_conversation_id === conv_id
    );

    let updatedFilters;
    if (existingIndex !== -1) {
      // Update the existing object
      updatedFilters = currentFilters.map((item, index) =>
        index === existingIndex ? newFilter : item
      );
    } else {
      // Append the new object
      updatedFilters = [...currentFilters, newFilter];
    }

    dispatch({ type: SET_MY_SWAGGER_API_FILTERS, payload: updatedFilters });
  };
};

export const deleteSwaggerApiFilter = (conv_id) => {
  return (dispatch, getState) => {
    const currentFilters = getState().chat.swagger_api_filters || [];

    // Remove the object with the matching conv_id
    const updatedFilters = currentFilters.filter(
      (item) => item.swagger_conversation_id !== conv_id
    );

    dispatch({ type: SET_MY_SWAGGER_API_FILTERS, payload: updatedFilters });
  };
};

//TestCode TestCase Integration

export const ResetTestcaseData = () => ({
  type: FETCH_TESTCASE_DATA_SUCCESS,
  payload: null,
});

export const setLoading = (isLoading) => ({
  type: SET_TESTCASE_DATA_LOADING,
  payload: isLoading,
});

export const fetchTestCaseData = (params) => {
  try {
    // Validate required parameters
    if (!params || (!params.message_id && !params.conversation_id)) {
      callToast(
        {
          title: constants.ERROR,
          description: "Either message_id or conversation_id must be provided",
        },
        constants.ERROR_TOAST
      );
      return;
    }

    if (!params.test_cases || !Array.isArray(params.test_cases)) {
      callToast(
        {
          title: constants.ERROR,
          description: "test_cases must be provided as an array",
        },
        constants.ERROR_TOAST
      );
      return;
    }

    const { message_id, conversation_id, test_cases } = params;

    return actionFactory({
      api: constants.RAG.API_ENDPOINTS.TESTCASE_DATA,
      failureToast: true,
      actionBody: {
        body: {
          message_id,
          conversation_id,
          test_cases: [...test_cases],
        },
      },
      actionBase: FETCH_TESTCASE_DATA,
      callback: async (respPromise, dispatch) => {
        dispatch(setLoading(true));

        try {
          const resp = await respPromise;

          if (resp?.status === 200) {
            dispatch({
              type: FETCH_TESTCASE_DATA_SUCCESS,
              payload: resp.data.data.formatted_input,
            });
            return resp.data.data.formatted_input;
          } else {
            const errorMessage =
              resp?.data?.message ||
              constants.TOAST_MESSAGES.fetchTestCaseDataError;
            dispatch({
              type: FETCH_TESTCASE_DATA_FAILURE,
              error: errorMessage,
            });
          }
        } catch (error) {
          const errorMessage =
            error?.response?.data?.message ||
            error?.message ||
            constants.TOAST_MESSAGES.fetchTestCaseDataError;
          dispatch({
            type: FETCH_TESTCASE_DATA_FAILURE,
            error: errorMessage,
          });
          throw error; // Re-throw to allow component-level handling
        } finally {
          dispatch(setLoading(false));
        }
      },
    });
  } catch (error) {
    // Return a rejected promise to maintain consistent error handling
    return async (dispatch) => {
      dispatch({
        type: FETCH_TESTCASE_DATA_FAILURE,
        error: error.message,
      });
      dispatch(setLoading(false));
      throw error;
    };
  }
};
