/* eslint-disable no-unused-vars */
import {
  LOAD_MY_CONVERSATIONS,
  LOAD_MY_SWAGGER_CONVERSATIONS,
  LOAD_MY_FOCUSED_SWAGGER_CONVERSATION,
  LOAD_MY_NEW_SWAGGER_CONVERSATION,
  LOAD_MY_SWAGGER_URL,
  SET_MY_SWAGGER_API_FILTERS,
  SELECT_CONVERSATION,
  LOAD_LLMS,
  SELECTED_LLM,
  LOAD_CONV_INPUT_TYPE,
  SELECTED_CONV_INPUT_TYPE,
  SET_IS_NEW_CONVO,
  LOAD_MESSAGES,
  SET_MESSAGES,
  SELECT_TESTCASES_IDS,
  SELECT_TESTCASE_MESSAGE_ID,
  GENERATE_CODE_LOADER_ID,
  SET_PROMPT_EXAMPLE,
  REGENERATE_MSG_ID,
  ADD_CONV_TO_INPROCESS,
  REMOVE_FROM_INPROCESS,
  CONVO_SWTICH_LOADING,
  REMOVE_FROM_TOOLKIT_INPROCESS,
  ADD_CONV_TO_TOOLKIT_INPROCESS,
  UPDATECONVERSATION,
  UPDATED_CONVERSATION,
  ADD_TABLE_DATA,
  SET_EMBEDDING_STATUS,
  SET_CODE_MESSAGE_ID,
  SET_SWAGGER_PAGINATION_LOADING,
  SET_SELECTED_TESTCASES,
  FETCH_TESTCASE_DATA,
  FETCH_TESTCASE_DATA_SUCCESS,
  FETCH_TESTCASE_DATA_FAILURE,
  SET_TESTCASE_DATA_LOADING,
  LOADING_CONVERSATIONS,
} from "../actiontypes/index";

const initialState = {
  conversations: null,
  swagger_conversations: null,
  swagger_on_focus_conversation: null,
  swagger_new_conversation: true,
  swagger_url: null,
  swagger_api_filters: [],
  selected_conversation: null,
  messages: null,
  llms: null,
  selected_llm: null,
  conv_input_types: null,
  selected_conv_input_type: null,
  is_new_chat: true,
  inProcessConvIds: [],
  selected_testcases_ids: null,
  selected_testcase_message_id: null,
  generate_code_loader_id: null,
  selected_example_prompt: null,
  regenerate_msg_id: null,
  convo_switch_loading: false,
  toolkitInprocessConvIds: [],
  isUpdating: null,
  updatedConvo: null,
  table_helper: {},
  embed_status: false,
  code_message_id: null,
  selectedTestcasesData: null,
  testcase_data:null,
  testcase_error:null,
};

export default function (state = initialState, action) {
  const { type, payload } = action;
  switch (type) {
    case SET_CODE_MESSAGE_ID:
      return { ...state, code_message_id: payload };
    case LOAD_MY_CONVERSATIONS:
      return { ...state, conversations: payload };
    case LOADING_CONVERSATIONS:
      return { ...state, loading_conversations: payload };
    case LOAD_MY_SWAGGER_CONVERSATIONS:
      return { ...state, swagger_conversations: payload };
    case LOAD_MY_FOCUSED_SWAGGER_CONVERSATION:
      return { ...state, swagger_on_focus_conversation: payload };
    case LOAD_MY_NEW_SWAGGER_CONVERSATION:
      return { ...state, swagger_new_conversation: payload };
    case LOAD_MY_SWAGGER_URL:
      return { ...state, swagger_url: payload };
    case SET_MY_SWAGGER_API_FILTERS:
      return { ...state, swagger_api_filters: payload };
    case SELECT_CONVERSATION:
      return { ...state, selected_conversation: payload };
    case LOAD_LLMS:
      return { ...state, llms: payload };
    case SELECTED_LLM:
      return { ...state, selected_llm: payload };
    case LOAD_CONV_INPUT_TYPE:
      return { ...state, conv_input_types: payload };
    case SELECTED_CONV_INPUT_TYPE:
      return { ...state, selected_conv_input_type: payload };

    case UPDATECONVERSATION:
      return { ...state, isUpdating: payload };

    case UPDATED_CONVERSATION:
      return { ...state, updatedConvo: payload };

    ///////////// new conversation /////////
    // case LOAD_NEW_CONVO:
    //   return { ...state, selected_conversation: payload };
    case SET_IS_NEW_CONVO:
      return { ...state, is_new_chat: payload };

    case SET_PROMPT_EXAMPLE:
      return { ...state, selected_example_prompt: payload };

    ////////////// messages //////////////////
    case LOAD_MESSAGES:
      return { ...state, messages: payload };
    case SET_MESSAGES:
      return { ...state, messages: payload };

    case SELECT_TESTCASES_IDS:
      return { ...state, selected_testcases_ids: payload };

    case SELECT_TESTCASE_MESSAGE_ID:
      return { ...state, selected_testcase_message_id: payload };

    case SET_SELECTED_TESTCASES:
      return {
        ...state,
        selectedTestcasesData: action.payload.selectedRowsData
      };
    case FETCH_TESTCASE_DATA:
            return {
              ...state,
              error: null, // Clear any previous errors
            };
    case FETCH_TESTCASE_DATA_SUCCESS:
      return { ...state, loading: false, testcase_data: action.payload };
    case FETCH_TESTCASE_DATA_FAILURE:
      return { ...state, loading: false, testcase_error: action.error };
    ///////////// loader ///////////////////

    case GENERATE_CODE_LOADER_ID:
      return { ...state, generate_code_loader_id: payload };
    
    case SET_TESTCASE_DATA_LOADING:
      return { ...state, loading: action.payload };


    case REGENERATE_MSG_ID:
      return { ...state, regenerate_msg_id: payload };

    case ADD_CONV_TO_INPROCESS:
      return {
        ...state,
        inProcessConvIds: [...state.inProcessConvIds, payload],
      };

    case REMOVE_FROM_INPROCESS:
      return {
        ...state,
        inProcessConvIds: state.inProcessConvIds.filter((id) => id !== payload),
      };

    case CONVO_SWTICH_LOADING:
      return { ...state, convo_switch_loading: payload };

    case ADD_CONV_TO_TOOLKIT_INPROCESS:
      return {
        ...state,
        toolkitInprocessConvIds: [...state.toolkitInprocessConvIds, payload],
      };

    case REMOVE_FROM_TOOLKIT_INPROCESS:
      return {
        ...state,
        toolkitInprocessConvIds: state.toolkitInprocessConvIds.filter(
          (id) => id !== payload
        ),
      };

    case ADD_TABLE_DATA:
      return {
        ...state,
        table_helper: {
          ...state.table_helper,
          [action.payload.id]: action.payload.data,
        },
      };

    case SET_EMBEDDING_STATUS:
      return {
        ...state,
        embed_status: payload,
      };
    case SET_SWAGGER_PAGINATION_LOADING:
      return { ...state, swaggerPaginationLoading: payload };

    default:
      return state;
  }
}
