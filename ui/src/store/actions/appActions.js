import {
  SET_APP,
  SET_ENABLED_APPS,
  LOAD_ENABLED_APPS,
  LOAD_VERSION_INFO,
  SET_VERSION_INFO,
} from "../actiontypes";
import { actionFactory } from "../../libs/actionFactory";

export const setApp = (payload) => {
  return { type: SET_APP, payload };
};

export const setEnabledApps = (payload) => {
  return { type: SET_ENABLED_APPS, payload };
};

export const setVersionInfo = (payload) => {
  return { type: SET_VERSION_INFO, payload };
};

export const loadEnabledApps = () => {
  return actionFactory({
    api: "get/api/config/get/configName/",
    actionBase: LOAD_ENABLED_APPS,
    failureToast: true,
    actionBody: {
      configName: "enabled_apps",
    },
    callback: (respPromise, dispatch) => {
      respPromise
        .then((resp) => {
          if (resp.data?.status?.status_type === "SUCCESS") {
            // value from resp data is string of list of enabled apps
            dispatch(setEnabledApps(JSON.parse(resp?.data?.data[0].value)));
          }
        })
        .catch((_) => {
          _;
        });
    },
  });
};

export const loadVersionInfo = () => {
  return actionFactory({
    api: "get/api/get_app_version/",
    actionBase: LOAD_VERSION_INFO,
    failureToast: true,
    callback: (respPromise, dispatch) => {
      respPromise
        .then((resp) => {
          if (resp.data) {
            const formatted_version = resp.data?.data;
            dispatch(setVersionInfo(formatted_version));
          }
        })
        .catch((_) => {
          _;
        });
    },
  });
};
