// import { Toast } from "../../components/common/Toast/Toast";
import { actionFactory } from "../../libs/actionFactory";
import { callToast } from "../../components/common/Toast/toastHelper";
import constants from "../../constants";
// import { selectSelectedApp } from "../selectors/appSelector";
// import { useSelector } from "react-redux";
import { setSelectedLLM } from "../../store/actions/chatActions";
import {
  UPDATE_PROJECT_LIST,
  LOAD_PROJECT_LIST,
  LOAD_PROJECT_FAILURE,
  LOAD_USER_LIST,
  LOAD_USER_LIST_SUCCESS,
  LOAD_USER_LIST_FAILURE,
  ADD_MEMBERS,
  UPDATE_PROJECT_MEMBERS,
  LOAD_PROJECT_MEMBERS,
  LOAD_PROJECT_MEMBERS_FAILURE,
  SET_MEMBERS_COUNT,
  SET_PROJECT_COUNT,
  CREATE_PROJECT,
  CREATE_PROJECT_FAILURE,
  CREATE_PROJECT_SUCCESS,
  SET_PROJECT_LOADING,
  LOAD_PROJECT_DETAILS,
  LOAD_PROJECT_DETAILS_SUCCESS,
  LOAD_PROJECT_DETAILS_FAILURE,
  RAG_PROJECT_SEARCH_REQUEST,
  RAG_PROJECT_SEARCH_SUCCESS,
  RAG_PROJECT_SEARCH_FAILURE,
  RAG_PROJECT_SEARCH_CLEAR_RESULTS,
  DELETE_RAG_PROJECT,
  DELETE_RAG_PROJECT_SUCCESS,
  DELETE_RAG_PROJECT_FAILURE,
  SET_RAG,
  SET_PROJECT_DETAILS,
  SET_PROJECT_ID,
  UPDATE_PROJECT_SUCCESS,
  UPDATE_PROJECT_FAILURE,
  UPDATE_PROJECT,
  FETCH_RAG_RESOURCE_DETAILS,
  FETCH_RAG_RESOURCE_DETAILS_SUCCESS,
  FETCH_RAG_RESOURCE_DETAILS_FAILURE,
  REMOVE_PROJECT_MEMBER,
  REMOVE_PROJECT_MEMBER_SUCCESS,
  REMOVE_PROJECT_MEMBER_FAILURE,
  SEARCH_PROJECT_MEMBERS_REQUEST,
  SEARCH_PROJECT_MEMBERS_SUCCESS,
  SEARCH_PROJECT_MEMBERS_FAILURE,
  CLEAR_SEARCH_RESULTS,
  UPDATE_RAG_RESOURCE,
  UPDATE_RAG_RESOURCE_SUCCESS,
  UPDATE_RAG_RESOURCE_FAILURE,
  UPDATE_RAG,
  CLEAR_RAG_RESOURCE,
  CREATE_RAG_RESOURCE,
  SET_UPLOADED_TEXT_FILE,
  SET_UPLOADED_ZIP_FILE,
  DRAGGER_FILE_TYPE,
  UPDATE_PROJECT_MEMBER_ROLE,
  UPDATE_PROJECT_MEMBER_ROLE_SUCCESS,
  UPDATE_PROJECT_MEMBER_ROLE_FAILURE,
  RESET_UPLOADED_FILES,
  FETCH_LATEST_CODE,
  FETCH_LATEST_CODE_SUCCESS,
  FETCH_LATEST_CODE_FAILURE,
  LOAD_MEMBER_DETAILS,
  SET_MEMBER_DETAILS,
  SET_JSON_FILE_DATA,
  LOAD_PROJECT_JSON_DATA,
  LOAD_RAG_RESOURCE_DATA,
  CREATE_RAG_RESOURCE_FROM_JSON,
  USER_PROFILE_REQUEST,
  USER_PROFILE_SUCCESS,
  USER_PROFILE_FAILURE,
  USERPROFILE_UPDATE_REQUEST,
  USERPROFILE_UPDATE_SUCCESS,
  USERPROFILE_UPDATE_FAILURE,
  FETCH_TEMPLATE_REQUEST,
  FETCH_TEMPLATE_LOADING,
  FETCH_TEMPLATE_SUCCESS,
  FETCH_TEMPLATE_FAILURE,
  FETCH_TEMPLATE_CLEAR_RESULTS,
  SET_LOADING_UPDATE,
  SET_JSON_LOADING,
  SET_RAG_LOADING,
  POLL_TASK_STATUS,
  DELETE_ROW,
  IS_DISABLED,
  TASK_POLLING_FAILED,
  SET_CODE_DISABLED,
  DOWNLOAD_TEMPLATE,
  SET_SEARCH_COUNT,
  SET_RAG_STATUS,
  FETCH_RAG_INFO_TABLE_ROW_DATA,
  SET_RAG_INFO_TABLE_ROW_DATA,
  SET_RAG_INFO_TABLE_ROW_DATA_LOADING,
  UPDATE_RAG_INFO_TABLE_DATA,
  SET_RAG_JSON_TOTAL,
  SET_INFINITE_SCROLL_DATA,
  SET_INFINITE_SCROLL_DATA_EMPTY,
  ADD_TC_TO_RAG_INFO_TABLE,
} from "../actiontypes/index";
import {
  selectUserProfile,
  selectRagProjects as selectProjects,
} from "../selectors/RagSelectors";
import { setTestTemplateCode, setTestTemplateSteps } from "./testcodeActions";
// const selectedApp = useSelector(selectSelectedApp);

// Action creators for project management
export const updateProjectList = ({ projects }) => ({
  type: UPDATE_PROJECT_LIST,
  payload: projects,
});

export const setRagResourceData = (data) => ({
  type: SET_JSON_FILE_DATA,
  payload: data,
});

export const setRag = (rag) => ({
  type: SET_RAG,
  payload: rag,
});

export const setProjectCount = (count) => ({
  type: SET_PROJECT_COUNT,
  payload: count,
});

export const setProjectDetails = (project) => ({
  type: SET_PROJECT_DETAILS,
  payload: project,
});

export const loadProjectFailure = (error) => ({
  type: LOAD_PROJECT_FAILURE,
  payload: error,
});

export const setLoadingProject = (isLoading) => ({
  type: SET_PROJECT_LOADING,
  payload: isLoading,
});

export const updateUserList = (users) => ({
  type: LOAD_USER_LIST_SUCCESS,
  payload: users,
});

export const loadUserFailure = (error) => ({
  type: LOAD_USER_LIST_FAILURE,
  payload: error,
});

export const setMemberDetails = (details) => ({
  type: SET_MEMBER_DETAILS,
  payload: details,
});

export const setJsonFileData = (data) => ({
  type: SET_JSON_FILE_DATA,
  payload: data,
});

// Success and Failure actions
const addMembersSuccess = (message) => ({
  type: ADD_MEMBERS,
  payload: { success: true, message },
});

const addMembersFailure = (message) => ({
  type: ADD_MEMBERS,
  payload: { success: false, message },
});

export const updateMemberList = (members) => ({
  type: UPDATE_PROJECT_MEMBERS,
  payload: members,
});

export const loadMembersFailure = (error) => ({
  type: LOAD_PROJECT_MEMBERS_FAILURE,
  payload: error,
});

export const setMemberCount = (count) => ({
  type: SET_MEMBERS_COUNT,
  payload: count,
});

export const setLoadingMembers = (isLoading) => ({
  type: "MEMBER_LOADING",
  payload: isLoading,
});

export const createProjectSuccess = (message) => ({
  type: CREATE_PROJECT_SUCCESS,
  payload: message,
});

export const createProjectFailure = (error) => ({
  type: CREATE_PROJECT_FAILURE,
  payload: error,
});

