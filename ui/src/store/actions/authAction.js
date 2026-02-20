/* eslint-disable no-unused-vars */

import { actionFactory } from "../../libs/actionFactory";
import {
  ISCANCELLED,
  LOGIN_FAIL,
  LOGIN_SUCCESS,
  LOGOUT,
  LOAD_USER_DETAILS,
  REGISTER_USER,
  LOGIN_USER,
  SET_USER_AVATAR_COLOR,
  SET_ENABLED_APPS,
} from "../actiontypes/index";
import { loadEnabledApps, setApp } from "./appActions";
import { redirect } from "react-router";

export const loadUserDetails = () => {
  return actionFactory({
    api: "get/api/user/self/",
    failureToast: true,
    actionBase: LOAD_USER_DETAILS,

    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === "SUCCESS") {
            const picture = sessionStorage.setItem(
              "picture",
              resp.data.data.extra_data.picture,
            );
            dispatch({
              type: LOGIN_SUCCESS,
              payload: { ...resp.data.data, picture },
            });
          }
        })
        .catch((err) => {
          if (
            err["response"]?.data?.status?.status_message === "Token Expired"
          ) {
            clearLocalStorage();
            window.location.replace("/login");
          }
          dispatch(setIsCancelled(true));
          clearLocalStorage();
          window.location.reload("/#/login");
        });
    },
  });
};

export const registerUser = (body, picture) => {
  return actionFactory({
    api: "post/api/user/google/login",
    actionBase: REGISTER_USER,
    actionBody: {
      body: body,
    },
    failureToast: true,
    sendEmptyToken: true,
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp["data"].key) {
            sessionStorage.setItem("Token", "Token " + resp["data"].key);
            dispatch(loadUserDetails());
          } else {
            dispatch({ type: LOGIN_FAIL });
            dispatch(logoutUser());
            dispatch(setIsCancelled(true));
          }
        })
        .catch((err) => {
          clearLocalStorage();
          dispatch(setIsCancelled(true));
        });
    },
  });
};
export const loginWithUsernamePassword = (body) => {
  return actionFactory({
    api: "post/api/user/login",
    actionBase: LOGIN_USER,
    actionBody: {
      body: body,
    },
    failureToast: true,
    sendEmptyToken: true,
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === "SUCCESS") {
            sessionStorage.setItem("Token", "Token " + resp?.data?.data?.token);
            dispatch(loadUserDetails());
          } else {
            dispatch({ type: LOGIN_FAIL });
            dispatch(logoutUser());
            dispatch(setIsCancelled(true));
          }
        })
        .catch((err) => {
          clearLocalStorage();
          dispatch(setIsCancelled(true));
        });
    },
  });
};

const clearLocalStorage = () => {
  sessionStorage.removeItem("Token");
  sessionStorage.removeItem("picture");
};

export const logoutUser = (dispatch) => {
  clearLocalStorage();
  return actionFactory({
    api: "post/api/user/logout/",
    actionBase: LOGOUT,
    failureToast: true,
    callback: (respPromise, dispatch, getState) => {
      respPromise
        .then((resp) => {
          clearLocalStorage();
          window.location.replace("/#/login");
          dispatch({ type: LOGOUT });
          dispatch({ type: SET_ENABLED_APPS, payload: null });
          dispatch(setApp(null));
        })
        .catch((err) => {});
    },
  });
};

export const setIsCancelled = (payload) => ({
  type: ISCANCELLED,
  payload: payload,
});

export const setUserAvatarColor = (colorHex) => ({
  type: SET_USER_AVATAR_COLOR,
  payload: colorHex,
});
