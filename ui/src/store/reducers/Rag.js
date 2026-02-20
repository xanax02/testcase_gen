import {
  UPDATE_PROJECT_LIST,
  LOAD_PROJECT_LIST,
  LOAD_PROJECT_FAILURE,
  SET_PROJECT_LOADING,
  SET_PROJECT_COUNT,
  SET_PROJECT_DETAILS,
  SET_PROJECT_ID,
  CREATE_PROJECT_FAILURE,
  CREATE_PROJECT_SUCCESS,
  LOAD_PROJECT_DETAILS,
  LOAD_PROJECT_DETAILS_SUCCESS,
  LOAD_PROJECT_DETAILS_FAILURE,
  LOAD_USER_LIST_SUCCESS,
  LOAD_USER_LIST_FAILURE,
  UPDATE_PROJECT_MEMBERS,
  SET_MEMBERS_LOADING,
  LOAD_PROJECT_MEMBERS,
  SET_MEMBERS_COUNT,
  LOAD_PROJECT_MEMBERS_FAILURE,
  RAG_PROJECT_SEARCH_REQUEST,
  RAG_PROJECT_SEARCH_SUCCESS,
  RAG_PROJECT_SEARCH_FAILURE,
  RAG_PROJECT_SEARCH_CLEAR_RESULTS,
  DELETE_RAG_PROJECT_SUCCESS,
  DELETE_RAG_PROJECT_FAILURE,
  SET_RAG,
  REMOVE_PROJECT_MEMBER,
  REMOVE_PROJECT_MEMBER_SUCCESS,
  REMOVE_PROJECT_MEMBER_FAILURE,
  SET_RAG_STATUS,
  // REMOVE_PROJECT_MEMBER_REQUEST,
  SEARCH_PROJECT_MEMBERS_REQUEST,
  SEARCH_PROJECT_MEMBERS_SUCCESS,
  SEARCH_PROJECT_MEMBERS_FAILURE,
  CLEAR_RAG_RESOURCE,
  CREATE_PROJECT_REQUEST,
  SET_UPLOADED_TEXT_FILE,
  SET_UPLOADED_ZIP_FILE,
  SET_MEMBER_DETAILS,
  SET_JSON_FILE_DATA,
  SET_RAG_LOADING,
  RESET_UPLOADED_FILES,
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
  SET_SEARCH_COUNT,
  SET_RAG_INFO_TABLE_TEMPLATE_DATA,
  SET_RAG_INFO_TABLE_ROW_DATA_LOADING,
  SET_RAG_INFO_TABLE_ROW_DATA,
  SET_RAG_JSON_TOTAL,
  SET_INFINITE_SCROLL_DATA,
  SET_INFINITE_SCROLL_DATA_EMPTY,
} from "../actiontypes";
// Initial State for RAG Management
import constants from "../../constants/index";
const initialState = {
  projects: [], // List of projects
  total: 0, // Total count of projects
  isLoading: false, // Loading state
  error: null, // Error
  projectDetails: null,
  users: [],
  members: [], // list of members
  rag_resource: null,
  totalMember: 0,
  searchMembers: [],
  memberRole: "",
  ragProjectDetailsLaoding: false,
  loadingStates: {},
  polling_status: null,
  member_role: null,
  json_data: [],
  disabled: false,
  uploadedTextFile: null,
  uploadedZipFile: null,
  userProfile: null,
  template: null,
  isMembersloading: false,
  loading_update: false,
  json_loading: false,
  file_type: constants.RAG.FILE_TYPE,
  searchResults: [],
  projectId: null,
  searchTotalCount: 0,
  ragStatuses: {},
  ragjson: false,
  ragJsonTotal: 0,
  rafInfoTableTemplateData: null,
  ragInfoTableRowData: null,
  ragInfoTableRowDataLoading: false,
  infiniteScrollData: [],
};
// RAG Reducer
const RagReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_UPLOADED_TEXT_FILE:
      return { ...state, uploadedTextFile: action.payload };
    case SET_UPLOADED_ZIP_FILE:
      return { ...state, uploadedZipFile: action.payload };
    case "TASK_FINISHED":
      return {
        ...state,
        polling_status: "success", // Set polling_status to 'success'
      };
    case "TASK_FAILED":
      return {
        ...state,
        polling_status: "failure", // Set polling_status to 'failure'
      };
    case "IS_DISABLED":
      return {
        ...state,
        disabled: action.payload,
      };
    case "RESET_POLLING_STATUS":
      return {
        ...state,
        polling_status: null, // Reset polling_status to null
      };
    case SET_RAG_STATUS:
      return {
        ...state,
        ragStatuses: {
          ...state.ragStatuses,
          [action.payload.projectId]: action.payload.status,
        },
      };

    case RESET_UPLOADED_FILES:
      return {
        ...state,
        uploadedTextFile: action.payload,
        uploadedZipFile: action.payload,
      };
    case "MEMBER_LOADING":
      return {
        ...state,
        isMembersloading: action.payload,
      };

    case SET_SEARCH_COUNT:
      return {
        ...state,
        searchTotalCount: action.payload,
      };
    case SET_RAG_LOADING:
      return {
        ...state,
        loadingStates: {
          ...state.loadingStates,
          [action.payload.projectId]: action.payload.isLoading, // <-- Use the payload value
        },
      };
    case SET_JSON_LOADING:
      return {
        ...state,
        json_loading: action.payload,
      };
    case SET_LOADING_UPDATE:
      return {
        ...state,
        loading_update: action.payload,
      };
    case UPDATE_PROJECT_LIST:
      return {
        ...state,
        projects: action.payload, // Update the list of projects
      };
    case SET_PROJECT_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };

    case SET_PROJECT_DETAILS:
      return {
        ...state,
        projectDetails: action.payload,
      };
    case SET_PROJECT_ID:
      return {
        ...state,
        projectId: action.payload,
      };

    case "DELETE_ROW":
      return {
        ...state,
        json_data: state.json_data.filter(
          (row) => `${row.name}_${row.file_path}` !== action.payload
        ),
      };
    case SET_JSON_FILE_DATA:
      return {
        ...state,
        json_data: action.payload,
      };
    case SET_MEMBER_DETAILS:
      return {
        ...state,
        member_role: action.payload,
      };
    case LOAD_PROJECT_LIST:
      return {
        ...state,
        error: null, // Clear any previous errors
      };
    case SET_PROJECT_COUNT:
      return {
        ...state,
        total: action.payload, // Update the total project count
      };

    case CREATE_PROJECT_REQUEST:
      return { ...state, loading: true, error: null };

    case LOAD_PROJECT_FAILURE:
      return {
        ...state,
        loading: false, // Stop loading
      };

    case CREATE_PROJECT_SUCCESS:
      return {
        ...state,
        loading: false,
        projects: [...state.projects, action.payload],
      };
    case CREATE_PROJECT_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case LOAD_PROJECT_DETAILS:
      return { ...state, loading: true, error: null };
    case LOAD_PROJECT_DETAILS_SUCCESS:
      return { ...state, projectDetails: action.payload, loading: false };
    case LOAD_PROJECT_DETAILS_FAILURE:
      return { ...state, error: action.error, loading: false };

    // case LOAD_PROJECT_DETAILS:
    //   return { ...state, loading: true, error: null };

    // case LOAD_PROJECT_DETAILS_SUCCESS:
    //   return { ...state, projectDetails: action.payload, loading: false };

    // case LOAD_PROJECT_DETAILS_FAILURE:
    //     return { ...state, error: action.error, loading: false };

    case RAG_PROJECT_SEARCH_REQUEST:
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case RAG_PROJECT_SEARCH_SUCCESS:
      return {
        ...state,
        isLoading: false,
        searchResults: action.payload,
      };
    case RAG_PROJECT_SEARCH_FAILURE:
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    case RAG_PROJECT_SEARCH_CLEAR_RESULTS:
      return {
        ...state,
        searchResults: [],
        error: null,
      };
    case DELETE_RAG_PROJECT_SUCCESS:
      return {
        ...state,
        projects: state.projects.filter(
          (project) => project.id !== action.payload
        ),
        isLoading: false,
      };
    case DELETE_RAG_PROJECT_FAILURE:
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    case LOAD_USER_LIST_SUCCESS:
      return {
        ...state,
        users: action.payload,
        error: null,
      };

    case LOAD_USER_LIST_FAILURE:
      return {
        ...state,
        error: action.error,
        isLoading: false,
      };

    case UPDATE_PROJECT_MEMBERS:
      return {
        ...state,
        members: action.payload,
      };

    case SET_MEMBERS_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };

    case LOAD_PROJECT_MEMBERS:
      return {
        ...state,
        error: null, // Clear any previous errors
      };

    case SET_MEMBERS_COUNT:
      return {
        ...state,
        totalMember: action.payload, // Update the total project count
      };

    case LOAD_PROJECT_MEMBERS_FAILURE:
      return {
        ...state,
        members: [], // Set members to an empty array for 404
        error: null, // Do not set an error for 404 specifically
        isLoading: false, // Stop loading
      };
    case SET_RAG:
      return {
        ...state,
        rag_resource: action.payload, // Handle SET_RAG action
      };

    case REMOVE_PROJECT_MEMBER:
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case REMOVE_PROJECT_MEMBER_SUCCESS:
      return {
        ...state,
        isLoading: false,
        error: null,
      };

    case REMOVE_PROJECT_MEMBER_FAILURE:
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case SEARCH_PROJECT_MEMBERS_REQUEST:
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case SEARCH_PROJECT_MEMBERS_SUCCESS:
      return {
        ...state,
        isLoading: false,
        searchMembers: action.payload,
      };

    case SEARCH_PROJECT_MEMBERS_FAILURE:
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case CLEAR_RAG_RESOURCE:
      return {
        ...state,
        rag_resource: null,
      };

    case USER_PROFILE_REQUEST:
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case USER_PROFILE_SUCCESS:
      return {
        ...state,
        userProfile: action.payload,
        isLoading: false,
      };

    case USER_PROFILE_FAILURE:
      return {
        ...state,
        error: action.error,
        isLoading: false,
      };

    case USERPROFILE_UPDATE_REQUEST:
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case USERPROFILE_UPDATE_SUCCESS:
      return {
        ...state,
        userProfile: action.payload,
        isLoading: false,
      };

    case USERPROFILE_UPDATE_FAILURE:
      return {
        ...state,
        error: action.error,
        isLoading: false,
      };

    case FETCH_TEMPLATE_REQUEST:
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case FETCH_TEMPLATE_SUCCESS:
      return {
        ...state,
        template: action.payload,
        isLoading: false,
      };

    case FETCH_TEMPLATE_FAILURE:
      return {
        ...state,
        error: action.error,
        isLoading: false,
      };

    case FETCH_TEMPLATE_LOADING:
      return {
        ...state,
        isLoading: action.payload,
        error: null,
      };

    case FETCH_TEMPLATE_CLEAR_RESULTS:
      return {
        ...state,
        template: null,
        isLoading: false,
        error: null,
      };

    case SET_RAG_INFO_TABLE_TEMPLATE_DATA:
      return {
        ...state,
        rafInfoTableTemplateData: action.payload,
      };

    case SET_RAG_INFO_TABLE_ROW_DATA:
      return {
        ...state,
        ragInfoTableRowData: action.payload,
      };

    case SET_RAG_INFO_TABLE_ROW_DATA_LOADING:
      return {
        ...state,
        ragInfoTableRowDataLoading: action.payload,
      };

    case SET_RAG_JSON_TOTAL:
      return {
        ...state,
        ragJsonTotal: action.payload,
      };

    case SET_INFINITE_SCROLL_DATA:
      return {
        ...state,
        infiniteScrollData: [...action.payload],
      };

    case SET_INFINITE_SCROLL_DATA_EMPTY:
      return {
        ...state,
        infiniteScrollData: [],
      };

    default:
      return state; // Return the current state if no matching action type
  }
};
export default RagReducer;
