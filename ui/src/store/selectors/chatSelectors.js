export const selectChat = (state) => {
  return state.chat;
};

export const selectConversations = (state) => {
  return selectChat(state).conversations;
};

export const selectLoadingConversations = (state) => {
  return selectChat(state).loading_conversations;
};

export const selectSwaggerConversations = (state) => {
  return selectChat(state).swagger_conversations;
};

export const selectFocusedSwaggerConversations = (state) => {
  return selectChat(state).swagger_on_focus_conversation;
};

export const selectNewSwaggerConversation = (state) => {
  return selectChat(state).swagger_new_conversation;
};

export const selectSwaggerUrl = (state) => {
  return selectChat(state).swagger_url;
};

export const selectSwaggerApiFilters = (state) => {
  return selectChat(state).swagger_api_filters;
};

export const selectSelectedConversation = (state) => {
  return selectChat(state).selected_conversation;
};

export const selectLLM = (state) => {
  return selectChat(state).llms;
};

export const selectConvoInputType = (state) => {
  return selectChat(state).conv_input_types;
};

export const selectSelectedLLM = (state) => {
  return selectChat(state).selected_llm;
};

export const selectSelectedConvInputType = (state) => {
  return selectChat(state).selected_conv_input_type;
};

export const selectIsNewChat = (state) => {
  return selectChat(state).is_new_chat;
};

export const selectTestCase = (state) =>{
   return selectChat(state).testcase_data;
};

export const selectMessages = (state) => {
  return selectChat(state).messages;
};

export const selectSelectedTestcasesIds = (state) => {
  return selectChat(state).selected_testcases_ids;
};

export const selectSelectedTestcaseMessageId = (state) => {
  return selectChat(state).selected_testcase_message_id;
};

export const selectSelectedPromptExample = (state) => {
  return selectChat(state).selected_example_prompt;
};

export const selectRegeneratedMsgId = (state) => {
  return selectChat(state).regenerate_msg_id;
};
export const selectAddedInprocessConvIds = (state) => {
  return selectChat(state).inProcessConvIds;
};

export const selectConvoSwitchLoading = (state) => {
  return selectChat(state).convo_switch_loading;
};
export const selectAddedToolkitInprocessConvIds = (state) => {
  return selectChat(state).toolkitInprocessConvIds;
};

export const selectIsUpdating = (state) => {
  return selectChat(state).isUpdating;
};

export const selectUpdatedConvo = (state) => {
  return selectChat(state).updatedConvo;
};

export const selectTableDataFromId = (state) => {
  return selectChat(state).table_helper;
};

export const selectEmbedStatus = (state) => {
  return selectChat(state).embed_status;
};

export const selectTaskId = (state) => {
  return selectChat(state).selected_conversation?.task_id;
};

export const selectTaskStatus = (state) => {
  return selectSelectedConversation(state)?.task_status;
};

export const selectSwaggerPaginationLoading = (state) => {
  return selectChat(state).swaggerPaginationLoading;
};
