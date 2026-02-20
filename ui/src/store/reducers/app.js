import { SET_APP, SET_ENABLED_APPS, SET_VERSION_INFO } from "../actiontypes";

const initialState = {
  selected_app: null,
  enabled_apps: null,
  selected_version: null,
};

export default function (state = initialState, action) {
  const { type, payload } = action;

  switch (type) {
    case SET_APP:
      return { ...state, selected_app: payload };

    case SET_ENABLED_APPS:
      return { ...state, enabled_apps: payload };

    case SET_VERSION_INFO:
      return { ...state, selected_version: payload };

    default:
      return state;
  }
}
