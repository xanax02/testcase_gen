import { RouterProvider, createHashRouter } from "react-router-dom";
import "./App.scss";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import {
  loadUserDetails,
  setUserAvatarColor,
} from "./store/actions/authAction";
import { useDispatch, useSelector } from "react-redux";
import routerConfig from "./constants/routerConfig";
import { userDetailSelector } from "./store/selectors/authSelectors";
import { getAvatarBgColor } from "./libs/avatarBgColor";
import { loadEnabledApps, setApp } from "./store/actions/appActions";
import { selectEnabledApps } from "./store/selectors/appSelector";
import constants from "../src/constants";
import Spinner from "./components/common/Spinner/Spinner";

function App() {
  const dispatch = useDispatch();
  const userDetails = useSelector(userDetailSelector);
  const enabled_apps = useSelector(selectEnabledApps);
  const token = sessionStorage.getItem("Token");
  useEffect(() => {
    if (token !== null) {
      dispatch(loadUserDetails());
    }
  }, []);

  useEffect(() => {
    if (userDetails) {
      //this will help in refresh
      dispatch(loadEnabledApps());
    }
  }, [userDetails]);

  if (userDetails?.extra_data?.picture?.length === 0) {
    const colorHex = getAvatarBgColor();
    dispatch(setUserAvatarColor(colorHex));
  }

  useEffect(() => {
    if (enabled_apps && Object.keys(enabled_apps)?.length === 1) {
      dispatch(setApp(enabled_apps[0]));
    }
  }, [enabled_apps]);

  let route = [];
  if (enabled_apps && Object.keys(enabled_apps)?.length > 1) {
    route = route.concat(routerConfig?.app_selection_route);
  }

  let common_routes = routerConfig?.common_routes;

  //if enabled_apps includes testcase generation
  if (
    enabled_apps &&
    enabled_apps[constants.TESTCASE_GENERATION] !== undefined &&
    enabled_apps[constants.TESTCASE_GENERATION] !== null
  )
    common_routes[0].children = [...routerConfig.testcase_gen_child_routes];

  // //if enabled_apps includes chatbot
  if (
    enabled_apps &&
    enabled_apps[constants.CHATBOT] !== undefined &&
    enabled_apps[constants.CHATBOT] !== null
  )
    common_routes[0].children = [
      ...common_routes[0].children,
      ...routerConfig.chatbot_child_routes,
    ];

  // //if enabled_apps includes testcode generation
  if (
    enabled_apps &&
    enabled_apps[constants.TESTCODE_GENERATION] !== undefined &&
    enabled_apps[constants.TESTCODE_GENERATION] !== null
  )
    common_routes[0].children = [
      ...common_routes[0].children,
      ...routerConfig.testcode_gen_child_routes,
    ];

  // // If enabled_apps includes resume rating
  if (
    enabled_apps &&
    enabled_apps[constants.RESUME_RATING] !== undefined &&
    enabled_apps[constants.RESUME_RATING] !== null
  )
    common_routes[0].children = [
      ...common_routes[0].children,
      ...routerConfig.resume_rating_child_routes,
    ];

  // // If enabled_apps includes interview question
  if (
    enabled_apps &&
    enabled_apps[constants.INTERVIEW_QUESTION] !== undefined &&
    enabled_apps[constants.INTERVIEW_QUESTION] !== null
  )
    common_routes[0].children = [
      ...common_routes[0].children,
      ...routerConfig.interview_question_child_routes,
    ];

  if (
    enabled_apps &&
    enabled_apps[constants.USER_STORY_APP] !== undefined &&
    enabled_apps[constants.USER_STORY_APP] !== null
  )
    common_routes[0].children = [
      ...common_routes[0].children,
      ...routerConfig.user_story_child_routes,
    ];

  route = route.concat(common_routes);

  const hashRouter = createHashRouter(route);

  return (
    <>
      {enabled_apps || !token ? (
        <RouterProvider router={hashRouter} />
      ) : (
        <div className="router-spinner">
          <Spinner />
        </div>
      )}
      <Toaster
        toastOptions={{
          // Define default options
          duration: 3000,
          position: "top-right",
          className: "",
          style: {
            maxWidth: 500,
            wordBreak: "break-all",
            padding: "0px",
          },
        }}
      />
    </>
  );
}

export default App;
