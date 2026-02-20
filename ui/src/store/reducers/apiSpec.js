import {
  SET_URL,
  SET_METHOD,
  SET_TABLE_DATA,
  SET_DESCRIPTION,
  SET_OPEN_STATE,
  SET_TABLE_NULL,
  SET_JSON_DATA,
  SET_INPUT_TYPE,
  ADD_INVALID_TABLE_DATA_IDS,
  REMOVE_VALID_TABLE_DATA_IDS,
  SET_FIRST_URL,
  SET_FIRST_DESC,
  SET_FIRST_RENDER,
  SWAGGER_API_JSON,
  SWAGGER_API_ENDPOINT_JSON_DATA,
  SWAGGER_FETCH_FAILED,
} from "../actiontypes";

const initialState = {
  openState: false,
  method: "GET",
  url: null,
  description: null,
  table_helper: {},
  inputType: "FORM",
  jsonData: null,
  invalid_table_data_ids: [],
  firstURL: true,
  firstDesc: true,
  firstRender: true,
  apiJson: false,
  apiData: false,
  swaggerFetchFailed: false,
};

export default function (state = initialState, action) {
  const { type, payload } = action;

  switch (type) {
    case SET_METHOD:
      return { ...state, method: payload };

    case SET_URL:
      return { ...state, url: payload };

    case SET_DESCRIPTION:
      return { ...state, description: payload };

    case SET_TABLE_DATA:
      return {
        ...state,
        table_helper: {
          ...state.table_helper,
          [action.payload.id]: action.payload.data,
        },
      };

    case SET_TABLE_NULL:
      return { ...state, table_helper: {} };

    case SET_OPEN_STATE:
      return {
        ...state,
        openState: payload,
      };

    case SET_JSON_DATA:
      return {
        ...state,
        jsonData: payload,
      };

    case SET_INPUT_TYPE:
      return {
        ...state,
        inputType: payload,
      };

    case ADD_INVALID_TABLE_DATA_IDS:
      return {
        ...state,
        invalid_table_data_ids: [...state.invalid_table_data_ids, payload],
      };

    case REMOVE_VALID_TABLE_DATA_IDS:
      return {
        ...state,
        invalid_table_data_ids: state.invalid_table_data_ids.filter(
          (table_id) => table_id !== payload,
        ),
      };

    case SET_FIRST_URL:
      return {
        ...state,
        firstURL: payload,
      };

    case SET_FIRST_DESC:
      return {
        ...state,
        firstDesc: payload,
      };

    case SET_FIRST_RENDER:
      return {
        ...state,
        firstRender: payload,
      };

    case SWAGGER_API_JSON:
      return {
        ...state,
        apiJson: payload,
      };

    case SWAGGER_API_ENDPOINT_JSON_DATA:
      return {
        ...state,
        apiData: payload,
      };

    case SWAGGER_FETCH_FAILED:
      return {
        ...state,
        swaggerFetchFailed: payload,
      };
  
    default:
      return state;
  }
}
