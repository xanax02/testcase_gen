import { OPENDRAWER, CLOSEDRAWER, DISAPPEAR_SIDEBAR } from "../actiontypes";

const initialState = {
  open: false,
  isSidebarDisappeared: null,
};

export default function (state = initialState, action) {
  const { type, payload } = action;
  switch (type) {
    case OPENDRAWER:
      return { ...state, open: true };
    case CLOSEDRAWER:
      return { ...state, open: false };
    case DISAPPEAR_SIDEBAR:
      return { ...state, isSidebarDisappeared: payload };
    default:
      return state;
  }
}
