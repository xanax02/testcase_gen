const selectTestcode = (state) => {
  return state.testcode;
};

export const selectTestcodeSteps = (state) => {
  return selectTestcode(state).testcodeSteps;
};

export const selectTestcodeTemplates = (state) => {
  return selectTestcode(state).testcodeTemplates;
};

export const selectTestTemplateId = (state) => {
  return selectTestcode(state).testTemplateId;
};

export const selectTestTemplateName = (state) => {
  return selectTestcode(state).testTemplateName;
};
export const selectTestTemplateCode = (state) => {
  return selectTestcode(state).testTemplateCode;
};

export const selectTestTemplateSteps = (state) => {
  return selectTestcode(state).testTemplateSteps;
};

export const selectFlag = (state) => {
  return selectTestcode(state).flag;
};

export const selectTCFlag = (state) => {
  return selectTestcode(state).add_tc;
};

export const selectcodeid = (state) => {
  return selectTestcode(state).code_message_id;
};
export const selectcodedisabled = (state) => {
  return selectTestcode(state).code_disabled;
};

export const selecttasks = (state) => {
  return selectTestcode(state).tasks_in_queue;
};

export const selectTaskLoadingStatus = (state) => {
  return selectTestcode(state).task_loading;
};
