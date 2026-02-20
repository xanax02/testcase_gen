import {
  PARTIAL_UPDATE_FOLDER,
  SET_FOLDER_DATA,
  SET_FOLDER_DATA_ERROR,
  SET_FOLDER_DATA_LOADING,
  SET_FOLDER_ERROR,
  SET_FOLDER_LOADING,
  SET_FOLDERS,
} from "../actiontypes";

const initialState = {
  folders: null,
  isLoading: false,
  error: null,
  isChildLoading: false,
  childError: null,
};

const folderReducer = (state = initialState, action) => {
  const { type, payload } = action;

  switch (type) {
    case SET_FOLDERS:
      return { ...state, folders: payload };
    case SET_FOLDER_LOADING:
      return { ...state, isLoading: payload };
    case SET_FOLDER_ERROR:
      return { ...state, error: payload };
    case SET_FOLDER_DATA_LOADING:
      return { ...state, isChildLoading: payload };
    case SET_FOLDER_DATA_ERROR:
      return { ...state, childError: payload };
    case SET_FOLDER_DATA: {
      const { folderId, data } = payload;
      const updatedFolders = state.folders.map((folder) => {
        if (folder.id === folderId) {
          return { ...folder, children: data };
        }
        return folder;
      });
      return { ...state, folders: updatedFolders };
    }
  case PARTIAL_UPDATE_FOLDER: {
  const { folderId, conversationId, data } = payload;

  const updatedFolders = state.folders.map((folder) => {
    if (folder.id === folderId) {
      const updatedChildren = Object.fromEntries(
        Object.entries(folder.children).map(([username, conversations]) => {
          const updatedConversations = conversations.map((conversation) =>
            conversation.id === conversationId
              ? { ...conversation, ...data }
              : conversation
          );
          return [username, updatedConversations];
        })
      );

      return { ...folder, children: updatedChildren };
    }
    return folder;
  });

  return { ...state, folders: updatedFolders };
}



    default:
      return state;
  }
};

export default folderReducer;