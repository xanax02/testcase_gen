export const selectDrawer = (state) => {
  return state.drawer;
};

export const selectIsSidebarDisappeared = (state) => {
  return selectDrawer(state).isSidebarDisappeared;
};
