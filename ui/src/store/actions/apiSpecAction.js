import {
  SET_DESCRIPTION,
  SET_METHOD,
  SET_OPEN_STATE,
  SET_TABLE_DATA,
  SET_TABLE_NULL,
  SET_URL,
  SET_INPUT_TYPE,
  SET_JSON_DATA,
  ADD_INVALID_TABLE_DATA_IDS,
  REMOVE_VALID_TABLE_DATA_IDS,
  SET_FIRST_URL,
  SET_FIRST_DESC,
  SET_FIRST_RENDER,
} from "../actiontypes";

//                        TABLE  ACTIONS

//add data to table
export const setTableData = (id, data) => {
  return {
    type: SET_TABLE_DATA,
    payload: { id, data },
  };
};

// url actions
export const setAPISpecURL = (payload) => {
  return {
    type: SET_URL,
    payload,
  };
};

//description actions
export const setAPISpecDescription = (payload) => {
  return {
    type: SET_DESCRIPTION,
    payload,
  };
};

export const setAPIspecMethod = (payload) => {
  return {
    type: SET_METHOD,
    payload,
  };
};

export const setAPIspecOpenState = (payload) => {
  return {
    type: SET_OPEN_STATE,
    payload,
  };
};

export const setTableNull = () => {
  return { type: SET_TABLE_NULL };
};

export const setAPISpecJsonData = (payload) => {
  return { type: SET_JSON_DATA, payload };
};

export const setAPISpecInputType = (payload) => {
  return { type: SET_INPUT_TYPE, payload };
};

export const addInvalidTableDataId = (payload) => {
  return { type: ADD_INVALID_TABLE_DATA_IDS, payload };
};

export const removeValidTableDataId = (payload) => {
  return { type: REMOVE_VALID_TABLE_DATA_IDS, payload };
};

export const setAPISpecFirstUrl = (payload) => {
  return { type: SET_FIRST_URL, payload };
};

export const setAPISpecFirstDesc = (payload) => {
  return { type: SET_FIRST_DESC, payload };
};

export const setAPISpecFirstRender = (payload) => {
  return { type: SET_FIRST_RENDER, payload };
};