export const searchRequest = () => ({
  type: RAG_PROJECT_SEARCH_REQUEST,
});

export const searchSuccess = (data) => ({
  type: RAG_PROJECT_SEARCH_SUCCESS,
  payload: data,
});

export const searchFailure = (error) => ({
  type: RAG_PROJECT_SEARCH_FAILURE,
  payload: error,
});

export const clearSearchResults = () => ({
  type: RAG_PROJECT_SEARCH_CLEAR_RESULTS,
});

export const deleteRagProjectSuccess = () => ({
  type: DELETE_RAG_PROJECT_SUCCESS,
});

export const deleteRagProjectFailure = (error) => ({
  type: DELETE_RAG_PROJECT_FAILURE,
  payload: error,
});

export const updateProjectSuccess = (message) => ({
  type: UPDATE_PROJECT_SUCCESS,
  payload: message,
});

// For failure
export const updateProjectFailure = (error) => ({
  type: UPDATE_PROJECT_FAILURE,
  payload: error,
});

export const removeProjectMemberSuccess = () => ({
  type: REMOVE_PROJECT_MEMBER_SUCCESS,
});

export const removeProjectMemberFailure = (error) => ({
  type: REMOVE_PROJECT_MEMBER_FAILURE,
  payload: error,
});

// implementing search for project members
export const searchProjectMembersRequest = () => ({
  type: SEARCH_PROJECT_MEMBERS_REQUEST,
});

export const searchProjectMembersSuccess = (data) => ({
  type: SEARCH_PROJECT_MEMBERS_SUCCESS,
  payload: data,
});

export const searchProjectMembersFailure = (error) => ({
  type: SEARCH_PROJECT_MEMBERS_FAILURE,
  payload: error,
});

export const clearSearchProjectMembersResults = () => ({
  type: CLEAR_SEARCH_RESULTS,
});

export const clearRagResource = () => ({
  type: CLEAR_RAG_RESOURCE,
});

// Success Action
export const updateRagResourceSuccess = (message) => ({
  type: UPDATE_RAG_RESOURCE_SUCCESS,
  payload: message,
});

// Failure Action
export const updateRagResourceFailure = (error) => ({
  type: UPDATE_RAG_RESOURCE_FAILURE,
  payload: error,
});

// actions/RagActions.js
export const deleteRowAction = (id) => {
  return {
    type: DELETE_ROW,
    payload: id,
  };
};

export const setIsDisabled = (data) => {
  return {
    type: IS_DISABLED,
    payload: data,
  };
};

export const updateRag = (updatedData) => {
  return {
    type: UPDATE_RAG,
    payload: updatedData,
  };
};

export const setUploadedTextFile = (file) => ({
  type: SET_UPLOADED_TEXT_FILE,
  payload: file,
});

export const setUploadedZipFile = (file) => ({
  type: SET_UPLOADED_ZIP_FILE,
  payload: file,
});

export const setFileDraggerType = (fileType) => ({
  type: DRAGGER_FILE_TYPE,
  payload: fileType,
});

export const updateProjectMember = (updatedData) => {
  return {
    type: UPDATE_PROJECT_MEMBER_ROLE,
    payload: updatedData,
  };
};

export const updateProjectMemberRoleSuccess = (message) => ({
  type: UPDATE_PROJECT_MEMBER_ROLE_SUCCESS,
  payload: message,
});

export const updateProjectMemberRoleFailure = (error) => ({
  type: UPDATE_PROJECT_MEMBER_ROLE_FAILURE,
  payload: error,
});

export const resetUploadedFiles = (data) => {
  return {
    type: RESET_UPLOADED_FILES,
    payload: data,
  };
};

export const userProfileRequest = () => ({
  type: USER_PROFILE_REQUEST,
});

export const userProfileSuccess = (data) => ({
  type: USER_PROFILE_SUCCESS,
  payload: data,
});

export const userProfileFailure = (error) => ({
  type: USER_PROFILE_FAILURE,
  payload: error,
});

export const userProfileUpdateRequest = () => ({
  type: USERPROFILE_UPDATE_REQUEST,
});

export const userProfileUpdateSuccess = (data) => ({
  type: USERPROFILE_UPDATE_SUCCESS,
  payload: data,
});

export const userProfileUpdateFailure = (error) => ({
  type: USERPROFILE_UPDATE_FAILURE,
  payload: error,
});

export const fetchTemplateRequest = () => ({
  type: FETCH_TEMPLATE_REQUEST,
});

export const fetchTemplateSuccess = (data) => ({
  type: FETCH_TEMPLATE_SUCCESS,
  payload: data,
});

export const fetchTemplateFailure = (error) => ({
  type: FETCH_TEMPLATE_FAILURE,
  payload: error,
});

export const fetchTemplateLoading = (isLoading) => ({
  type: FETCH_TEMPLATE_LOADING,
  payload: isLoading,
});

export const setUpdateloading = (loading) => ({
  type: SET_LOADING_UPDATE,
  payload: loading,
});

export const setJsonloading = (loading) => ({
  type: SET_JSON_LOADING,
  payload: loading,
});

export const fetchTemplateClearResults = () => ({
  type: FETCH_TEMPLATE_CLEAR_RESULTS,
});

export const setSearchCount = (count) => ({
  type: SET_SEARCH_COUNT,
  payload: count,
});

// Action creator
export const setRagLoading = (projectId, isLoading) => {
  return {
    type: SET_RAG_LOADING,
    payload: {
      projectId,
      isLoading,
    },
  };
};

// In your actions file
export const setRagStatus = (projectId, status) => {
  return {
    type: SET_RAG_STATUS,
    payload: {
      projectId,
      status, // 'loading' | 'success' | 'failure'
    },
  };
};

export const setProjectId = (id) => ({
  type: SET_PROJECT_ID,
  payload: id,
});
export const loadProjectList = ({
  limit,
  offset,
  sortBy = null,
  isMyProjectsPage = false,
}) => {
  const apiEndpoint = isMyProjectsPage
    ? constants.RAG.API_ENDPOINTS.PROJECTS_LIST_USER
    : constants.RAG.API_ENDPOINTS.PROJECTS_LIST;

  sortBy = sortBy || "-created_at";

  const params = new URLSearchParams();
  if (limit !== undefined) params.append("limit", limit);
  if (offset !== undefined) params.append("offset", offset);
  if (sortBy) params.append("sort_by", sortBy);

  const url = `${apiEndpoint}?${params.toString()}`;

  return actionFactory({
    api: url,
    failureToast: true,
    actionBase: LOAD_PROJECT_LIST,
    actionBody: { sortBy },
    callback: async (respPromise, dispatch) => {
      dispatch(setLoadingProject(true));
      try {
        const resp = await respPromise;

        if (resp?.status === 200 && resp.data?.data?.results) {
          const projects = resp.data.data.results;
          const projectCount = resp.data.data.count;

          dispatch(setProjectCount(projectCount));
          dispatch(updateProjectList({ projects }));
        } else {
          dispatch(
            loadProjectFailure(constants.RAG.TOAST_MESSAGES.errorFetchList)
          );
        }
      } catch (error) {
        const errorMessage =
          error?.message || constants.RAG.TOAST_MESSAGES.errorFetchList;
        dispatch(loadProjectFailure(errorMessage));
      } finally {
        dispatch(setLoadingProject(false));
      }
    },
  });
};

