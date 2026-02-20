import { actionFactory } from "../../libs/actionFactory";
import { LOAD_NEW_INTERVIEW_CONVO } from "../actiontypes";

export const loadNewInterviewConv = (
  convoDetails,
  callback,
  fileData = false,
) => {
  let reqBody = {
    llm_id: convoDetails.llm_id,
    jd_text: convoDetails.jd_text,
  };

  if (fileData) {
    reqBody.file_data = convoDetails.content;
  }

  if (convoDetails.jd_file) {
    reqBody.jd_file = convoDetails.jd_file;
  }

  return actionFactory({
    api: `post/api/interview/generate_questions/`,
    failureToast: true,
    actionBase: LOAD_NEW_INTERVIEW_CONVO,
    multipartReq: true,
    actionBody: {
      body: reqBody,
    },
    callback: callback,
  });
};
