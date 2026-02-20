const selectApp = (state) => {
  return state.app;
};

export const selectSelectedApp = (state) => {
  return selectApp(state).selected_app;
};

export const selectEnabledApps = (state) => {
  return selectApp(state).enabled_apps;
};

export const selectSelectedVersion = (state) => {
  return selectApp(state).selected_version;
};