export const updateProject = (projectId, updatedDetails) => {
  const apiPayload = Object.fromEntries(
    Object.entries({
      project_name: updatedDetails.project_name,
      description: updatedDetails.description,
      llm: updatedDetails.llm,
      rag_update: updatedDetails.permission,
      //eslint-disable-next-line
    }).filter(([_, value]) => value !== undefined && value !== null)
  );

  return actionFactory({
    api: `${constants.RAG.API_ENDPOINTS.PROJECT_UPDATE}${projectId}/`, // Dynamic URL with projectId
    actionBase: UPDATE_PROJECT, // Base action for project update
    actionBody: {
      body: apiPayload, // Send updated details in the request body
    },
    successToast: constants.RAG.TOAST_MESSAGES.successUpdate, // Success message
    failureToast: constants.RAG.TOAST_MESSAGES.errorUpdate, // Failure message
    callback: (respPromise, dispatch) => {
      dispatch(setUpdateloading(true));
      respPromise
        .then((resp) => {
          if (resp?.status === 200) {
            // Check for success status code
            dispatch(
              updateProjectSuccess(constants.RAG.TOAST_MESSAGES.successUpdate)
            );
            dispatch(setSelectedLLM(updatedDetails.llm));
            dispatch(loadProjectDetails(projectId));
          } else {
            const errorMessage =
              resp?.data?.status?.status_message ||
              constants.RAG.TOAST_MESSAGES.error;
            dispatch(updateProjectFailure(errorMessage));
            dispatch(setUpdateloading(false));
          }
        })
        .catch((error) => {
          const errorMessage =
            error?.response?.data?.message ||
            error.message ||
            constants.RAG.TOAST_MESSAGES.error;
          dispatch(updateProjectFailure(errorMessage));
        })
        .finally(() => {
          dispatch(setUpdateloading(false));
        });
    },
  });
};

export const loadProjectDetails = (projectId) => {
  const url = `${constants.RAG.API_ENDPOINTS.PROJECTS_LIST}${projectId}`;

  return actionFactory({
    api: url,
    failureToast: true,
    actionBase: LOAD_PROJECT_DETAILS,
    callback: async (respPromise, dispatch) => {
      dispatch(setUpdateloading(true));
      try {
        dispatch(setUpdateloading(true));
        const resp = await respPromise;
        if (resp?.status === 200) {
          dispatch(setUpdateloading(false));
          dispatch({ type: LOAD_PROJECT_DETAILS_SUCCESS, payload: resp.data.data });
        } else {
          dispatch({
            type: LOAD_PROJECT_DETAILS_FAILURE,
            error: constants.RAG.TOAST_MESSAGES.fetchProjectDetailsError,
          });
        }
      } catch (error) {
        dispatch(setUpdateloading(false));
        const errorMessage =
          error?.message ||
          constants.RAG.TOAST_MESSAGES.fetchProjectDetailsError;
        dispatch({ type: LOAD_PROJECT_DETAILS_FAILURE, error: errorMessage });
      } finally {
        dispatch(setUpdateloading(false));
      }
    },
  });
};

export const loadUserList = ({
  search = "",
  ordering = "username", // Default ordering set to 'username'
} = {}) => {
  const params = new URLSearchParams();

  if (search) {
    params.append("search", search);
  }
  if (ordering) {
    params.append("ordering", ordering);
  }

  const url = `${constants.RAG.API_ENDPOINTS.USER_LIST}?${params.toString()}`;
  return actionFactory({
    api: url,
    failureToast: false,
    actionBase: LOAD_USER_LIST,
    actionBody: { search, ordering },
    callback: async (respPromise, dispatch) => {
      try {
        const resp = await respPromise;
        if (resp?.status === 200 && Array.isArray(resp.data?.results)) {
          const users = resp.data.results;
          dispatch(updateUserList(users));
        } else {
          dispatch(
            loadUserFailure(constants.RAG.TOAST_MESSAGES.fetchUserListError)
          );
        }
      } catch (error) {
        const errorMessage =
          error?.message || constants.RAG.TOAST_MESSAGES.fetchUserListError;
        dispatch(loadUserFailure(errorMessage));
      }
    },
  });
};

export const createProject = (projectData) => {
  const apiPayload = {
    project_name: projectData.projectName,
    description: projectData.projectDescription,
    llm: projectData.llm.id,
    rag_update: projectData.permission,
  };

  return actionFactory({
    api: constants.RAG.API_ENDPOINTS.PROJECT_CREATE,
    actionBase: CREATE_PROJECT,
    actionBody: {
      body: apiPayload,
    },
    failureToast: true,
    callback: (respPromise, dispatch) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
            // Dispatch success action
            dispatch(
              createProjectSuccess(constants.RAG.TOAST_MESSAGES.successCreate)
            );
            dispatch(setSelectedLLM(projectData.llm));
            dispatch(
              loadProjectList({
                limit: 10,
                offset: 0,
                sortBy: null,
                isMyProjectsPage: false,
              })
            );
            callToast(
              {
                title: constants.SUCCESS,
                description: constants.RAG.TOAST_MESSAGES.successCreate,
              },
              constants.SUCCESS_TOAST
            );
          } else {
            // Extract and show error message
            const errorMessage = resp?.data?.status?.status_message;
            dispatch(createProjectFailure(errorMessage));
          }
        })
        .catch((error) => {
          // Handle network or API-level errors
          const errorMessage =
            error?.response?.data?.message ||
            error.message ||
            constants.RAG.TOAST_MESSAGES.errorCreate;
          dispatch(createProjectFailure(errorMessage));
        });
    },
  });
};

export const addMembers = ({ projectId, selectedMembers, selectedRole }) => {
  const apiPayload = {
    users: selectedMembers,
    role: selectedRole,
  };
  return actionFactory({
    api: `${constants.RAG.API_ENDPOINTS.PROJECT_CREATE}${projectId}/members/`, // Dynamic URL with projectId
    actionBase: ADD_MEMBERS,
    actionBody: {
      body: apiPayload,
    },
    failureToast: true,
    callback: (respPromise, dispatch) => {
      dispatch(setLoadingMembers(true));
      respPromise
        .then((resp) => {
          if (resp?.status === 200) {
            dispatch(loadProjectMembers(projectId));
            dispatch(
              addMembersSuccess(
                constants.RAG.TOAST_MESSAGES.successMembersAdded
              )
            );
            callToast(
              {
                title: constants.SUCCESS,
                description: constants.RAG.TOAST_MESSAGES.successMembersAdded,
              },
              constants.SUCCESS_TOAST
            );
          } else {
            const errorMessage = resp?.data?.status?.status_message;
            dispatch(addMembersFailure(errorMessage));
          }
        })
        .catch((error) => {
          const errorMessage =
            error?.response?.data?.message ||
            error.message ||
            constants.RAG.TOAST_MESSAGES.error;
          dispatch(addMembersFailure(errorMessage));
        })
        .finally(() => {
          dispatch(setLoadingMembers(false));
        });
    },
  });
};
export const loadProjectMembers = (projectId, pagination = {}) => {
  const { limit = 10, offset = 0 } = pagination;
  const url = `${constants.RAG.API_ENDPOINTS.PROJECTS_LIST}${projectId}/members/?limit=${limit}&offset=${offset}`;

  return actionFactory({
    api: url,
    failureToast: false,
    actionBase: LOAD_PROJECT_MEMBERS,
    callback: (respPromise, dispatch) => {
      dispatch(setLoadingMembers(true));
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
            dispatch(setMemberCount(resp.data.data.count));
            dispatch(updateMemberList(resp.data.data.results));
          } else if (resp?.data?.status == 404) {
            dispatch(setMemberCount(0));
            dispatch(updateMemberList([]));
          } else {
            dispatch(setMemberCount(0));
            dispatch(updateMemberList([]));
          }
        })
        .catch((error) => {
          if (error?.response?.status === 404) {
            // Treat 404 as no members
            dispatch(setMemberCount(0));
            dispatch(updateMemberList([])); // Empty member list
          } else {
            dispatch(setMemberCount(0));
            dispatch(updateMemberList([]));
          }
        })
        .finally(() => {
          dispatch(setLoadingMembers(false));
        });
    },
  });
};

