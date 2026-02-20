export const selectFolders = (state) => state.folderReducer.folders;
export const selectLoading = (state) => state.folderReducer.isLoading;
export const selectError = (state) => state.folderReducer.error;
export const selectChildLoading = (state) => state.folderReducer.isChildLoading;
