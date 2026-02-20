import React, { useEffect } from "react";
import HChatComponent from "../HChatComponent/HChatComponent";
import BChatComponent from "../BChatComponent/BChatComponent";
import { useSelector, useDispatch } from "react-redux";
import {
  selectAddedInprocessConvIds,
  selectAddedToolkitInprocessConvIds,
  selectSelectedConversation,
  selectSelectedConvInputType,
} from "../../../store/selectors/chatSelectors";
import { calculateTimeAgo } from "../../../libs/moment";
import constants from "../../../constants";
import { selectSelectedApp } from "../../../store/selectors/appSelector";
import {
  setAPISpecDescription,
  setAPISpecJsonData,
  setAPIspecMethod,
  setAPISpecURL,
  setTableData,
} from "../../../store/actions/apiSpecAction";
import { createParamsTableData } from "../../../libs/apiSpecFilters";
import { selectApiSpecOpenState } from "../../../store/selectors/apiSpecSelector";
import { selectTaskLoadingStatus } from "../../../store/selectors/testcodeSelector";

const ChatComponent = (props) => {
  const { convoMessages } = props;
  const dispatch = useDispatch();

  const selectedApp = useSelector(selectSelectedApp);
  const selectedConvoInputType = useSelector(selectSelectedConvInputType);

  const taskLoading = useSelector(selectTaskLoadingStatus);

  const selectSelectedAddedInprocessConvIds = useSelector(
    selectAddedInprocessConvIds
  );
  const ToolkitInprocessConvIds = useSelector(
    selectAddedToolkitInprocessConvIds
  );
  const selectedConversation = useSelector((state) =>
    selectSelectedConversation(state)
  );
  const apiSpecModalOpen = useSelector(selectApiSpecOpenState);

  useEffect(() => {
    if (
      selectedApp === constants.TESTCASE_GENERATION &&
      selectedConvoInputType?.title === "API specification"
    ) {
      const lastUserMessage =
        convoMessages?.at(-1)?.message_type === "user"
          ? convoMessages.at(-1)
          : convoMessages.at(-2);

      if (lastUserMessage) {
        dispatch(setAPISpecJsonData(lastUserMessage?.content));
      }
      try {
        const msgContentObject = JSON.parse(lastUserMessage?.content);
        if (msgContentObject) {
          const {
            api_endpoint,
            api_description,
            method,
            query_params,
            path_params,
            request_body_data,
            response,
          } = msgContentObject;
          api_endpoint && dispatch(setAPISpecURL(api_endpoint));
          api_description && dispatch(setAPISpecDescription(api_description));
          method && dispatch(setAPIspecMethod(method));

          if (query_params) {
            const query_params_data = createParamsTableData(query_params);
            dispatch(
              setTableData(constants.API_PARAMS.QUERY_PARAMS, query_params_data)
            );
          }

          if (path_params) {
            const path_params_data = createParamsTableData(path_params);
            dispatch(
              setTableData(constants.API_PARAMS.PATH_PARAMS, path_params_data)
            );
          }

          if (request_body_data) {
            const body_params_data = createParamsTableData(request_body_data);
            dispatch(
              setTableData(constants.API_PARAMS.BODY_PARAMS, body_params_data)
            );
          }

          if (response) {
            const response_params_data = createParamsTableData(response);
            dispatch(
              setTableData(
                constants.API_PARAMS.RESPONSE_DATA,
                response_params_data
              )
            );
          }
        }
      } catch (_) {
        _;
      }
    }
  }, [convoMessages, apiSpecModalOpen]);

  return (
    <>
      {convoMessages?.map((message, index) => {
        if (
          message?.message_type === "user" ||
          message?.message_type === "review"
        ) {
          return (
            <HChatComponent
              key={message?.message_id}
              prompt={message?.content}
              fileData={message?.file_data}
              timeAgo={
                message.updated_at ? calculateTimeAgo(message.updated_at) : ""
              }
              templates={message?.templates}
            />
          );
        } else {
          return (
            <BChatComponent
              improveOpt={
                selectedApp === constants.TESTCODE_GENERATION &&
                index === convoMessages?.length - 1
              }
              key={message?.message_id}
              message_id={message?.message_id}
              message_type={message?.message_type}
              content={message.content}
              testcase_data={message.test_cases}
              user_story_data={message.user_stories}
              fileData={message?.file_data}
              testcases_count={message.test_cases_count}
              extras={message?.extras}
              timeAgo={
                message.updated_at ? calculateTimeAgo(message.updated_at) : ""
              }
              tokenCount={message?.token_count}
              isLoading={false}
              LLMResponseInprocess={ToolkitInprocessConvIds?.includes(
                selectedConversation?.conversation_id
              )}
              rating={message?.rating}
              comment={message?.review_comment || message?.comment}
              time_to_finalize={message?.time_to_finalize}
              difficulty_level={message?.difficulty_level}
              convoMessagesLength={convoMessages?.length} // Passing convoMessages length
            />
          );
        }
      })}
      {!(selectedApp === constants.TESTCODE_GENERATION) &&
        selectSelectedAddedInprocessConvIds?.includes(
          selectedConversation?.conversation_id
        ) && <BChatComponent isLoading={true} />}
      {(constants.TASK_CREATED.includes(convoMessages.at(-1)?.task_status) ||
        taskLoading) && <BChatComponent isLoading={true} />}
    </>
  );
};

export default ChatComponent;
