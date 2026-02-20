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

const initialState = {
  chatbotEntity: null,
  fileList: null,
  url: null,
  file_uploading: false,
  polling: [],
  continueDisabled: true,
};

export default function (state = initialState, action) {
  const { type, payload } = action;
  switch (type) {
    case SET_CHATBOT_ENTITY:
      return { ...state, chatbotEntity: payload };
    case SET_FILE_LIST:
      return { ...state, fileList: payload };
    case REMOVE_FILE_FROM_LIST:
      return {
        ...state,
        fileList: state.fileList.filter((file, index) => index !== payload),
      };
    case SET_FILES_NULL:
      return { ...state, fileList: null };
    case SET_URL:
      return {
        ...state,
        url: payload,
      };

    case SET_POLLING:
      return {
        ...state,
        polling: [...state.polling, payload],
      };

    case SET_POLLING_NULL:
      return {
        ...state,
        polling: [],
      };
    case SET_FILE_UPLOADING:
      return {
        ...state,
        file_uploading: payload,
      };
    case SET_CONTINUE_DISABLED:
      return {
        ...state,
        continueDisabled: payload,
      };
    default:
      return state;
  }
}
