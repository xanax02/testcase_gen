import { createStore, applyMiddleware } from "redux";
import thunk from "redux-thunk";
import { composeWithDevTools } from "redux-devtools-extension";
import { rootReducer } from "./reducers";

const composedMiddleWare = composeWithDevTools(applyMiddleware(thunk));
const initialState = {};

export const store = createStore(rootReducer, initialState, composedMiddleWare);
