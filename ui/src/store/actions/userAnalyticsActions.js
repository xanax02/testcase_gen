import { actionFactory } from "../../libs/actionFactory";
import {
    FETCH_ANALYTICS_DATA,
    FETCH_ANALYTICS_DATA_SUCCESS,
    FETCH_ANALYTICS_DATA_FAILURE,
    SET_ANALYTICS_LOADING,
} from "../actiontypes/index";

// Set loading state
export const setAnalyticsLoading = (isLoading) => ({
    type: SET_ANALYTICS_LOADING,
    payload: isLoading,
});

// Store analytics data
export const fetchAnalyticsDataSuccess = (data) => ({
    type: FETCH_ANALYTICS_DATA_SUCCESS,
    payload: data,
});

// Store analytics error
export const fetchAnalyticsDataFailure = (error) => ({
    type: FETCH_ANALYTICS_DATA_FAILURE,
    payload: error,
});

/**
 * Fetch bot message usage analytics
 * @param {Object} params - Query params for the API (user_id, time_period, start_date, end_date)
 */
export const fetchAnalyticsData = (params) => {
    // Build query string
    const query = new URLSearchParams(params).toString();
    const apiUrl = `/api/app-bot-message-usage/?${query}`;
    return actionFactory({
        api: `get${apiUrl}`,
        actionBase: FETCH_ANALYTICS_DATA,
        actionBody: {},
        failureToast: false,
        callback: async (respPromise, dispatch) => {
            dispatch(setAnalyticsLoading(true));
            try {
                const response = await respPromise;
                if (response?.data?.status?.status_type === "SUCCESS") {
                    dispatch(fetchAnalyticsDataSuccess(response.data.data));
                } else {
                    dispatch(fetchAnalyticsDataFailure("Failed to fetch analytics data"));
                }
            } catch (error) {
                dispatch(fetchAnalyticsDataFailure(error.message || "API error"));
            } finally {
                dispatch(setAnalyticsLoading(false));
            }
        },
    });
};