export const loadMemberDetails = (projectId) => {
  const url = `${constants.RAG.API_ENDPOINTS.PROJECTS_LIST}${projectId}/members/retrieve_member_details/`;

  return actionFactory({
    api: url,
    failureToast: false,
    actionBase: LOAD_MEMBER_DETAILS, // Define this action base constant elsewhere
    callback: (respPromise, dispatch) => {
      dispatch(setLoadingMembers(true));
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
            dispatch(setMemberDetails(resp.data.data.role));
          } else if (resp?.data?.status === 404) {
            dispatch(setMemberDetails(null)); // Handle no member details
          } else {
            dispatch(setMemberDetails(null)); // Handle unexpected errors
            // Optional: You could handle failure here if needed
          }
        })
        .catch((error) => {
          if (error?.response?.status === 404) {
            // Treat 404 as no member details
            dispatch(setMemberDetails([]));
          } else {
            dispatch(setMemberDetails([])); // Handle other errors
          }
        })
        .finally(() => {
          dispatch(setLoadingMembers(false));
        });
    },
  });
};

export const searchProject = (
  project_name,
  isMyProjectsPage,
  limit = 10,
  offset = 0
) => {
  const apiEndpoint = isMyProjectsPage
    ? constants.RAG.API_ENDPOINTS.SEARCH_PROJECT_LIST_USER
    : constants.RAG.API_ENDPOINTS.SEARCH_PROJECT;

  // Encode searchTerm to handle special characters safely
  const encodedSearchTerm = encodeURIComponent(project_name.trim());

  // Use URLSearchParams to construct query parameters properly
  const params = new URLSearchParams({
    project_name: encodedSearchTerm,
    limit,
    offset,
  });

  if (typeof project_name !== "string" || project_name.trim().length === 0) {
    throw new Error(constants.RAG.TOAST_MESSAGES.project_name);
  }

  const url = `${apiEndpoint}?${params.toString()}`;

  return actionFactory({
    api: url,
    actionBase: RAG_PROJECT_SEARCH_REQUEST,
    actionBody: {},
    callback: async (respPromise, dispatch) => {
      try {
        dispatch(setLoadingProject(true));

        const response = await respPromise;

        if (!response || !response.data) {
          throw new Error(constants.RAG.TOAST_MESSAGES.searchFailure);
        }

        const { data } = response;

        if (data.status?.status_type === constants.SUCCESS_TYPE) {
          dispatch(searchSuccess(data.data.results));
          dispatch(setSearchCount(data.data.count));
          dispatch(setProjectCount(data.data.count)); // Ensure search results update the count
        } else {
          throw new Error(
            data.status?.status_message ||
              constants.RAG.TOAST_MESSAGES.dataUsageFailure
          );
        }
      } catch (error) {
        const errorMessage =
          error?.response?.data?.status?.status_message ||
          error.message ||
          constants.RAG.TOAST_MESSAGES.searchFailure;
        dispatch(searchFailure(errorMessage));
      } finally {
        dispatch(setLoadingProject(false));
      }
    },
  });
};

export const memberSearchProject = (searchTerm) => {
  return actionFactory({
    api: `get/api/${searchTerm}`,
    actionBase: RAG_PROJECT_SEARCH_REQUEST,
    actionBody: {},
    callback: async (respPromise, dispatch) => {
      try {
        dispatch(setLoadingMembers(true));
        const response = await respPromise;
        if (response && response.data) {
          const { data } = response;
          if (
            data.status &&
            data.status.status_type === constants.SUCCESS_TYPE
          ) {
            dispatch(searchSuccess(data.data.results));
          } else {
            const errorMessage =
              data.status?.status_message ||
              constants.RAG.TOAST_MESSAGES.dataUsageFailure;
            dispatch(searchFailure(errorMessage));
          }
        } else {
          dispatch(searchFailure(constants.RAG.TOAST_MESSAGES.searchFailure));
        }
      } catch (error) {
        dispatch(searchFailure(error.message));
      } finally {
        dispatch(setLoadingMembers(false));
      }
    },
  });
};

export const deleteProject = (projectId) => {
  return actionFactory({
    api: `${constants.RAG.API_ENDPOINTS.DELETE_PROJECT}${projectId}/`,
    actionBase: DELETE_RAG_PROJECT,
    failureToast: true,
    successToast: constants.RAG.TOAST_MESSAGES.projectdeletion,
    callback: async (respPromise, dispatch, getState) => {
      try {
        const resp = await respPromise;
        if (resp?.status === 204) {
          dispatch(
            loadProjectList({
              limit: 10,
              offset: 0,
              sortBy: null,
              isMyProjectsPage: false,
            })
          );
          const state = getState();
          const currentProjectId = selectUserProfile(state)?.current_project;
          const projects = selectProjects(state);
          if (currentProjectId === projectId) {
            // Find the default_project from remaining projects
            const defaultProject = projects.find(
              (p) => p.project_name === "default_project"
            );
            if (defaultProject) {
              // Update user profile to set default_project as current
              dispatch(
                updateUserProfile(
                  selectUserProfile(state)?.id, // userProfileId
                  defaultProject.id
                )
              );
              dispatch(setProjectId(defaultProject.id));
            }
          }
          dispatch(deleteRagProjectSuccess());
        }
      } catch (error) {
        dispatch(deleteRagProjectFailure(error));
      }
    },
  }); // Correctly close the actionFactory function call here
};

export const pollTaskStatus = (
  taskId,
  source = null,
  conversationId = null,
  messageId = null,
  only_review = false,
  review = false,
  projectId = null // Added projectId parameter
) => {
  return actionFactory({
    api: `${constants.RAG.API_ENDPOINTS.POLLING_API}${taskId}/`,
    actionBase: POLL_TASK_STATUS,
    actionBody: { body: { taskId } },
    failureToast: true,
    callback: async (respPromise, dispatch) => {
      try {
        let toastMessage = "";
        // Disable code editing during polling
        dispatch({ type: SET_CODE_DISABLED, payload: true });

        const { data } = await respPromise;
        const taskStatus = data?.data?.status_name;
        const isSuccess = data?.status?.status_type === constants.SUCCESS_TYPE;

        if (isSuccess && constants.TASK_ENDED.includes(taskStatus)) {
          // Task completed - update loading state for the specific project
          if (projectId) {
            if (taskStatus === constants.TASK_ENDED[0]) {
              dispatch(setRagStatus(projectId, "success"));
            } else {
              dispatch(setRagStatus(projectId, "error"));
            }

            dispatch(setRagLoading(projectId, false));
          }

          // Handle different task status outcomes
          switch (taskStatus) {
            case constants.TASK_ENDED[0]: // Success
              toastMessage =
                source === constants.RAG.TOAST_MESSAGES.fetchLatestCode
                  ? constants.RAG.TOAST_MESSAGES.fetchLatestCodeSuccess
                  : constants.RAG.TOAST_MESSAGES.RagCreated;
              break;
            case constants.TASK_ENDED[1]: // Cancelled
              toastMessage =
                source === constants.RAG.TOAST_MESSAGES.fetchLatestCode
                  ? constants.RAG.TOAST_MESSAGES.fetchLatestCodeCancel
                  : constants.RAG.TOAST_MESSAGES.createRagTaskCancel;
              break;
            case constants.TASK_ENDED[2]: // Failed
              toastMessage = data?.data?.result?.error;
              break;
            default:
              toastMessage = constants.RAG.TOAST_MESSAGES.unknownTask;
          }

          // Special handling for TESTCODE cases
          if (source === "TESTCODE" && only_review && review) {
            // dispatch(loadLLMResponse(conversationId, messageId));

            return;
          }
          if (
            source === "TESTCODE" &&
            review &&
            taskStatus === constants.TASK_ENDED[0]
          ) {
            return;
          }

          // Show appropriate toast notification
          callToast(
            {
              title:
                taskStatus === constants.TASK_ENDED[0]
                  ? constants.SUCCESS
                  : constants.ERROR,
              description: toastMessage,
            },
            taskStatus === constants.TASK_ENDED[0]
              ? constants.SUCCESS_TOAST
              : constants.ERROR_TOAST
          );
          return;
        } else {
          // Task still in progress - continue polling
          setTimeout(() => {
            dispatch(
              pollTaskStatus(
                taskId,
                "TESTCODE",
                conversationId,
                messageId,
                only_review,
                review,
                projectId // Pass projectId to next polling iteration
              )
            );
          }, 5000);
        }
      } catch (error) {
        // Error handling - ensure loading states are properly reset
        if (projectId) {
          dispatch(setRagLoading(projectId, false));
          dispatch(setRagStatus(projectId, "failure"));
        }
        dispatch({ type: SET_CODE_DISABLED, payload: false });

        const errorMessage =
          error?.response?.data?.message ||
          error.message ||
          constants.RAG.TOAST_MESSAGES.error;

        // Dispatch error action (only once - removed duplicate dispatch)
        dispatch({
          type: TASK_POLLING_FAILED,
          payload: errorMessage,
          failureToast: `Polling error: ${errorMessage}`,
        });
      }
    },
  });
};

