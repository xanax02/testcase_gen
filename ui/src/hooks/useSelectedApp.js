import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import {
  selectEnabledApps,
  selectSelectedApp,
} from "../store/selectors/appSelector";
import { setApp } from "../store/actions/appActions";
import constants from "../constants";

/**
 * URL path to app constant mapping configuration
 * Maps URL segments to their corresponding application constants
 *
 * @constant {Object} URL_APP_MAPPING
 * @property {string} cb - Chatbot application
 * @property {string[]} chat - Testcase Generation application (includes swagger-apispecification)
 * @property {string} tc - Testcode Generation application
 * @property {string} resume - Resume Rating application
 * @property {string} interview - Interview Question application
 * @property {string} us - User Story Application
 */
const URL_APP_MAPPING = {
  cb: constants.CHATBOT,
  chat: constants.TESTCASE_GENERATION,
  "swagger-apispecification": constants.TESTCASE_GENERATION,
  tc: constants.TESTCODE_GENERATION,
  resume: constants.RESUME_RATING,
  interview: constants.INTERVIEW_QUESTION,
  us: constants.USER_STORY_APP,
};

/**
 * Custom React hook for managing application selection based on URL routing
 *
 * This hook provides intelligent app selection by:
 * 1. Reading the current URL path to determine which app should be active
 * 2. Synchronizing with Redux store state for app selection
 * 3. Automatically dispatching app selection actions when needed
 * 4. Handling fallback scenarios when no app is selected
 *
 * @hook
 * @returns {string|null} The currently selected application constant or null if no app is selected
 *
 * @example
 * ```javascript
 * import useSelectedApp from '../hooks/useSelectedApp';
 *
 * const MyComponent = () => {
 *   const selectedApp = useSelectedApp();
 *
 *   if (!selectedApp) {
 *     return <div>No app selected</div>;
 *   }
 *
 *   return <div>Current app: {selectedApp}</div>;
 * };
 * ```
 *
 * @example
 * // URL examples and their corresponding app selections:
 * // /#/cb -> constants.CHATBOT
 * // /#/chat -> constants.TESTCASE_GENERATION
 * // /#/swagger-apispecification -> constants.TESTCASE_GENERATION
 * // /#/tc -> constants.TESTCODE_GENERATION
 * // /#/resume -> constants.RESUME_RATING
 * // /#/interview -> constants.INTERVIEW_QUESTION
 * // /#/us -> constants.USER_STORY_APP
 *
 * @author abhay
 */
const useSelectedApp = () => {
  // Get current location for URL-based app detection
  const location = useLocation();

  const enabledApps = useSelector(selectEnabledApps);

  // Get currently selected app from Redux store
  const selectedAppFromStore = useSelector(selectSelectedApp);

  // Local state for returning value from this hook
  const [selectedApp, setSelectedApp] = useState(null);

  // Redux dispatch for updating store
  const dispatch = useDispatch();

  /**
   * Extracts the app identifier from the current URL path
   *
   * @param {string} urlPath - The URL hash path (e.g., "#/chat/123")
   * @returns {string|undefined} The app identifier from the URL or undefined if not found
   *
   * @example
   * extractAppFromUrl("#/chat/conversation/123") // returns "chat"
   * extractAppFromUrl("#/cb") // returns "cb"
   */
  const extractAppFromUrl = (urlPath) => {
    if (!urlPath) return undefined;
    return urlPath?.pathname?.split("/")[1];
  };

  /**
   * Maps a URL segment to its corresponding application constant
   *
   * @param {string} urlSegment - The URL segment to map
   * @returns {string|undefined} The application constant or undefined if no mapping exists
   */
  const getAppFromUrlSegment = (urlSegment) => {
    if (!urlSegment || urlSegment === "") selectApp(null);
    return URL_APP_MAPPING[urlSegment];
  };

  /**
   * Dispatches app selection to Redux store and updates local state
   *
   * @param {string} appConstant - The application constant to set
   * @return {void} This function does not return anything
   */
  const selectApp = (appConstant) => {
    dispatch(setApp(appConstant));
    setSelectedApp(appConstant);
  };

  /**
   * Effect hook that handles app selection logic
   * Runs on component mount and when dependencies change
   *
   * Priority order:
   * 1. Use app from Redux store if available
   * 2. Determine app from current URL path
   * 3. Fallback to null if no app can be determined
   */
  useEffect(() => {
    // Extract app from current URL
    const urlPath = location;
    const urlAppSegment = extractAppFromUrl(urlPath);
    const appFromUrl = getAppFromUrlSegment(urlAppSegment);

    // console.log("app from URL", appFromUrl);

    if (urlAppSegment === "settings") {
      selectApp(null);
      return;
    }
    // If app is already selected in store, use that
    // if (selectedAppFromStore) {
    //   setSelectedApp(selectedAppFromStore);
    //   return;
    // }

    // If we found a valid app in the URL, select it
    if (appFromUrl) {
      selectApp(appFromUrl);
    } else {
      // No valid app found, set to null
      if (Object.keys(enabledApps).includes(constants.TESTCODE_GENERATION)) {
        selectApp(constants.TESTCODE_GENERATION);
      } else {
        selectApp(Object.keys(enabledApps)[0]);
      }
    }
  }, [selectedAppFromStore, location, dispatch]);

  return selectedApp;
};

export default useSelectedApp;
