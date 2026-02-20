import {
  setAPISpecDescription,
  setAPISpecFirstDesc,
  setAPISpecFirstUrl,
  setAPISpecInputType,
  setAPISpecJsonData,
  setAPISpecURL,
  setAPIspecMethod,
  setAPIspecOpenState,
  setTableNull,
} from "../store/actions/apiSpecAction";
import { swaggerApiEndpointJsonData } from "../store/actions/chatActions";

export const cancelHandler = (dispatch) => {
  dispatch(setAPISpecDescription(null));
  dispatch(setAPISpecInputType("FORM"));
  dispatch(setAPISpecJsonData(null));
  dispatch(setAPISpecURL(null));
  dispatch(setAPIspecMethod("GET"));
  dispatch(setTableNull());
  dispatch(setAPISpecFirstUrl(true));
  dispatch(setAPISpecFirstDesc(true));
  dispatch(setAPIspecOpenState(false));
  dispatch(swaggerApiEndpointJsonData(false));
};
