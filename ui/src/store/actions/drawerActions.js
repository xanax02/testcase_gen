import { DISAPPEAR_SIDEBAR } from "../actiontypes";

export const setIsSidebarDisappeared = (broken) => {
  return {
    type: DISAPPEAR_SIDEBAR,
    payload: broken,
  };
};
