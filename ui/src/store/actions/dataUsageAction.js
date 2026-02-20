import { actionFactory } from "../../libs/actionFactory";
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
} from "../actiontypes/index";

// Action to handle data usage success
export const dataUsageSuccess = (data) => ({
  type: DATA_USAGE_SUCCESS,
  payload: data,
});

// Action to handle data usage failure
export const dataUsageFailure = (error) => ({
  type: DATA_USAGE_FAILURE,
  payload: error,
});

// Action to update data usage
export const updateDataUsage = (data) => ({
  type: UPDATE_DATA_USAGE,
  payload: data,
});

// Action to update data usage total count
export const setDataUsageTotalCount = (count) => ({
  type: SET_DATA_USAGE_TOTAL_COUNT,
  payload: count,
});

export const updateDataUsageList = (dataUsageList) => ({
  type: UPDATE_DATA_USAGE_LIST,
  payload: dataUsageList,
});

export const searchRequest = () => ({
  type: DATA_USAGE_SEARCH_REQUEST,
});

export const searchSuccess = (data) => ({
  type: DATA_USAGE_SEARCH_SUCCESS,
  payload: data,
});

export const searchFailure = (error) => ({
  type: DATA_USAGE_SEARCH_FAILURE,
  payload: error,
});

export const clearSearchResults = () => ({
  type: DATA_USAGE_CLEAR_SEARCH_RESULTS,
});

export const setLoading = (isLoading) => ({
  type: SET_LOADING,
  payload: isLoading,
});

export const loadDataUsage = () => {
  return actionFactory({
    api: `get/api/data_usage/self/?page=1`,
    actionBase: LOAD_DATA_USAGE,
    actionBody: {},
    failureToast: false,
    callback: async (respPromise, dispatch) => {
      try {
        const response = await respPromise;

        // Check if response and response.data are present
        if (response && response.data) {
          const { data } = response;
          // Check if the status property is present
          if (data.status && data.status.status_type === "SUCCESS") {
            dispatch(dataUsageSuccess(data.data));
          } else {
            // Safely access status message or provide a default message
            const errorMessage =
              data.status?.status_message || "Failed to load data usage";
            dispatch(dataUsageFailure(errorMessage));
          }
        } else {
          // Handle the case where response or response.data is missing
          dispatch(
            dataUsageFailure("Invalid response structure or empty data"),
          );
        }
      } catch (error) {
        // Handle any unexpected errors
        dispatch(
          dataUsageFailure(
            error.message || "An error occurred while fetching data usage",
          ),
        );
      }
    },
  });
};

export const loadDataUsageList = ({ limit = 10, offset = 0, page = 1 }) => {
  const params = new URLSearchParams({ limit, offset, page });
  const url = `api/data_usage/users/app-data/?${params.toString()}`;
  const URL = `get/${url}`;
  return actionFactory({
    api: URL,
    failureToast: false,
    actionBase: LOAD_DATA_USAGE_LIST,
    actionBody: {},
    callback: (respPromise, dispatch) => {
      dispatch(setLoading(true));
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === "SUCCESS") {
            dispatch(updateDataUsageList(resp.data.data.results)); // Update license list
            dispatch(setDataUsageTotalCount(resp.data.data.count)); // Update total count
          } else {
            // dispatch(dataUsageFailure("Unexpected response format"));
          }
        })
        .catch(() => {})
        .finally(() => {
          dispatch(setLoading(false)); // End loading
        });
    },
  });
};

export const searchDataUsage = (searchTerm) => {
  return actionFactory({
    api: `get/api/data_usage/users/app-data/?username=${searchTerm}`,
    // failureToast: true,
    actionBase: DATA_USAGE_SEARCH_REQUEST,
    actionBody: {},
    callback: (respPromise, dispatch) => {
      dispatch(setLoading(true));
      respPromise
        .then((response) => {
          if (response && response.data) {
            const { data } = response;
            if (data.status && data.status.status_type === "SUCCESS") {
              dispatch(searchSuccess(data.data.results));
            } else {
              const errorMessage =
                data.status?.status_message || "Failed to load data usage";
              dispatch(searchFailure(errorMessage));
            }
          } else {
            dispatch(searchFailure("Invalid response structure or empty data"));
          }
        })
        .catch((error) => {
          dispatch(searchFailure(error.message));
        })
        .finally(() => {
          dispatch(setLoading(false)); // End loading
        });
    },
  });
};
