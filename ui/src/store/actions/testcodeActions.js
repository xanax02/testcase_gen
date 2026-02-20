/* eslint-disable no-unused-vars */

import { actionFactory } from "../../libs/actionFactory";
import { injector } from "../../libs/apiModder";
import constants from "../../constants";
import { pollTaskStatus } from "../actions/RagActions";
import { selectSelectedConversation } from "../selectors/chatSelectors";
import { selectUserProfile } from "../selectors/RagSelectors";
import {
  ADD_TEMPLATE,
  ADD_TEST_TEMPLATE_CODE,
  ADD_TEST_TEMPLATE_ID,
  ADD_TEST_TEMPLATE_STEPS,
  EDIT_TEMPLATE,
  FLAG,
  RECREATE_USER_MSG,
  // LOAD_NEW_CHATBOT_CONVO,
  REMOVE_ALL_TEMPLATES,
  REMOVE_TEMPLATE,
  SET_STEPS,
  UPDATE_TC_FLAG,
  LOAD_TASKS,
  SET_TASKS_IN_QUEUE,
  REORDER_TEMPLATES,
  ADD_TEMPLATE_TOP, // Add the new action type import
  ADD_TEST_TEMPLATE_NAME,
  LOAD_MY_CONVERSATIONS,
  SET_TASK_LOADING,
} from "../actiontypes";
import {
  getAndSetSelectedConversation,
  loadMessages,
  removeFromToolkitInprocess,
  setConversations,
  setLoadingConversations,
  loadLLMResponse,
} from "./chatActions";
import { callToast } from "../../components/common/Toast/toastHelper";

export const setTestCodeSteps = (payload) => {
  return { type: SET_STEPS, payload };
};

export const setTestcodeTemplate = (payload) => {
  return { type: ADD_TEMPLATE, payload };
};

export const setTestcodeTemplateTop = (payload) => {
  return { type: ADD_TEMPLATE_TOP, payload };
};

export const removeTestcodeTemplate = (payload) => {
  return { type: REMOVE_TEMPLATE, payload };
};

export const setTestcodeTemplateNull = () => {
  return { type: REMOVE_ALL_TEMPLATES };
};

export const setTestTemplateId = (payload) => {
  return { type: ADD_TEST_TEMPLATE_ID, payload };
};

export const setTestTemplateName = (payload) => {
  return { type: ADD_TEST_TEMPLATE_NAME, payload };
};

export const setTestTemplateCode = (payload) => {
  return { type: ADD_TEST_TEMPLATE_CODE, payload };
};

export const setTestTemplateSteps = (payload) => {
  return { type: ADD_TEST_TEMPLATE_STEPS, payload };
};

export const setFlag = () => {
  return { type: FLAG };
};

export const editTemplate = (payload) => {
  return { type: EDIT_TEMPLATE, payload };
};

export const updatetcflag = (flag_val) => ({
  type: UPDATE_TC_FLAG,
  payload: flag_val,
});

// Action creator for reordering templates
export const reorderTemplates = (payload) => {
  return { type: REORDER_TEMPLATES, payload };
};

// Action creator for setting task loading state
export const setTaskLoading = (payload) => {
  return { type: SET_TASK_LOADING, payload };
};

export const loadNewTestcodeConv =
  (convoDetails, callback) => (dispatch, getState) => {
    try {
      const project_id = selectUserProfile(getState()).current_project;

      if (!project_id) {
        throw new Error("Project is missing. Please select a project.");
      }

      const urlInjector = injector();
      const url = `post/api/${urlInjector}conversations/`;

      // Create a shallow copy of convoDetails
      const convoPayload = {
        ...convoDetails,
        project_id: project_id, // Add/overwrite the project_id field
      };

      return dispatch(
        actionFactory({
          api: url,
          failureToast: true,
          actionBase: "LOAD_NEW_TESTCODE_CONVO",
          actionBody: {
            body: convoPayload,
          },
          callback: callback,
        })
      );
    } catch (error) {
      callToast(
        {
          title: constants.ERROR,
          description: error.message || error,
        },
        constants.ERROR_TOAST
      );
    }
  };