export const fetchRagResourceDetails = (resourceId) => {
  const url = `${constants.RAG.API_ENDPOINTS.GET_API}${resourceId}/`;
  return actionFactory({
    api: url,
    failureToast: false, // Show a toast notification on failure
    actionBase: FETCH_RAG_RESOURCE_DETAILS,
    callback: async (respPromise, dispatch) => {
      try {
        const resp = await respPromise;
        if (resp?.status === 200) {
          const ragData = resp.data.data;
          dispatch(setRag(ragData)); // Update the rag_resource variable
          dispatch({
            type: FETCH_RAG_RESOURCE_DETAILS_SUCCESS,
            payload: ragData,
          });
        } else {
          const errorMessage = constants.RAG.TOAST_MESSAGES.error;
          dispatch({
            type: FETCH_RAG_RESOURCE_DETAILS_FAILURE,
            error: errorMessage,
          });
        }
      } catch (error) {
        const errorMessage =
          error?.message || constants.RAG.TOAST_MESSAGES.error;
        dispatch({
          type: FETCH_RAG_RESOURCE_DETAILS_FAILURE,
          error: errorMessage,
        });
      }
    },
  });
};

export const removeProjectMember = (projectId, memberId) => {
  return actionFactory({
    api: `delete/api/projects/${projectId}/members/${memberId}/`,
    actionBase: REMOVE_PROJECT_MEMBER,
    failureToast: true,
    successToast: `Project member removed successfully`,
    callback: async (respPromise, dispatch) => {
      dispatch(setLoadingMembers(true));
      try {
        const resp = await respPromise;
        if (resp?.status === 204) {
          dispatch(removeProjectMemberSuccess());
          dispatch(loadProjectMembers(projectId));
        }
      } catch (error) {
        const errorMessage =
          error?.response?.data?.message ||
          error.message ||
          constants.RAG.TOAST_MESSAGES.memberRemovalError;
        callToast(
          {
            title: constants.ERROR,
            description: errorMessage,
          },
          constants.ERROR_TOAST
        );
        // dispatch(removeProjectMemberFailure(errorMessage));
        // message.error(errorMessage);
      } finally {
        dispatch(setLoadingMembers(false));
      }
    },
  });
};

export const searchProjectMembers = (project_id, searchTerm) => {
  return actionFactory({
    api: `get/api/projects/${project_id}/members/?project_member_name=${searchTerm}`,
    actionBase: SEARCH_PROJECT_MEMBERS_REQUEST,
    actionBody: {},
    callback: async (respPromise, dispatch) => {
      try {
        dispatch(setLoadingMembers(true));

        const response = await respPromise;
        if (response && response.data) {
          const { data } = response;
          if (
            data.status &&
            data.status.status_type === constants.SUCCESS_TYPE
          ) {
            dispatch(searchSuccess(data.data.results));
          } else {
            // const errorMessage =
            //   data.status?.status_message || "Failed to load data usage";
            // dispatch(searchFailure(errorMessage));
            dispatch(searchSuccess([])); // Return empty array for no results
          }
        } else {
          dispatch(searchSuccess([])); // Return empty array for invalid response
        }
      } catch (error) {
        dispatch(searchSuccess([])); // Return empty array on error
      } finally {
        dispatch(setLoadingMembers(false));
      }
    },
  });
};

export const updateRagResource = (resourceId, updatedDetails) => {
  const projectId = updatedDetails?.ProjectId;
  const reqBody = {};

  if (resourceId) reqBody.id = resourceId;

  // Build the request body based on resourceType
  if (updatedDetails.resourceType === constants.RAG.TYPE.ZIP) {
    reqBody.resource_type = updatedDetails.resourceType;
    if (updatedDetails.zipFile) {
      reqBody.zip_file = updatedDetails.zipFile;
    }
  } else if (updatedDetails.resourceType === constants.RAG.TYPE.TEXT) {
    reqBody.resource_type = updatedDetails.resourceType;
    reqBody.zip_file = updatedDetails.zipFile;
    reqBody.text_file = updatedDetails.textFile;
    reqBody.separator = updatedDetails.separator;
    reqBody.update_collection = updatedDetails?.update_collection || false;
  } else {
    reqBody.resource_type = updatedDetails.resourceType;
    reqBody.repo_url = updatedDetails.repoUrl;
    reqBody.subdirectory_path = updatedDetails.subdirectoryPath;
    reqBody.access_type = updatedDetails.accessType;
    reqBody.access_token = updatedDetails.accessToken;
    reqBody.username = updatedDetails.username;
    reqBody.password = updatedDetails.password;
    reqBody.chunk_size = updatedDetails.chunkSize;
    reqBody.separator = updatedDetails.separator;
    reqBody.zip_file = updatedDetails.zipFile;
    reqBody.text_file = updatedDetails.textFile;
  }

  // Return the action
  return actionFactory({
    api: `${constants.RAG.API_ENDPOINTS.UPDATE_RAG_RESOURCE}${resourceId}/`,
    failureToast: constants.RAG.TOAST_MESSAGES.updateRagResourceError,
    multipartReq: true,
    actionBase: UPDATE_RAG_RESOURCE,
    actionBody: {
      body: reqBody,
    },
    callback: (respPromise, dispatch) => {
      handleUpdateRagCallback(respPromise, dispatch, projectId, resourceId);
    },
  });
};

