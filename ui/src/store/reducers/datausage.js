import {
  LOAD_DATA_USAGE,
  DATA_USAGE_SUCCESS,
  DATA_USAGE_FAILURE,
  UPDATE_DATA_USAGE,
  SET_DATA_USAGE_TOTAL_COUNT,
  LOAD_DATA_USAGE_LIST,
  UPDATE_DATA_USAGE_LIST,
  DATA_USAGE_SEARCH_SUCCESS,
  DATA_USAGE_SEARCH_FAILURE,
  DATA_USAGE_CLEAR_SEARCH_RESULTS,
  DATA_USAGE_SEARCH_REQUEST,
  SET_LOADING,
} from "../actiontypes";

// Initial State for User Data Usage
const initialState = {
  dataUsage: {},
  isLoading: false,
  error: null,
  totaluser: 0,
  dataUsageList: [],
  searchResults: [],
};

// Data Usage Reducer
const dataUsageReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOAD_DATA_USAGE:
      return {
        ...state,
        isLoading: true, // Set loading state when fetching data usage
        error: null, // Reset error state
      };

    case DATA_USAGE_SUCCESS:
      return {
        ...state,
        dataUsage: action.payload, // Update data usage with new data
        isLoading: false, // Reset loading state on success
        error: null, // Clear any previous errors
      };

    case DATA_USAGE_FAILURE:
      return {
        ...state,
        isLoading: false, // Reset loading state on failure
        error: action.payload, // Store data usage loading error
      };

    case UPDATE_DATA_USAGE:
      return {
        ...state,
        dataUsage: action.payload,
        isLoading: false,
      };

    case SET_DATA_USAGE_TOTAL_COUNT:
      return {
        ...state,
        totaluser: action.payload,
      };

    case UPDATE_DATA_USAGE_LIST:
      return {
        ...state,
        dataUsageList: action.payload,
        isLoading: false,
      };

    case LOAD_DATA_USAGE_LIST:
      return {
        ...state,
        isLoading: false,
      };

    case DATA_USAGE_SEARCH_REQUEST:
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case DATA_USAGE_SEARCH_SUCCESS:
      return {
        ...state,
        isLoading: false,
        searchResults: action.payload,
      };

    case DATA_USAGE_SEARCH_FAILURE:
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case DATA_USAGE_CLEAR_SEARCH_RESULTS:
      return {
        ...state,
        searchResults: [],
        error: null,
      };

    case SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };

    default:
      return state;
  }
};

export default dataUsageReducer;
