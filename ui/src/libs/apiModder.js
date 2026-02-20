import constants from "../constants";
import { store } from "../store/store";

// export const apiModder = (api) => {
//   const selectedApp = store.getState().app.selected_app;
//   const apiArr = api.split("/");
//   if (selectedApp === constants.CHATBOT) apiArr.splice(2, 0, "cb");

//   api = apiArr.join("/");
//   return api;
// };

export const injector = (trailer = false) => {
  const selectedApplication = store.getState().app.selected_app;
  if (selectedApplication === constants.CHATBOT) {
    if (trailer) return "cb/";
    else return "cb";
  } else if (selectedApplication === constants.TESTCODE_GENERATION) return "tc";
  else if (selectedApplication === constants.USER_STORY_APP) return "us_gen_";
  else if (selectedApplication === constants.TESTCASE_GENERATION) return "";
  else return "tc";
};