const handleUpdateRagCallback = (
  respPromise,
  dispatch,
  projectId,
  resourceId
) => {
  respPromise
    .then((resp) => {
      if (resp?.data?.status?.status_code === 201) {
        dispatch(setRagLoading(projectId, true));
        dispatch(setRagStatus(projectId, "loading"));

        callToast(
          {
            title: constants.SUCCESS,
            description: constants.RAG.TOAST_MESSAGES.updationStarted,
          },
          constants.SUCCESS_TOAST
        );

        const taskId = resp?.data?.data?.task_id;

        if (taskId) {
          // Start polling task status and pass projectId to manage loading
          dispatch(
            pollTaskStatus(taskId, null, null, null, false, false, projectId)
          );
        } else {
          // No taskId means immediate fetch
          dispatch(fetchRagResourceDetails(resourceId));
          dispatch(setRagLoading(projectId, false));
          dispatch(setRagStatus(projectId, "success"));
        }

        dispatch({
          type: `${UPDATE_RAG_RESOURCE}_SUCCESS`,
          payload: resp?.data?.data,
        });
      } else {
        const errorMessage =
          resp?.data?.message ||
          constants.RAG.TOAST_MESSAGES.updateRagResourceError;
        dispatch({
          type: `${UPDATE_RAG_RESOURCE}_FAILURE`,
          payload: errorMessage,
        });
        dispatch(setRagLoading(projectId, false));
        dispatch(setRagStatus(projectId, "failure"));
      }
    })
    .catch((error) => {
      const errorMessage =
        error?.response?.data?.message ||
        error.message ||
        constants.RAG.TOAST_MESSAGES.updateRagResourceError;
      dispatch({
        type: `${UPDATE_RAG_RESOURCE}_FAILURE`,
        payload: errorMessage,
      });
      dispatch(setRagLoading(projectId, false));
      dispatch(setRagStatus(projectId, "failure"));
    });
};

export const createRagResource = ({
  ProjectId,
  resourceType,
  repoUrl,
  subdirectoryPath,
  accessType,
  accessToken,
  username,
  password,
  chunkSize,
  separator,
  zipFile,
  textFile,
  callback,
}) => {
  // Prepare FormData
  const reqBody = {};
  if (ProjectId) reqBody.project_id = ProjectId;
  if (resourceType) reqBody.resource_type = resourceType;
  if (resourceType === constants.RAG.TYPE.ZIP) {
    if (zipFile) reqBody.zip_file = zipFile;
  } else if (resourceType === constants.RAG.TYPE.TEXT) {
    if (separator) reqBody.separator = separator;
    if (zipFile) reqBody.zip_file = zipFile;
    if (textFile) reqBody.text_file = textFile;
  } else {
    if (repoUrl) reqBody.repo_url = repoUrl;
    if (subdirectoryPath) reqBody.subdirectory_path = subdirectoryPath;
    if (accessType) reqBody.access_type = accessType;
    if (accessToken) reqBody.access_token = accessToken;
    if (username) reqBody.username = username;
    if (password) reqBody.password = password;
    if (chunkSize) reqBody.chunk_size = chunkSize;
    if (separator) reqBody.separator = separator;
    if (zipFile) reqBody.zip_file = zipFile;
    if (textFile) reqBody.text_file = textFile;
  }
  // Add zipFile before textFile

  // Return the action
  return actionFactory({
    api: constants.RAG.API_ENDPOINTS.CREATE_RAG_RESOURCE,
    failureToast: constants.RAG.TOAST_MESSAGES.createRagResourceError,
    multipartReq: true, // Indicates a multipart request
    actionBase: CREATE_RAG_RESOURCE,
    actionBody: {
      body: reqBody,
    },
    callback: (respPromise, dispatch) => {
      handleCreateRagCallback(respPromise, dispatch, callback, ProjectId); // Use a separate callback handler for clarity
    },
  });
};

// Separate callback handler for clarity
const handleCreateRagCallback = (
  respPromise,
  dispatch,
  callback,
  ProjectId
) => {
  respPromise
    .then((resp) => {
      if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
        dispatch(setRagLoading(ProjectId, true)); // Start loading
        dispatch(setRagStatus(ProjectId, "loading"));

        dispatch({
          type: `${CREATE_RAG_RESOURCE}_SUCCESS`,
          payload: resp?.data?.data,
        });

        const taskId = resp?.data?.data?.task_id;
        if (taskId) {
          callToast(
            {
              title: constants.SUCCESS,
              description: constants.RAG.TOAST_MESSAGES.creationStarted,
            },
            constants.SUCCESS_TOAST
          );

          // Modified pollTaskStatus call to handle loading state
          dispatch(
            pollTaskStatus(
              taskId,
              null,
              null,
              null,
              false,
              false,
              ProjectId // Pass ProjectId to pollTaskStatus
            )
          );
        } else {
          // No taskId case - set loading to false immediately
          dispatch(setRagLoading(ProjectId, false));
          dispatch(setRagStatus(ProjectId, "success"));
          callToast(
            {
              title: constants.ERROR,
              description: constants.RAG.TOAST_MESSAGES.createdResourceError,
            },
            constants.ERROR_TOAST
          );
        }
      } else {
        // API failure case
        dispatch(setRagLoading(ProjectId, false));
        dispatch(setRagStatus(ProjectId, "failure"));
        const errorMessage =
          resp?.data?.status?.status_message ||
          constants.RAG.TOAST_MESSAGES.createRagResourceError;
        dispatch({
          type: `${CREATE_RAG_RESOURCE}_FAILURE`,
          error: errorMessage,
        });
      }
    })
    .catch((error) => {
      // Network/API errors
      dispatch(setRagLoading(ProjectId, false));
      dispatch(setRagStatus(ProjectId, "failure"));
      const errorMessage =
        error?.response?.data?.message ||
        error.message ||
        constants.RAG.TOAST_MESSAGES.createRagResourceError;
      dispatch({
        type: `${CREATE_RAG_RESOURCE}_FAILURE`,
        error: errorMessage,
      });
    });
};

export const updateProjectMemberRole = (projectId, memberId, role) => {
  const apiPayload = {
    role,
  };

  return actionFactory({
    api: `${constants.RAG.API_ENDPOINTS.UPDATE_PROJECT_MEMBER_ROLE}${projectId}/members/${memberId}/`, // Fixed endpoint format
    actionBase: UPDATE_PROJECT_MEMBER_ROLE,
    actionBody: {
      body: apiPayload,
    },
    successToast: constants.RAG.TOAST_MESSAGES.updateMemberRoleSuccess,
    failureToast: true,
    callback: async (respPromise, dispatch) => {
      dispatch(setLoadingMembers(true));
      try {
        const resp = await respPromise;

        if (
          resp?.status === 200 ||
          resp?.data?.status?.status_type === constants.SUCCESS_TYPE
        ) {
          // Dispatch success action with updated data
          dispatch({
            type: UPDATE_PROJECT_MEMBER_ROLE_SUCCESS,
            payload: {
              memberId,
              role,
            },
          });

          // Reload member list to ensure consistency
          dispatch(loadProjectMembers(projectId));
        } else {
          const errorMessage =
            resp?.data?.status?.status_message ||
            constants.RAG.TOAST_MESSAGES.updateMemberRoleError;
          dispatch({
            type: UPDATE_PROJECT_MEMBER_ROLE_FAILURE,
            payload: errorMessage,
          });
        }
      } catch (error) {
        // Error caught but ignored intentionally
      } finally {
        dispatch(setLoadingMembers(false));
      }
    },
  });
};

