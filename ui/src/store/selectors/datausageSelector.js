export const selectTotalItems = (state) => state.dataUsageReducer.totaluser;

export const selectDataUsageList = (state) =>
  state.dataUsageReducer.dataUsageList;

export const selectSearchResults = (state) =>
  state.dataUsageReducer.searchResults || [];

export const selectIsLoading = (state) => state.dataUsageReducer.isLoading;
