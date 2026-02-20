import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import {
  setFocusedSwaggerConversation,
  setSelectedConversation,
} from "../store/actions/chatActions";
import constants from "../constants";
import {
  selectConversations,
  selectSwaggerConversations,
} from "../store/selectors/chatSelectors";

const useGetConvDataFromUrl = (selectedApp) => {
  const location = useLocation();
  const dispatch = useDispatch();
  //   const navigate = useNavigate();

  const conversations = useSelector(selectConversations);
  // Only get swagger_conversations when selectedApp is TESTCASE_GENERATION
  const swagger_conversations = useSelector(
    selectedApp === constants.TESTCASE_GENERATION
      ? selectSwaggerConversations
      : () => []
  );

  const conversationIdFromUrl = location.pathname.split("/")[2];

  // Helper to search in nested conversations
  const findConversation = (convData) => {
    if (!convData) return null;

    // If it's an array (flat structure), search directly
    if (Array.isArray(convData)) {
      return convData.find(
        (conv) => conv.conversation_id === conversationIdFromUrl
      );
    }

    // If it's an object (grouped by username), flatten and search
    if (typeof convData === "object") {
      const allConversations = Object.values(convData).flat();
      return allConversations.find(
        (conv) => conv.conversation_id === conversationIdFromUrl
      );
    }

    return null;
  };

  // Search in regular conversations
  let conversationDataFromUrl = findConversation(conversations);

  // Fallback to swagger_conversations if needed
  if (
    !conversationDataFromUrl &&
    selectedApp === constants.TESTCASE_GENERATION
  ) {
    conversationDataFromUrl = findConversation(swagger_conversations);
  }

  const getAndSelectConversation = () => {
    if (conversationDataFromUrl) {
      if (selectedApp === constants.TESTCASE_GENERATION) {
        dispatch(setFocusedSwaggerConversation(conversationDataFromUrl));
      }
      dispatch(setSelectedConversation(conversationDataFromUrl));
    }
  };

  return getAndSelectConversation;
};

export default useGetConvDataFromUrl;
