/* eslint-disable no-unused-vars */

import { actionFactory } from "../../libs/actionFactory";
import {
  CREATE_FOLDER,
  DELETE_FOLDER,
  LOAD_FOLDER_CONVERSATIONS,
  SET_FOLDER_DATA,
  SET_FOLDER_DATA_ERROR,
  SET_FOLDER_DATA_LOADING,
  SET_FOLDER_ERROR,
  SET_FOLDER_LOADING,
  SET_FOLDERS,
  UPDATE_FOLDER,
} from "../actiontypes";
import constants from "../../constants";
import { callToast } from "../../components/common/Toast/toastHelper";

export const setFolders = (folders) => ({
  type: SET_FOLDERS,
  payload: folders,
});

export const setLoading = (loading) => ({
  type: SET_FOLDER_LOADING,
  payload: loading,
});

export const setError = (error) => ({
  type: SET_FOLDER_ERROR,
  payload: error,
});

export const setChildLoading = (loading) => ({
  type: SET_FOLDER_DATA_LOADING,
  payload: loading,
});

export const setChildError = (error) => ({
  type: SET_FOLDER_DATA_ERROR,
  payload: error,
});

export const setFolderWithData = (folderId, data) => ({
  type: SET_FOLDER_DATA,
  payload: { folderId, data },
});

export const fetchFolders = (projectId, shouldLoad = true) => {
  //shouldLoad is used to control whether to show loader or not while reloading folders
  return actionFactory({
    api: `get/api/folders/?project_id=${projectId}`,
    actionBase: SET_FOLDERS,
    failureToast: true,
    initialization: (p, dispatch) => {
      shouldLoad && dispatch(setLoading(true));
    },
    callback: (respPromise, dispatch) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
            dispatch(setFolders(resp?.data?.data));
          }
        })
        .catch((err) => {
          dispatch(setError(err));
        })
        .finally(() => {
          dispatch(setLoading(false));
        });
    },
  });
};

export const loadFolderConversations = (folderId) => {
  const url = `get/api/tcconversations/?folder_id=${folderId}`;

  return actionFactory({
    api: url,
    actionBase: LOAD_FOLDER_CONVERSATIONS,
    failureToast: true,
    initialization: (p, dispatch) => {
      dispatch(setChildLoading(true));
    },
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
            dispatch(setFolderWithData(folderId, resp?.data?.data));
          }
        })
        .catch((err) => {
          dispatch(setChildError(err)); // Ensure loading is set to false on error
        })
        .finally(() => {
          dispatch(setChildLoading(false));
        });
    },
  });
};

export const deleteFolder = (folderId, callbackFn) => {
  return actionFactory({
    api: `delete/api/folders/${folderId}/`,
    actionBase: DELETE_FOLDER,
    failureToast: true,
    callback: callbackFn,
  });
};

export const createFolder = (folderName, projectId, callbackFn) => {
  return actionFactory({
    api: `post/api/folders/`,
    actionBase: CREATE_FOLDER,
    failureToast: true,
    actionBody: {
      body: {
        project_id: projectId,
        name: folderName,
      },
    },
    callback: callbackFn,
  });
};

export const updateFolder = (folderId, folderName, callbackFn) => {
  return actionFactory({
    api: `put/api/folders/${folderId}/`,
    actionBase: UPDATE_FOLDER,
    failureToast: true,
    actionBody: {
      body: {
        name: folderName,
      },
    },
    callback: callbackFn,
  });
};

export const downloadFolderAsZip = (folderId, folderName) => {
  return actionFactory({
    api: `get/api/folders/${folderId}/download-zip/`,
    responseType: "blob",
    failureToast: true,
    callback: (respPromise) => {
      respPromise
        .then((response) => {
          if(response?.data?.status?.status_type === constants.SUCCESS_TYPE) {
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", `${folderName || "testcode"}.zip`);
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);
            window.URL.revokeObjectURL(url);
          }
        })
        .catch((error) => {
          const errorMessage =
            error?.response?.data?.message ||
            error?.message ||
            "Failed to download testcode. Please try again.";

          callToast(
            {
              title: constants.ERROR,
              description: errorMessage,
            },
            constants.ERROR_TOAST
          );
        });
    },
  });
};
