import constants from ".";
import { jsonValidator } from "../libs/apiSpecFilters";

export const commanModalHandler = (
  selectedAPIInputType,
  selectedRawJson,
  defaultModal,
  disabled,
  styles,
  url = "",
  desc = "",
  InvalidTableDataIds = [],
  setStyles,
  setDisabled,
) => {
  if (selectedAPIInputType === "JSON") {
    if (jsonValidator(selectedRawJson)) {
      !defaultModal ? setDisabled(false) : undefined;
      styles === constants.CUSTOM_STYLES_BUTTON &&
        setStyles(constants.CUSTOM_STYLES);
    } else {
      styles === constants.CUSTOM_STYLES &&
        setStyles(constants.CUSTOM_STYLES_BUTTON);
      !defaultModal ? setDisabled(true) : undefined;
    }
  } else if (selectedAPIInputType === "FORM") {
    if (
      url?.length > 0 &&
      desc?.length > 0 &&
      InvalidTableDataIds.length === 0
    ) {
      !defaultModal ? setDisabled(false) : undefined;
      styles === constants.CUSTOM_STYLES_BUTTON &&
        setStyles(constants.CUSTOM_STYLES);
    } else {
      !defaultModal ? setDisabled(true) : undefined;
      styles === "modal__cotainer" && setStyles(constants.CUSTOM_STYLES_BUTTON);
    }
  }
};

export const testcaseModalHandler = (
  testcode,
  teststeps,
  defaultModal,
  disabled,
  styles,
  setStyles,
  setDisabled,
) => {
  if (testcode?.length > 0 && teststeps?.length > 0) {
    disabled && !defaultModal ? setDisabled(false) : undefined;
    styles === constants.CUSTOM_STYLES_BUTTON &&
      setStyles(constants.CUSTOM_STYLES);
  } else {
    !disabled && !defaultModal ? setDisabled(true) : undefined;
    styles === "modal__container" && setStyles(constants.CUSTOM_STYLES_BUTTON);
  }
};
