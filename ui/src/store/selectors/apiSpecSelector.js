const selectApiSpec = (state) => {
  return state.apiSpec;
};

export const selectApiSpecMethod = (state) => {
  return selectApiSpec(state).method;
};

export const selectApiSpecURL = (state) => {
  return selectApiSpec(state).url;
};

export const selectApiSpecDescription = (state) => {
  return selectApiSpec(state).description;
};

export const selectApiSpecParamsData = (state) => {
  return selectApiSpec(state).table_helper;
};

export const selectApiSpecOpenState = (state) => {
  return selectApiSpec(state).openState;
};

export const selectApiSpecInputType = (state) => {
  return selectApiSpec(state).inputType;
};

export const selectApiSpecJsonData = (state) => {
  return selectApiSpec(state).jsonData;
};

export const selectInvalidTableDataIds = (state) => {
  return selectApiSpec(state).invalid_table_data_ids;
};

export const selectApiSpecFirstUrl = (state) => {
  return selectApiSpec(state).firstURL;
};

export const selectApiSpecFirstDesc = (state) => {
  return selectApiSpec(state).firstDesc;
};

export const selectApiSpecFirstRender = (state) => {
  return selectApiSpec(state).firstRender;
};

export const selectSwaggerJSON = (state) => {
  return selectApiSpec(state).apiJson;
};

export const selectSwaggerAPIData = (state) => {
  return selectApiSpec(state).apiData;
};

export const selectSwaggerFetchFailure = (state) => {
  return selectApiSpec(state).swaggerFetchFailed;
};
