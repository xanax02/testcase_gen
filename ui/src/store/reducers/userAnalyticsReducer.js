import {
    FETCH_ANALYTICS_DATA,
    FETCH_ANALYTICS_DATA_SUCCESS,
    FETCH_ANALYTICS_DATA_FAILURE,
    SET_ANALYTICS_LOADING,
} from "../actiontypes/index";

const initialState = {
    data: [],
    loading: false,
    error: null,
};

const userAnalyticsReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_ANALYTICS_DATA:
            return {
                ...state,
                loading: true,
                error: null,
            };
        case FETCH_ANALYTICS_DATA_SUCCESS:
            return {
                ...state,
                data: action.payload,
                loading: false,
                error: null,
            };
        case FETCH_ANALYTICS_DATA_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.payload,
            };
        case SET_ANALYTICS_LOADING:
            return {
                ...state,
                loading: action.payload,
            };
        default:
            return state;
    }
};

export default userAnalyticsReducer;