export const regenerateTestcodeResponse = (conversationId, messaageId) => {
  return actionFactory({
    api: "post/api/tcconversations/conversationId/messages/recreate_user_msg/",
    actionBase: RECREATE_USER_MSG,
    failureToast: true,
    actionBody: {
      body: {
        message_id: messaageId,
      },
      conversationId: conversationId,
    },
    callback: (respPromise, dispatch) => {
      respPromise
        .then((resp) => {
          if (resp.data?.status?.status_type === "SUCCESS") {
            dispatch(loadMessages(conversationId));
            // dispatch(
            //   loadLLMResponse(conversationId, resp.data?.data?.message_id),
            // );
          }
        })
        .catch((_) => {
          dispatch(removeFromToolkitInprocess(conversationId));
        });
    },
  });
};

export const generateReview = ({
  codeMessageId,
  input,
  teststepMessageId,
  autoReview,
}) => {
  let apiPayload = {
    code_message_id: codeMessageId,
    input,
    teststeps_message_id: teststepMessageId,
    auto_review: autoReview,
  };

  return actionFactory({
    api: "post/api/tcconversations/generate-review/",
    actionBase: "GENERATE_REVIEW",
    actionBody: {
      body: apiPayload,
    },
    failureToast: true,
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
            // const taskId = resp?.data?.data?.task_id;
            const conversationId = resp?.data?.data?.conversation_id;
            // const messageId = resp?.data?.data?.message_id;

            // Load messages immediately to show user message
            dispatch(loadMessages(conversationId));

            // if (taskId) {
            //   const conversation_id = selectSelectedConversation(getState()).conversation_id;
            //   dispatch(loadMessages(conversation_id));
            //   if(input === "")
            //   dispatch(pollTaskStatus(taskId, "TESTCODE",conversationId, messageId,true,true));
            //   else
            //   dispatch(pollTaskStatus(taskId, "TESTCODE",conversationId, messageId,false,true));
            // }
          } else {
            const errorMessage = resp?.data?.status?.status_message;
          }
        })
        .catch((error) => {
          const errorMessage =
            error?.response?.data?.message ||
            error.message ||
            constants.RAG.TOAST_MESSAGES.errorGenerateReview;
        });
    },
  });
};

export const loadTasks = () => {
  return actionFactory({
    api: "/api/rtask/rest/queue/status/",
    failureToast: true,
    actionBase: LOAD_TASKS,
    callback: (respPromise, dispatch) => {
      respPromise
        .then((resp) => {
          dispatch({ type: SET_TASKS_IN_QUEUE, payload: resp.data.data });
        })
        .catch((_) => {
          callToast(
            {
              title: constants.ERROR,
              description: "Failed to load tasks. Please try again later.",
            },
            constants.ERROR_TOAST
          );
        });
    },
  });
};

export const bulkUpload = (
  folder_id,
  project_id,
  llm_id,
  csv_file,
  callback
) => {
  return actionFactory({
    api: "post/api/bulk_upload_testcases/bulk-upload/",
    failureToast: true,
    multipartReq: true,
    actionBody: {
      body: {
        project_id,
        llm_id,
        folder_id,
        csv_file,
      },
    },
    callback,
  });
};

/**
 * Action to submit rating feedback for a message
 * @param {number} rating - Required: The rating value (1-10)
 * @param {string} message_id - Required: ID of the message being rated
 * @param {string} comment - Optional: Review comment for the rating
 * @returns {Object} Action object
 */
export const submitRatingFeedback = (rating, message_id, comment = "", selectedApp,difficulty_level,time_to_finalize) => {
  return actionFactory({
    api: `post/api/${selectedApp === constants.TESTCODE_GENERATION ? "tcconversations" : "conversations"}/submit_feedback/`,
    actionBase: "SUBMIT_RATING_FEEDBACK",
    successToast: "Your feedback has been submitted successfully.",
    actionBody: {
      body: {
        rating,
        feedback: comment,
        message_id,
        difficulty_level,
        time_to_finalize,
      },
    },
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then(() => {
          dispatch(
            loadMessages(selectSelectedConversation(getState()).conversation_id)
          );
        })
        .catch(() => {
          callToast(
            {
              title: constants.ERROR,
              description: "Failed to submit feedback.",
            },
            constants.ERROR_TOAST
          );
        });
    },
  });
};
