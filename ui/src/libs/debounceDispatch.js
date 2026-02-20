import { debounce } from "lodash";
import { store } from "../store/store";

export const debounceDispatch = debounce((value, action) => {
  store.dispatch(action(value));
}, 500);
