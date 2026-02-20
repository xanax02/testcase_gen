export const selectChatbot = (state) => {
  return state.chatbot;
};

export const selectedChatbotEntity = (state) => {
  return selectChatbot(state).chatbotEntity;
};

export const selectFileList = (state) => {
  return selectChatbot(state).fileList;
};

export const selectcbURls = (state) => {
  return selectChatbot(state).url;
};

export const selectPollingIds = (state) => {
  return selectChatbot(state).polling;
};

export const selectFileUploading = (state) => {
  return selectChatbot(state).file_uploading;
};

export const selectContinueDisabled = (state) => {
  return selectChatbot(state).continueDisabled;
};