export const fetchLatestCode = (resourceId, projectId) => {
  const url = `${constants.RAG.API_ENDPOINTS.FETCH_LATEST_CODE}${resourceId}/fetch_latest_code/`;

  return actionFactory({
    api: url,
    failureToast: true,
    actionBase: FETCH_LATEST_CODE,
    callback: (respPromise, dispatch) => {
      handleFetchLatestCodeCallback(
        respPromise,
        dispatch,
        resourceId,
        projectId
      );
    },
  });
};
const handleFetchLatestCodeCallback = async (
  respPromise,
  dispatch,
  resourceId,
  projectId
) => {
  dispatch(setRagLoading(projectId, true));
  dispatch(setRagStatus(projectId, "loading"));
  try {
    const resp = await respPromise;

    if (resp?.status === 200 && resp?.data?.data) {
      const data = resp.data.data;

      dispatch({
        type: FETCH_LATEST_CODE_SUCCESS,
        payload: data,
      });

      const taskId = data?.task_id;

      if (taskId) {
        callToast(
          {
            title: constants.SUCCESS,
            description: constants.RAG.TOAST_MESSAGES.fetchLatestCodeStarted,
          },
          constants.SUCCESS_TOAST
        );

        dispatch(
          pollTaskStatus(
            taskId,
            constants.RAG.TOAST_MESSAGES.fetchLatestCode,
            null,
            null,
            false,
            false,
            projectId
          )
        );
      } else {
        callToast(
          {
            title: constants.ERROR,
            description: constants.RAG.TOAST_MESSAGES.fetchLatestCodeError,
          },
          constants.ERROR_TOAST
        );
        dispatch(setRagLoading(projectId, false));
        dispatch(setRagStatus(projectId, "failure"));
      }
    } else {
      dispatch({
        type: FETCH_LATEST_CODE_FAILURE,
        error: constants.RAG.TOAST_MESSAGES.fetchLatestCodeError,
      });
      dispatch(setRagLoading(projectId, false));
      dispatch(setRagStatus(projectId, "failure"));
    }
  } catch (error) {
    dispatch({
      type: FETCH_LATEST_CODE_FAILURE,
      error: constants.RAG.TOAST_MESSAGES.error,
    });
    dispatch(setRagLoading(projectId, false));
    dispatch(setRagStatus(projectId, "failure"));
  }
};

export const loadProjectJsonData = (params = {}, infiniteScroll = false) => {
  const url = constants.RAG.API_ENDPOINTS.RAG_INFO_DATA;

  const queryParams = new URLSearchParams();

  if (params?.project_id) queryParams.append("project_id", params?.project_id);
  if (params?.limit) queryParams.append("limit", params?.limit);
  if (params?.offset) queryParams.append("offset", params?.offset);
  if (params?.name) queryParams.append("name", params?.name);
  if (params?.sort_by) queryParams.append("sort_by", params?.sort_by);

  const queryString = queryParams.toString();
  const apiUrl = queryString ? `${url}?${queryString}` : url;

  return actionFactory({
    api: apiUrl,
    failureToast: false,
    actionBase: LOAD_PROJECT_JSON_DATA,
    initialization: (p, dispatch) => {
      dispatch(setJsonloading(true));
    },
    callback: (respPromise, dispatch) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_code === 200) {
            if (infiniteScroll) {
              dispatch(setInfiniteScrollData(resp.data.data.json_data));
            }
            dispatch(setJsonFileData(resp.data.data.json_data));
            dispatch(setRagInfoDataCount(resp?.data?.data?.count));
          } else if (resp?.data?.status?.status_type === constants.NOT_FOUND) {
            dispatch(setJsonFileData(null)); // No data found
          } else {
            dispatch(setJsonFileData(null)); // Default to no data important hona Paisa
          }
        })
        .catch((_) => {
          _;
          dispatch(setJsonFileData(null));
          // callToast(
          //   {
          //     title: constants.ERROR,
          //     description: error?.response?.data?.status?.status_message
          //       ? error?.response?.data?.status?.status_message
          //       : error.message,
          //   },
          //   constants.ERROR_TOAST
          // );
        })
        .finally(() => {
          dispatch(setJsonloading(false));
        });
    },
  });
};

export const loadRagResourceData = (project_id, data) => {
  // Prepare request body dynamically
  const reqBody = {};
  if (data) {
    reqBody.project_id = project_id;
    reqBody.data = data; // Add data to the request body if it exists
  }
  return actionFactory({
    api: constants.RAG.API_ENDPOINTS.UPDATE_VALIDATE_DATA, // API endpoint // Toast message on failure
    actionBase: LOAD_RAG_RESOURCE_DATA, // Action base type
    actionBody: {
      project_id: project_id,
      body: reqBody, // Use dynamically prepared request body
    },
    callback: (respPromise, dispatch) => {
      dispatch(setJsonloading(true));
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
            dispatch(setIsDisabled(true)); // Enable Save/Validate button
            callToast(
              {
                title: constants.SUCCESS,
                description: constants.RAG.TOAST_MESSAGES.ragDataSuccess,
              },
              constants.SUCCESS_TOAST
            );
          } else if (resp?.data?.status === 404) {
            // Handle 404 error
            dispatch(setRagResourceData([])); // Set empty data
            dispatch(setIsDisabled(false)); // Disable Save/Validate button
          } else {
            // Handle other failure cases
            dispatch(setRagResourceData([]));
            dispatch(setIsDisabled(false));
          }
        })
        .catch((error) => {
          // Handle API errors
          dispatch(
            setRagResourceData(error.response.data.status.status_message)
          );
          dispatch(setIsDisabled(false)); // Disable Save/Validate button
        })
        .finally(() => {
          dispatch(setJsonloading(false));
        });
    },
  });
};

export const createRagResourceFromJson = (projectId) => {
  const reqBody = { project_id: projectId?.project_id };

  return actionFactory({
    api: constants.RAG.API_ENDPOINTS.RAG_CREATION,
    failureToast: constants.RAG.TOAST_MESSAGES.createRagResourceError,
    multipartReq: false,
    actionBase: CREATE_RAG_RESOURCE_FROM_JSON,
    actionBody: {
      body: reqBody,
    },
    callback: (respPromise, dispatch) => {
      respPromise
        .then((resp) => {
          // Ensure the response has the expected structure
          const statusType = resp?.data?.status?.status_type;
          const statusMessage = resp?.data?.status?.status_message;
          const data = resp?.data?.data;
          const taskId = data?.task_id;

          if (statusType === constants.SUCCESS_TYPE) {
            dispatch(setRagLoading(projectId?.project_id, true));
            dispatch(setRagStatus(projectId?.project_id, "loading"));
            // Dispatch success action
            dispatch({
              type: `${CREATE_RAG_RESOURCE_FROM_JSON}_SUCCESS`,
              payload: data,
            });

            if (taskId) {
              callToast(
                {
                  title: constants.SUCCESS,
                  description: constants.RAG.TOAST_MESSAGES.creationStarted,
                },
                constants.SUCCESS
              );
              dispatch(
                pollTaskStatus(
                  taskId,
                  null,
                  null,
                  null,
                  false,
                  false,
                  projectId?.project_id
                )
              );
            } else {
              callToast(
                {
                  title: constants.ERROR,
                  description:
                    constants.RAG.TOAST_MESSAGES.createdResourceError,
                },
                constants.ERROR_TOAST
              );
              dispatch(setRagLoading(projectId?.project_id, false));
              dispatch(setRagStatus(projectId?.project_id, "failure"));
            }
          } else {
            // Handle API-level failure (non-success statusType)
            const errorMessage =
              statusMessage ||
              constants.RAG.TOAST_MESSAGES.createRagResourceError;
            dispatch({
              type: `${CREATE_RAG_RESOURCE_FROM_JSON}_FAILURE`,
              error: errorMessage,
            });
            callToast(
              {
                title: constants.ERROR,
                description: errorMessage,
              },
              constants.ERROR_TOAST
            );
            dispatch(setRagLoading(projectId?.project_id, false));
            dispatch(setRagStatus(projectId?.project_id, "failure"));
          }
        })
        .catch((error) => {
          // Handle network or unexpected errors
          const errorMessage =
            error?.response?.data?.message ||
            error.message ||
            constants.RAG.TOAST_MESSAGES.createRagResourceError;
          dispatch({
            type: `${CREATE_RAG_RESOURCE_FROM_JSON}_FAILURE`,
            error: errorMessage,
          });
          callToast(
            {
              title: constants.ERROR,
              description: errorMessage,
            },
            constants.ERROR_TOAST
          );
          dispatch(setRagLoading(projectId?.project_id, false));
          dispatch(setRagStatus(projectId?.project_id, "failure"));
        });
    },
  });
};

