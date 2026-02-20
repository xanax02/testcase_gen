export const selectTotalCount = (state) => state.RagReducer.total;
export const selectRagProjects = (state) => state.RagReducer.projects; // Get projects from Redux store
export const selectRagLoading = (state) => state.RagReducer.isLoading; // Get loading state
export const selectRagError = (state) => state.RagReducer.error; // Get error state
export const selectUsers = (state) => state.RagReducer.users;
export const selectDetails = (state) => state.RagReducer.projectDetails;
export const selectMembersList = (state) => state.RagReducer.members; // Get loading state
export const selectRagResource = (state) => state.RagReducer.rag_resource;
export const selectProjectRagLoading = (state) =>
  state.RagReducer.loadingStates;
export const selectragjson = (state) => state.RagReducer.rag_json;
export const selectGetPollingStatus = (state) =>
  state.RagReducer.polling_status;
export const selectUploadedTextFile = (state) =>
  state.RagReducer.uploadedTextFile;
export const selectUploadedZipFile = (state) =>
  state.RagReducer.uploadedZipFile;
export const selectFileDraggerType = (state) => {
  state.RagReducer.file_type;
};
export const selectProjectId = (state) => state.RagReducer.projectId;

export const selectSetTotalMembers = (state) => state.RagReducer.totalMember;

export const selectSearchResults = (state) =>
  state.RagReducer.searchResults || [];

export const selectProjectMemberRole = (state) =>
  state.RagReducer.projectMemberRole;
export const selectRagProjectDetailsLoading = (state) =>
  state.RagReducer.ragProjectDetailsLaoding;
export const selectRagStatus = (state) => state?.RagReducer?.ragStatuses;

export const selectJsondata = (state) => state.RagReducer.json_data;
export const selectDisabled = (state) => state.RagReducer.disabled;

export const selectIsMembersloading = (state) =>
  state.RagReducer.isMembersloading;
export const selectMembersRole = (state) => state.RagReducer.member_role;
export const selectUserProfile = (state) => state.RagReducer.userProfile;
export const selectGetTemplate = (state) => state.RagReducer.template;
export const selectLoadingUpdate = (state) => state.RagReducer.loading_update;
export const selectJsonloading = (state) => state.RagReducer.json_loading;
export const selectRagInfoTableRowData = (state) =>
  state.RagReducer.ragInfoTableRowData;
export const selectRagInfoTableRowDataLoading = (state) =>
  state.RagReducer.ragInfoTableRowDataLoading;
export const selectRagInfoDataTotal = (state) => state.RagReducer.ragJsonTotal;
export const selectInfiniteScrollData = (state) =>
  state.RagReducer.infiniteScrollData;
