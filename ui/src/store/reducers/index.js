import { combineReducers } from "redux";
import auth from "./auth";
import drawer from "./drawer";
import chat from "./chat";
import apiSpec from "./apiSpec";
import chatbot from "./chatbot";
import app from "./app";
import testcode from "./testcode";
import licenseReducer from "./license";
import dataUsageReducer from "./datausage";
import RagReducer from "./Rag";
import { LOGOUT } from "../actiontypes/index";
import folderReducer from "./folder";
import userAnalyticsReducer from "./userAnalyticsReducer";

const appReducer = combineReducers({
  auth,
  drawer,
  chat,
  apiSpec,
  chatbot,
  app,
  testcode,
  licenseReducer,
  dataUsageReducer,
  RagReducer,
  folderReducer,
  userAnalyticsReducer,
});

export const rootReducer = (state, action) => {
  if (action.type === LOGOUT) {
    return appReducer({}, action);
  }
  return appReducer(state, action);
};
