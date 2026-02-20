import { actionFactory } from "../../libs/actionFactory";
import { LOAD_NEW_RESUME_CONVO } from "../actiontypes";

export const loadNewResumeConv = (convoDetails, callback, fileData = false) => {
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
    api: `post/api/resume/process/`,
    failureToast: true,
    actionBase: LOAD_NEW_RESUME_CONVO,
    multipartReq: true,
    actionBody: {
      body: reqBody,
    },
    callback: callback,
  });
};