export const userProfile = (shouldDispatchProjectId = false) => {
  return actionFactory({
    api: constants.RAG.API_ENDPOINTS.USER_PROFILE,
    actionBase: USER_PROFILE_REQUEST,
    callback: (respPromise, dispatch) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
            dispatch(userProfileSuccess(resp?.data?.data));
            if (shouldDispatchProjectId) {
              dispatch(setProjectId(resp?.data?.data?.current_project));
            }
          }
        })
        .catch((error) => {
          dispatch(userProfileFailure(error));
        });
    },
  });
};

export const updateUserProfile = (id, currentProjectId) => {
  return actionFactory({
    api: `${constants.RAG.API_ENDPOINTS.UPDATE_USER_PROFILE}${id}/`,
    actionBody: {
      body: {
        current_project: currentProjectId, // Ensure this matches the backend requirement
      },
    },
    actionBase: USER_PROFILE_REQUEST,
    callback: (respPromise, dispatch) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
            dispatch(userProfileSuccess(resp?.data?.data));
          } else {
            dispatch(userProfileFailure(resp?.data?.status));
          }
        })
        .catch((error) => {
          dispatch(userProfileFailure(error));
        });
    },
  });
};

// In RagActions.js
export const fetchTemplate = (query, projectId) => {
  return actionFactory({
    api: constants.RAG.API_ENDPOINTS.QUERY_RAG,
    actionBody: {
      body: {
        query: query,
        project_id: projectId,
      },
    },
    actionBase: FETCH_TEMPLATE_REQUEST,
    callback: (respPromise, dispatch) => {
      dispatch(fetchTemplateLoading(true)); // Start loading

      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
            dispatch(fetchTemplateSuccess(resp?.data?.data));
          } else {
            dispatch(
              fetchTemplateFailure(
                constants.RAG.TOAST_MESSAGES.fetchTemplateFailure
              )
            );
          }
        })
        .catch((error) => {
          callToast(
            {
              title: constants.ERROR,
              description: error?.response?.data?.status?.status_message,
            },
            constants.ERROR_TOAST
          );
          dispatch(fetchTemplateFailure(error));
        })
        .finally(() => {
          dispatch(fetchTemplateLoading(false));
        });
    },
  });
};

export const downlaodRagTemplate = (resourceType) => {
  return actionFactory({
    api: `${constants.RAG.API_ENDPOINTS.DOWNLOAD_TEMPLATE_ENDPOINT}${resourceType}`,
    actionbase: DOWNLOAD_TEMPLATE,
    callback: (respPromise) => {
      respPromise
        .then((response) => {
          if (response.status === 200 && response.data) {
            // Extract the Base64 data and metadata
            const { filename, content_type, data } = response.data;

            if (!data) {
              throw new Error("No data received from server");
            }

            // Convert Base64 to a Blob
            const binaryString = window.atob(data);
            const bytes = new Uint8Array(binaryString.length);
            for (let i = 0; i < binaryString.length; i++) {
              bytes[i] = binaryString.charCodeAt(i);
            }
            const blob = new Blob([bytes], { type: content_type });

            // download link
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", filename);
            document.body.appendChild(link);

            // download cilck
            link.click();

            // Clean up
            setTimeout(() => {
              document.body.removeChild(link);
              window.URL.revokeObjectURL(url);
            }, 200);
          } else {
            alert("Download failed. Please try again.");
          }
        })
        .catch((error) => error);
    },
  });
};

export const fetchRagInfoTableRowData = (chunkId) => {
  //change next handles changing data for template explicity in this action.
  return actionFactory({
    api: `${constants.RAG.API_ENDPOINTS.RAG_INFO_DATA}/${chunkId}`,
    actionBase: FETCH_RAG_INFO_TABLE_ROW_DATA,
    initialization: (p, dispatch) => {
      dispatch(setRagInfoTableRowDataLoading(true));
    },
    callback: (respPromise, dispatch) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
            dispatch(setRagInfoTableRowData(resp?.data?.data));
            dispatch(setTestTemplateCode(resp?.data?.data?.file_content));
            dispatch(setTestTemplateSteps(resp?.data?.data?.data));
          }
        })
        .catch((error) => {
          callToast(
            {
              tittle: constants.ERROR,
              description:
                error?.response?.data?.status?.status_message ||
                "Something went wrong",
            },
            constants.ERROR_TOAST
          );
        })
        .finally(() => {
          dispatch(setRagInfoTableRowDataLoading(false));
        });
    },
  });
};

export const setRagInfoDataCount = (payload) => {
  return { type: SET_RAG_JSON_TOTAL, payload };
};

export const setRagInfoTableRowData = (data) => {
  return {
    type: SET_RAG_INFO_TABLE_ROW_DATA,
    payload: data,
  };
};

export const setRagInfoTableRowDataLoading = (loading) => {
  return {
    type: SET_RAG_INFO_TABLE_ROW_DATA_LOADING,
    payload: loading,
  };
};

export const updateRagInfoTableData = (
  body = {},
  onSucess = {},
  onReject = {}
) => {
  const { testcaseId, steps, code } = body;
  return actionFactory({
    api: `${constants.RAG.API_ENDPOINTS.UPDATE_INFO_DATA}/${testcaseId}/`,
    actionBase: UPDATE_RAG_INFO_TABLE_DATA,
    actionBody: {
      body: {
        steps,
        code,
      },
    },
    callback: (respPromise) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
            callToast(
              {
                tittle: constants.SUCCESS,
                description: "Successfully updated chunk data",
              },
              constants.SUCCESS_TOAST
            );
            Object.values(onSucess).forEach((fn) => {
              if (typeof fn === "function") fn();
            });
          }
        })
        .catch((error) => {
          callToast(
            {
              tittle: constants.ERROR,
              description:
                error?.response?.data?.status?.status_message ||
                "Something went wrong",
            },
            constants.ERROR_TOAST
          );
          Object.values(onReject).forEach((fn) => {
            if (typeof fn === "function") fn();
          });
        });
    },
  });
};

export const setInfiniteScrollData = (payload) => {
  return {
    type: SET_INFINITE_SCROLL_DATA,
    payload,
  };
};

export const setInfiniteScrollDataEmpty = () => {
  return {
    type: SET_INFINITE_SCROLL_DATA_EMPTY,
  };
};

export const addTcInRagInfoTable = (
  body = {},
  onSucess = {},
  onReject = {}
) => {
  const { testcase_name, teststeps, testcode, project_id } = body;
  return actionFactory({
    api: `${constants.RAG.API_ENDPOINTS.ADD_INFO_DATA}`,
    actionBase: ADD_TC_TO_RAG_INFO_TABLE,
    actionBody: {
      body: {
        testcase_name,
        teststeps,
        testcode,
        project_id,
      },
    },
    callback: (respPromise) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
            callToast(
              {
                tittle: constants.SUCCESS,
                description: "Testcode Successfully added",
              },
              constants.SUCCESS_TOAST
            );

            Object.values(onSucess).forEach((fn) => {
              if (typeof fn === "function") fn();
            });
          }
        })
        .catch((error) => {
          callToast(
            {
              tittle: constants.ERROR,
              description:
                error?.response?.data?.status?.status_message ||
                "Something went wrong, please try again",
            },
            constants.ERROR_TOAST
          );
          Object.values(onReject).forEach((fn) => {
            if (typeof fn === "function") fn();
          });
        });
    },
  });
};
