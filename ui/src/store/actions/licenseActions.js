import { actionFactory } from "../../libs/actionFactory";
import constants from "../../constants";
import {message} from "antd";
import {
  UPDATE_LICENSE_LIST,
  LOAD_LICENSE_LIST,
  UPLOAD_LICENSE_SUCCESS,
  UPLOAD_LICENSE_FAILURE,
  ACTIVATE_LICENSE_SUCCESS,
  ACTIVATE_LICENSE_FAILURE,
  SET_SELECTED_LICENSE,
  SET_SELECTED_LICENSE_INDEX,
  LOAD_LICENSE_FAILURE,
  SET_LOADING,
  SET_UPLOADED_LIC_FILE,
  UPLOAD_LICENSE,
  SET_LICENSE_LOADING,
  IS_DISABLED,
  LOADING_UPLOAD,
  SET_TOTAL_COUNT,
} from "../actiontypes/index";

// Action creator to fetch the list of licenses

export const updateLicenseList = ({ licenses }) => ({
  type: UPDATE_LICENSE_LIST,
  payload: licenses,
});
//Action to handle the uploaded file
export const setUploadedLicFile = (file) => ({
  type: SET_UPLOADED_LIC_FILE,
  payload: file,
});

// Action to handle license upload success
export const uploadLicenseSuccess = (message) => ({
  type: UPLOAD_LICENSE_SUCCESS,
  payload: message,
});

// Action to handle license upload failure
export const uploadLicenseFailure = (error) => ({
  type: UPLOAD_LICENSE_FAILURE,
  payload: error,
});

export const activateLicenseSuccess = () => ({
  type: ACTIVATE_LICENSE_SUCCESS,
});

// Action to handle license activation failure
export const activateLicenseFailure = (error) => ({
  type: ACTIVATE_LICENSE_FAILURE,
  payload: error,
});

export const setActiveLicense = (license) => ({
  type: SET_SELECTED_LICENSE,
  payload: license,
});

export const setLoading = (isLoading) => ({
  type: SET_LOADING,
  payload: isLoading,
});

export const setLicenseLoading = (isLicenseLoading) => ({
  type: SET_LICENSE_LOADING,
  payload: isLicenseLoading,
});

export const setisdisabled = (isDisabled) => ({
  type: IS_DISABLED,
  payload: isDisabled,
});

export const setActiveLicenseIndex = (index) => ({
  type: SET_SELECTED_LICENSE_INDEX,
  payload: index,
});
export const setLoadingUpload = (LoadingUpload) => ({
  type: LOADING_UPLOAD,
  payload: LoadingUpload,
});

export const setTotalCount = (count) => ({
  type: SET_TOTAL_COUNT,
  payload: count,
});

export const LoadLicenseFailure = (error) => ({
  type: LOAD_LICENSE_FAILURE,
  payload: error,
});

// Action to load the license list from API
export const loadLicenseList = ({ limit = 5, offset = 0, page = 1 }) => {
  const params = new URLSearchParams({ limit, offset, page });
  const url = `/api/license/licenses/?${params.toString()}`;
  return actionFactory({
    api: url,
    failureToast: true,
    actionBase: LOAD_LICENSE_LIST,
    actionBody: {},
    callback: async (respPromise, dispatch) => {
      try {
        dispatch(setLoading(true)); // Start loading
        const resp = await respPromise; // Await API response
        if (resp?.data?.status?.status_code === 200) {
          dispatch(setTotalCount(resp?.data?.data?.count));
          dispatch(updateLicenseList({ licenses: resp?.data?.data?.results })); // Update license list
        } else {
          dispatch(LoadLicenseFailure("Unexpected response format")); // Handle unexpected format
        }
      } catch (error) {
        dispatch(LoadLicenseFailure(error)); // Handle errors
      } finally {
        dispatch(setLoading(false)); // End loading
      }
    },
  });
};

export const uploadLicense = (file) => {
    if (!file) {
      message.error("No file selected. Please choose a valid license file.");
      return;
    }
  const reqBody = {
    file_data: [file],
  };

  return actionFactory({
    api: constants.LICENSE.APIS.upload_api,
    failureToast: true,
    successToast: constants.LICENSE.UPLOAD_MESSAGE,
    multipartReq: true,
    actionBase: UPLOAD_LICENSE,
    actionBody: {
      body: reqBody,
    },
    callback: async (respPromise, dispatch) => {
      dispatch(setLoadingUpload(true)); // Start loading
      
      try {
        const resp = await respPromise;
        if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
          dispatch(uploadLicenseSuccess(constants.LICENSE.UPLOAD_MESSAGE));
        } else {
          dispatch(uploadLicenseFailure("Unexpected response format"));
        }
      } catch (error) {
        dispatch(uploadLicenseFailure(error));
      } finally {
        dispatch(loadLicenseList({ limit: 5, offset: 0, page: 1 }));
        dispatch(setLoadingUpload(false)); // Stop loading
      }
    },
  });
};

// Function to activate a license by UUID
export const activateLicense = (uuid) => {
  if (!uuid || typeof uuid !== "string") {
    return (dispatch) => {
      dispatch(activateLicenseFailure(new Error("Invalid UUID provided")));
    };
  }

  return actionFactory({
    api: `post/api/license/activate-online/`,
    failureToast: true,
    successToast:"License Activated Successfully",
    actionBase: "ACTIVATE_LICENSE",
    actionBody: {
      body: { uuid },
    },
    callback: async (respPromise, dispatch) => {
      try {
        dispatch(setLicenseLoading(true)); // Start license-specific loading
        dispatch(setisdisabled(true)); // Disable Apply button initially
        const resp = await respPromise;
        if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
          dispatch(activateLicenseSuccess("License Activated Successfully.."));
        } else {
          dispatch(setisdisabled(false)); // Re-enable Apply button on failure
          dispatch(activateLicenseFailure("Unexpected response format"));
        }
      } catch (error) {
        dispatch(setisdisabled(false)); // Re-enable Apply button on error
        dispatch(activateLicenseFailure(error));
      } finally {
        dispatch(loadLicenseList({ limit: 5, offset: 0, page: 1 }));
        dispatch(setLicenseLoading(false)); // End license-specific loading
      }
    },
  });
};
