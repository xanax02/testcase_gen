// src/selectors/licenseSelectors.js

export const selectLicense = (state) => state.licenseReducer.selected_license;
export const selectLicenseIndex = (state) =>
  state.licenseReducer.selected_license_index;
export const selectLicenses = (state) => state.licenseReducer.licenses;
export const selectIsLoading = (state) => state.licenseReducer.isLoading;
export const selectIsLicenseLoading = (state) =>
  state.licenseReducer.isLicenseLoading;
export const selectIsDisabled = (state) => state.licenseReducer.isDisabled;
export const setTotalCount = (state) => state.licenseReducer.total;
export const selectUploadedLicFile = (state) =>
  state.licenseReducer.uploadedLicFile;
export const selectLoadingUpload = (state) =>
  state.licenseReducer.loadingUpload;
