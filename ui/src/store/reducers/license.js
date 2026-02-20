// licenseReducer.js
import {
  UPDATE_LICENSE_LIST,
  LOAD_LICENSE_LIST,
  UPLOAD_LICENSE_FAILURE,
  ACTIVATE_LICENSE_SUCCESS,
  ACTIVATE_LICENSE_FAILURE,
  LOAD_LICENSE_FAILURE,
  SET_SELECTED_LICENSE,
  SET_SELECTED_LICENSE_INDEX,
  SET_LOADING,
  SET_UPLOADED_LIC_FILE,
  SET_LICENSE_LOADING,
  IS_DISABLED,
  SET_TOTAL_COUNT,
  LOADING_UPLOAD,
} from "../actiontypes";

// Initial State for License Management
const initialState = {
  licenses: [], // List of licenses
  total: 0,
  isLoading: false, // General loading state for API calls
  uploadError: null, // Error message for upload failures
  activateError: null, // Error message for activation failures
  loadError: null, // Error message for license loading failures
  selected_license: null, // The currently selected license
  selected_license_index: null, // Index of the selected license
  uploadedLicFile: null,
  isLicenseLoading: false,
  isDisabled: false,
  loadingUpload: false,
};
// License Reducer
const licenseReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOAD_LICENSE_LIST:
      return {
        ...state,
        isLoading: false, // Set loading state when fetching licenses
      };
    case LOAD_LICENSE_FAILURE:
      return {
        ...state,
        isLoading: false, // Reset loading state on failure
        loadError: action.payload, // Store license loading error
      };
    case SET_TOTAL_COUNT:
      return { ...state, total: action.payload };
    case LOADING_UPLOAD:
      return {
        ...state,
        loadingUpload: action.payload,
      };
    case SET_UPLOADED_LIC_FILE:
      return { ...state, uploadedLicFile: action.payload };

    case UPDATE_LICENSE_LIST:
      return {
        ...state,
        licenses: action.payload,
        // total: action.payload.total, // Store the total count for pagination
        isLoading: false,
      };

    case SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };
    case ACTIVATE_LICENSE_SUCCESS:
      return {
        ...state,
        isLoading: false, // Reset loading state on success
        uploadError: null, // Clear any previous upload errors
        activateError: null, // Clear any previous activation errors
      };

    case ACTIVATE_LICENSE_FAILURE:
      return {
        ...state,
        isLoading: false, // Reset loading state on failure
        activateError: action.payload, // Store activation error
      };
    case UPLOAD_LICENSE_FAILURE:
      return {
        ...state,
        isLoading: false, // Reset loading state on failure
        uploadError: action.payload, // Store upload error
      };
    case SET_SELECTED_LICENSE:
      return {
        ...state,
        selected_license: action.payload, // Set the selected license
      };

    case SET_SELECTED_LICENSE_INDEX:
      return {
        ...state,
        selected_license_index: action.payload, // Set the selected license index
      };

    case SET_LICENSE_LOADING: // License-specific loading state
      return {
        ...state,
        isLicenseLoading: action.payload,
      };

    case IS_DISABLED: // License-specific loading state
      return {
        ...state,
        isDisabled: action.payload,
      };

    default:
      return state; // Return the current state if no matching action type
  }
};

export default licenseReducer;
