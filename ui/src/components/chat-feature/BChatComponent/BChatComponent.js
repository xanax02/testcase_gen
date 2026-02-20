import React, { useEffect, useMemo, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileArrowDown,
  faRotateRight,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { Skeleton, Button, Tooltip, Modal, ConfigProvider } from "antd";
import "./BChatComponent.scss";
import TestcaseTable from "../../common/TestcaseTable/TestcaseTable";
import bot from "../../../assets/bot.png";
import { useDispatch, useSelector } from "react-redux";
import {
  selectEmbedStatus,
  selectMessages,
  selectSelectedConversation,
  selectSelectedTestcaseMessageId,
  selectSelectedTestcasesIds,
} from "../../../store/selectors/chatSelectors";
import MarkDowns from "../../markDown/markDown";
import { useNavigate } from "react-router-dom";
import { routes } from "../../../constants/routes";
import {
  addToToolkitInprocess,
  getTestcasesFile,
  regenerateResponse,
  setSelectedMessageId,
  setSelectedTestcasesIds,
  setSelectedTestcases,
  fetchTestCaseData,
} from "../../../store/actions/chatActions";
import Spinner from "../../common/Spinner/Spinner";
import constants from "../../../constants";
import { submitRatingFeedback } from "../../../store/actions/testcodeActions";
import VideoPlayer from "../../chatbot-feature/VideoPlayer/VideoPlayer";

import {
  commonColumns,
  testcaseColumns,
  userStoryColumns,
  resumeRatingColumns,
  userStoryAppColumns,
} from "../../../constants/tableColumns";
import CustomFileComponent from "../../common/CustomFileComponent/CustomFileComponent";
import { selectSelectedApp } from "../../../store/selectors/appSelector";
import {
  selectcodeid,
  selectcodedisabled,
} from "../../../store/selectors/testcodeSelector";
import { renderCandidateDetails } from "../../../constants/candidateDetails";
import renderInterviewQuestions from "../../interview-feature/InterviewQuestions/InterviewQuestions";
import {
  regenerateTestcodeResponse,
  generateReview,
} from "../../../store/actions/testcodeActions";
import UserStoryTable from "../../common/userStoryTable/UserStoryTable";
import DummyComponent from "../../DummyComponent/DummyComponent";
import InfoTooltip from "../../common/InfoTooltip";
// CommonModal is no longer used
import {
  RatingModalContent,
  ReviewModalContent,
} from "../../common/Rating/Ratings";

const BChatComponent = (props) => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const [ratingValue, setRatingValue] = useState(5);
  const [timeToFinalize, setTimeToFinalize] = useState(120);
  const [difficultyLevel, setDifficultyLevel] = useState("easy");
  const [reviewComment, setReviewComment] = useState("");
  const [isViewReviewModalOpen, setIsViewReviewModalOpen] = useState(false);
  const selectedApp = useSelector(selectSelectedApp);
  const codeMessageId = useSelector(selectcodeid);
  const code_disable = useSelector(selectcodedisabled);
  const messages = useSelector(selectMessages);
  const pollingStatus = useSelector(selectEmbedStatus);

  // check if video data exists
  const is_video_data_exists = !!(
    props?.extras?.file_source_URIs && props?.extras?.timestamps
  );
  const chat_content = props?.content;

  //sources would be file sources or urls
  const sources = props?.extras?.sources || props?.extras?.source_urls;

  const searchLastUserMessage = useMemo(() => {
    for (let i = messages?.length - 1; i >= 0; i--) {
      if (messages[i]?.message_type === "user") return messages[i]?.message_id;
    }
  }, [messages]);

  const handleGenerateReview = (inputValue, autoReview) => {
    const payload = {
      codeMessageId: codeMessageId, // Replace with actual ID
      input: inputValue,
      teststepMessageId: searchLastUserMessage,
      autoReview,
    };

    dispatch(generateReview(payload));
  };

  const handleConfirm = () => {
    setIsModalOpen(false);
  };

  const handleRatingModalOpen = () => {
    setIsRatingModalOpen(true);
  };

  const handleRatingModalClose = () => {
    setIsRatingModalOpen(false);
  };

  const handleRatingSubmit = () => {
    dispatch(
      submitRatingFeedback(
        ratingValue,
        props.message_id,
        reviewComment,
        selectedApp,
        difficultyLevel,
        timeToFinalize
      )
    );

    // Reset all form fields
    setRatingValue(5);
    setReviewComment("");
    setTimeToFinalize(120); // Reset time selection
    setDifficultyLevel("easy"); // Reset difficulty selection
    setIsRatingModalOpen(false);
  };

  const handleViewReviewModalOpen = () => {
    setIsViewReviewModalOpen(true);
  };

  const handleViewReviewModalClose = () => {
    setIsViewReviewModalOpen(false);
  };
  const handleFileExportIconClick = () => {
    dispatch(
      getTestcasesFile(
        selectedConversation?.conversation_id,
        selectedTestcaseIds
      )
    );
    dispatch(setSelectedTestcasesIds(null));
    dispatch(
      setSelectedTestcases({
        selectedRowsData: null,
      })
    );
    dispatch(setSelectedMessageId(null));
  };

  const handleFetchTestCaseData = () => {
    // Assuming you have these values available in your component
    const messageId = selectedTestcaseMsgId; // or null if not needed
    const conversationId = selectedConversation?.conversation_id;
    const testCaseIds = selectedTestcaseIds; // Array of test case UUIDs

    // Dispatch the action with required parameters
    dispatch(
      fetchTestCaseData({
        message_id: messageId,
        conversation_id: conversationId,
        test_cases: testCaseIds,
      })
    );
    navigate(routes.TESTCODE_GENERATION.NEW_CHAT);
    // dispatch(setApp(constants.TESTCODE_GENERATION));

    // Reset selections if needed (same pattern as your example)
    dispatch(setSelectedTestcasesIds(null));
    dispatch(
      setSelectedTestcases({
        selectedRowsData: null,
      })
    );
    dispatch(setSelectedMessageId(null));
  };

  const dispatch = useDispatch();
  const containerRef = useRef();
  const selectedTestcaseMsgId = useSelector((state) =>
    selectSelectedTestcaseMessageId(state)
  );
  const selectedTestcaseIds = useSelector((state) =>
    selectSelectedTestcasesIds(state)
  );
  const selectedConversation = useSelector((state) =>
    selectSelectedConversation(state)
  );
  const convoMessages = useSelector(selectMessages);
  const generateCodeLoaderId = useSelector(
    (state) => state.chat.generate_code_loader_id
  );
  const userStoryColoumns = [...commonColumns, ...userStoryColumns];
  const userStoryAppTableColumns = [
    ...commonColumns,
    ...userStoryAppColumns,
    ...userStoryColumns,
  ];
  const testcasecolumns = [...commonColumns, ...testcaseColumns];
  const {
    improveOpt,
    isLoading,
    content,
    testcase_data,
    user_story_data,
    fileData,
    message_id,
    message_type,
    testcases_count,
    timeAgo,
    LLMResponseInprocess,
    tokenCount,
  } = props;

  const tableData = testcase_data?.map((item) => {
    return { ...item, key: item.id };
  });

  const userStoryTableData = useMemo(() => {
    return user_story_data?.map((item) => {
      return { ...item, key: item.id };
    });
  }, [user_story_data]);

  const handleRegenerateIconClick = () => {
    const currentMsg = convoMessages.find(
      (message) => message.message_id === message_id
    );

    const userMessageId = currentMsg.parent;

    dispatch(addToToolkitInprocess(selectedConversation?.conversation_id));

    if (selectedApp === constants.TESTCODE_GENERATION)
      dispatch(
        regenerateTestcodeResponse(
          selectedConversation?.conversation_id,
          userMessageId
        )
      );
    else
      dispatch(
        regenerateResponse(selectedConversation?.conversation_id, userMessageId)
      );
  };

  useEffect(() => {
    containerRef.current.scrollIntoView({
      behavior: "smooth",
      block: "end",
      inline: "nearest",
    });
  }, [isLoading]);

  return (
    <>
      <div className="response__container" ref={containerRef}>
        <div className="response__container--content">
          {isLoading ? (
            <div className="loading__body">
              <img src={bot} />
              <Skeleton
                paragraph={{ rows: 0 }}
                active
                className="loading__skeleton"
              />
            </div>
          ) : (
            <div className="response__body">
              <img src={bot} />
              {message_type === "code" ? (
                <MarkDowns content={content} />
              ) : fileData ? (
                <div className="response__body--div">
                  <div className="response__body--summary-div">
                    {content.split("\n").map((line, index) => (
                      <p key={index}>{line}</p>
                    ))}
                  </div>
                  {<CustomFileComponent b64fileData={fileData} />}
                </div>
              ) : (
                <div className="content__container">
                  {is_video_data_exists && (
                    <VideoPlayer video_data={props.extras} />
                  )}
                  {selectedApp === constants.TESTCASE_GENERATION ? (
                    <p>{content}</p>
                  ) : selectedApp === constants.RESUME_RATING ||
                    selectedApp === constants.INTERVIEW_QUESTION ? (
                    <div className="scrollable-box">
                      <pre>{content}</pre>
                    </div>
                  ) : (
                    <div>
                      <MarkDowns
                        content={chat_content}
                        selectedApp={constants.TESTCODE_GENERATION}
                      />
                      {sources && sources.length > 0 && (
                        <p className="content__container--sources">
                          Sources ({sources.length}):{" "}
                          {sources.map((source, index) => (
                            <span key={index}>
                              {source}
                              {index < sources.length - 1 ? ", " : ""}
                            </span>
                          ))}
                          <InfoTooltip content="The documents or URLs referenced by the AI to generate this response." />
                        </p>
                      )}

                      {selectedApp === constants.TESTCODE_GENERATION &&
                        improveOpt && (
                          <Button
                            className="improve__action--btn"
                            onClick={() => setIsModalOpen(true)}
                            disabled={
                              code_disable ||
                              isLoading ||
                              constants.TASK_CREATED.includes(pollingStatus)
                            } // Disable button when code_disabled is true
                          >
                            <div>
                              <FontAwesomeIcon
                                className="improve__action--icon"
                                icon={faRotateRight}
                              />
                              <span>Improve</span>
                            </div>
                            {/* <div>
                              {improveLoading && (
                                <span>
                                  <Spinner small={true} color={"#7453c8"} />
                                </span>
                              )}
                            </div> */}
                          </Button>
                        )}
                      {isModalOpen && (
                        <DummyComponent
                          open={isModalOpen}
                          setOpen={setIsModalOpen}
                          title="User Feedback"
                          handleConfirm={handleConfirm}
                          okText="Submit"
                          hideFooter={false}
                          handleGenerateReview={handleGenerateReview} // Pass the function
                        />
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
          {!isLoading &&
            userStoryTableData?.length > 0 &&
            message_type === "bot" && (
              <UserStoryTable
                columns={userStoryAppTableColumns}
                data={userStoryTableData}
              />
            )}

          {!isLoading && tableData?.length > 0 && message_type === "bot" && (
            <div className="response__data">
              {selectedApp !== constants.RESUME_RATING &&
                selectedApp !== constants.INTERVIEW_QUESTION && (
                  <div className="response__data--count" style={{ display: 'flex', alignItems: 'center' }}>
                    <p style={{ margin: 0 }}>
                      Selected{" "}
                      {selectedTestcaseMsgId === message_id
                        ? selectedTestcaseIds?.length || 0
                        : 0}{" "}
                      of {testcases_count} testcases
                    </p>
                    <InfoTooltip content="Select testcases from the table to export them or generate test code." />
                  </div>
                )}
              {selectedApp === constants.RESUME_RATING &&
                tableData.map((data, index) => (
                  <div key={index} className="candidate-section">
                    {renderCandidateDetails(data)}
                    {!data.error_file && (
                      <TestcaseTable
                        columns={resumeRatingColumns}
                        data={[data]}
                        showRowSelection={false}
                      />
                    )}
                    <hr className="candidate-divider" />
                  </div>
                ))}
              {selectedApp !== constants.RESUME_RATING &&
                selectedApp !== constants.INTERVIEW_QUESTION && (
                  <TestcaseTable
                    columns={
                      selectedConversation?.conversation_input_type_label ===
                      constants.appTileName.USER_STORY
                        ? userStoryColoumns
                        : testcasecolumns
                    }
                    data={tableData || []}
                    showRowSelection={true}
                  />
                )}
            </div>
          )}
          {!isLoading && (
            <div className="response__action">
              <p>{timeAgo}</p>
              <div className="response__action--icons">
                {generateCodeLoaderId === message_id && <Spinner small />}
                {message_type === "bot" &&
                  selectedApp !== constants.RESUME_RATING &&
                  selectedApp !== constants.INTERVIEW_QUESTION &&
                  selectedApp !== constants.USER_STORY_APP && (
                    <div className="icon-group">
                      {tokenCount && (
                        <span className="token-count" style={{ display: 'inline-flex', alignItems: 'center' }}>
                          {tokenCount} tokens
                          <InfoTooltip content="The total number of tokens (words/characters) generated in this response." />
                        </span>
                      )}
                      {selectedApp === constants.TESTCASE_GENERATION && (
                        <>
                          <Button
                            disabled={
                              !(
                                selectedTestcaseMsgId !== null &&
                                selectedTestcaseMsgId === message_id &&
                                !LLMResponseInprocess
                              )
                            }
                            className="export-button"
                            onClick={handleFetchTestCaseData}
                          >
                            Generate Testcode
                          </Button>
                          <FontAwesomeIcon
                            icon={faRotateRight}
                            className={
                              LLMResponseInprocess
                                ? "response__action--file-icon-disabled"
                                : "response__action--file-icon-isActive"
                            }
                            onClick={
                              LLMResponseInprocess
                                ? null
                                : handleRegenerateIconClick
                            }
                          />
                          <FontAwesomeIcon
                            icon={faFileArrowDown}
                            className={
                              selectedTestcaseMsgId !== null &&
                              selectedTestcaseMsgId === message_id
                                ? "response__action--file-icon-isActive"
                                : "response__action--file-icon-disabled"
                            }
                            onClick={
                              selectedTestcaseMsgId !== null &&
                              selectedTestcaseMsgId === message_id
                                ? handleFileExportIconClick
                                : undefined
                            }
                          />
                        </>
                      )}
                    </div>
                  )}
                {selectedApp === constants.INTERVIEW_QUESTION && (
                  <div>{renderInterviewQuestions(testcase_data)}</div>
                )}
                {(selectedApp === constants.TESTCODE_GENERATION ||
                  selectedApp === constants.TESTCASE_GENERATION) && (
                  <div className="rating-container">
                    {props?.rating ? (
                      <div
                        className="rating-display"
                        onClick={
                          // props?.comment ? handleViewReviewModalOpen : undefined
                          handleViewReviewModalOpen
                        }
                      >
                        <div className="rating-display-value">
                          <Tooltip title="Testcode rating">
                            <span className="rating-number">
                              {props?.rating}/10
                            </span>
                          </Tooltip>
                        </div>
                      </div>
                    ) : (
                      <Tooltip title="Rate this response">
                        <FontAwesomeIcon
                          icon={faStar}
                          className="rating-icon"
                          onClick={handleRatingModalOpen}
                        />
                      </Tooltip>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Rating Modal */}
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#7453C8",
          },
        }}
      >
        <Modal
          title="Rate this response"
          open={isRatingModalOpen}
          onOk={() => handleRatingSubmit()}
          onCancel={handleRatingModalClose}
          okText="Submit"
          centered
          destroyOnClose
          maskClosable={false}
        >
          <RatingModalContent
            ratingValue={ratingValue}
            setRatingValue={setRatingValue}
            reviewComment={reviewComment}
            setReviewComment={setReviewComment}
            timeToFinalize={timeToFinalize}
            setTimeToFinalize={setTimeToFinalize}
            difficultyLevel={difficultyLevel}
            setDifficultyLevel={setDifficultyLevel}
          />
        </Modal>
      </ConfigProvider>

      {/* View Review Modal */}
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#7453C8",
          },
        }}
      >
        <Modal
          title="Review"
          open={isViewReviewModalOpen}
          onOk={handleViewReviewModalClose}
          onCancel={handleViewReviewModalClose}
          okText="Close"
          centered
          destroyOnClose
          maskClosable={false}
          cancelButtonProps={{ style: { display: "none" } }}
        >
          <ReviewModalContent
            reviewComment={props?.comment}
            ratingValue={props?.rating}
            timeToFinalize={props?.time_to_finalize}
            difficultyLevel={props?.difficulty_level}
            selectedApp={selectedApp} // Add this
          />
        </Modal>
      </ConfigProvider>
    </>
  );
};

// Rating modal component

export default BChatComponent;