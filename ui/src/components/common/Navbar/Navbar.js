import { useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSquareMinus,
  faCheck,
  faXmark,
  faHouse,
  faPenToSquare,
} from "@fortawesome/free-solid-svg-icons";
import {
  selectConversations,
  selectIsUpdating,
  selectSelectedConversation,
  selectSwaggerConversations,
} from "../../../store/selectors/chatSelectors";
import { Input, Dropdown, Tooltip } from "antd";
import { useNavigate } from "react-router-dom";
import {
  deleteConversation,
  loadConversations,
  loadMessages,
  setConversations,
  setConvoSwitchLoading,
  setEmbedStatus,
  setIsNewChat,
  setIsUpdating,
  setRegenerateMsgId,
  setSelectedConversation,
  setUpdatedConvo,
  setUpdatedTitle,
  setUpdatedSwaggerTitle,
  setselectedConvoInputType,
  swaggerApiJson,
  swaggerApiEndpointJsonData,
  setFocusedSwaggerConversation,
  setNewSwaggerConversationValue,
  deleteSwaggerConversation,
} from "../../../store/actions/chatActions";
import Spinner from "../Spinner/Spinner";
import "./Navbar.scss";
import { CLOSEDRAWER } from "../../../store/actiontypes";
import { selectIsSidebarDisappeared } from "../../../store/selectors/drawerSelectors";
import DeleteConfimation from "../DeleteComfirmation/DeleteComfimation";
import CommonModal from "../CommonModal/CommonModal";
import constants from "../../../constants";

import {
  selectEnabledApps,
  selectSelectedApp,
} from "../../../store/selectors/appSelector";
import { setApp } from "../../../store/actions/appActions";
import { routes } from "../../../constants/routes";
import { selectFileUploading } from "../../../store/selectors/chatbotSelectors";
import ConversationItem from "../ConversationItem/ConversationItem";
import {
  setTestCodeSteps,
  setTestTemplateCode,
  setTestTemplateId,
  setTestTemplateSteps,
  setTestcodeTemplateNull,
} from "../../../store/actions/testcodeActions";
import { setAPISpecFirstRender } from "../../../store/actions/apiSpecAction";
import {
  fetchTemplateClearResults,
  loadProjectDetails,
  loadProjectList,
  updateUserProfile,
  userProfile,
  setProjectId,
} from "../../../store/actions/RagActions";
import {
  selectRagProjects as selectProjects,
  selectUserProfile,
  selectProjectId,
} from "../../../store/selectors/RagSelectors";
import Modal from "antd/lib/modal/Modal";
import { ConfigProvider } from "antd";
import { DownOutlined } from "@ant-design/icons";
import { UserDetailsSidebar } from "../UserDetails/UserDetailsSidebar";
import { UserDetails } from "../UserDetails/UserDetails";
import NavLinkComponent from "../Navlink/NavLinkComponent";
import { callToast } from "../Toast/toastHelper";
import BulkUploader from "../BulkUploader/BulkUploader";
import { appLogo } from "../../../libs/appNavbarUtil";

const links = [
  { path: "/settings/general", label: "General" },
  { path: "/settings/user-analytics", label: "User Analytics" },
  { path: "/settings/licenses", label: "Licenses" },
  {
    path: "/settings/artificial-intelligence",
    label: "Artificial Intelligence",
  },
];

const Navbar = () => {
  const selectedApp = useSelector(selectSelectedApp);
  const isUpdating = useSelector((state) => selectIsUpdating(state));
  const conversations = useSelector((state) => selectConversations(state));
  const selectedConversation = useSelector((state) =>
    selectSelectedConversation(state)
  );
  const isSidebarDisappeared = useSelector(selectIsSidebarDisappeared);
  const isFileUploading = useSelector(selectFileUploading);
  const swagger_conversations = useSelector((state) =>
    selectSwaggerConversations(state)
  );

  const projects = useSelector(selectProjects);
  const userProfileId = useSelector(selectUserProfile);
  const enabledApps = useSelector(selectEnabledApps);
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const inputFieldRef = useRef();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const selectedProjectId = useSelector(selectProjectId);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const isSettingsPage = location.hash.includes("/settings");
  const [tempSelectedProject, setTempSelectedProject] = useState(null);

  // useEffect(() => {
  //   if (
  //     selectedApp === constants.TESTCODE_GENERATION ||
  //     selectedApp === constants.TESTCASE_GENERATION ||
  //     pageRefreshed
  //   ) {
  //     dispatch(userProfile());
  //     dispatch(setProjectId(userProfileId?.current_project));
  //     dispatch(loadProjectList({ isMyProjectsPage: true }));
  //     setPageRefreshed(false);
  //   }
  // }, [pageRefreshed]);
  // useEffect(() => {
  //   console.log("Inside Navbar");
  //   if (selectedApp === constants.TESTCODE_GENERATION) {
  //     dispatch(loadTasks());
  //   }
  // }, [selectedConversation]);

  const handleNewChat = () => {
    dispatch(setSelectedConversation(null));
    dispatch(loadMessages(null));
    dispatch(setIsNewChat(true));
    dispatch(setEmbedStatus(false));
    dispatch(setFocusedSwaggerConversation(null));
    dispatch(swaggerApiJson(false));
    dispatch(swaggerApiEndpointJsonData(false));

    if (selectedApp) navigate(routes[selectedApp]?.NEW_CHAT);
    else navigate(routes.ROOT);

    dispatch({ type: CLOSEDRAWER });
    dispatch(setConvoSwitchLoading(false));
    if (selectedApp === constants.CHATBOT) {
      dispatch(setselectedConvoInputType(null));
    }
    if (selectedApp === constants.TESTCODE_GENERATION) {
      dispatch(setTestCodeSteps(null));
      dispatch(setTestcodeTemplateNull());
      dispatch(setTestTemplateCode(null));
      dispatch(setTestTemplateSteps(null));
      dispatch(setTestTemplateId(null));
      dispatch(fetchTemplateClearResults());
    }
    dispatch(setRegenerateMsgId(null));
  };

  const handleAddSwagger = () => {
    dispatch(setNewSwaggerConversationValue(true));
    dispatch(setSelectedConversation(null));
    dispatch(loadMessages(null));
    dispatch(setIsNewChat(true));
    dispatch(setEmbedStatus(false));
    dispatch(swaggerApiJson(false));
    dispatch(swaggerApiEndpointJsonData(false));
    dispatch(setFocusedSwaggerConversation(null));

    if (selectedApp) navigate(routes[selectedApp]?.NEW_SWAGGER_CHAT);
    else navigate(routes.ROOT);
  };

  const handleSidebarMinimize = () => {
    dispatch({ type: CLOSEDRAWER });
  };

  const updateTitle = (conv) => {
    if (
      inputFieldRef.current?.input?.value?.length > 0 &&
      inputFieldRef.current?.input?.value !== selectedConversation.title
    ) {
      if (conv?.swagger_url) {
        dispatch(
          setUpdatedSwaggerTitle(
            conv,
            inputFieldRef.current.input.value,
            selectedProjectId
          )
        );
      } else {
        dispatch(
          setUpdatedTitle(
            conv,
            inputFieldRef.current.input.value,
            selectedProjectId
          )
        );
      }
      dispatch(setUpdatedConvo(conv));
    } else dispatch(setIsUpdating(null));
  };

  const handleKeyPress = (event, conv) => {
    if (event.key === "Escape") {
      dispatch(setIsUpdating(null));
    }
    if (event.key === "Enter") {
      updateTitle(conv);
    }
  };

  // useEffect(() => {
  //   dispatch(userProfile());
  // }, []);

  // useEffect(() => {
  //   if (userProfileId && (!conversations || !swagger_conversations)) {
  //     if (!conversations && selectedApp) {
  //       if (
  //         selectedApp === constants.USER_STORY_APP ||
  //         selectedApp === constants.CHATBOT ||
  //         selectedApp === constants.INTERVIEW_QUESTION ||
  //         selectedApp === constants.RESUME_RATING
  //       ) {
  //         dispatch(loadConversations());
  //       } else {
  //         dispatch(
  //           loadConversations(
  //             userProfileId.user,
  //             userProfileId?.current_project
  //           )
  //         );
  //       }
  //     }

  //     if (!swagger_conversations) {
  //       dispatch(
  //         loadSwaggerConversations(
  //           userProfileId.user,
  //           userProfileId.current_project
  //         )
  //       );
  //     }
  //   }
  // }, [userProfileId]);

  // useEffect(() => {
  //   if (userProfileId?.id && selectedProjectId) {
  //     if (selectedApp !== null) {
  //       if (
  //         selectedApp === constants.USER_STORY_APP ||
  //         selectedApp === constants.CHATBOT ||
  //         selectedApp === constants.INTERVIEW_QUESTION ||
  //         selectedApp === constants.RESUME_RATING
  //       ) {
  //         dispatch(loadConversations());
  //       } else {
  //         // dispatch(loadConversations());
  //         dispatch(loadConversations(userProfileId.id, selectedProjectId));
  //         dispatch(
  //           loadSwaggerConversations(userProfileId?.user, selectedProjectId)
  //         );
  //       }
  //     }
  //   }
  // }, [userProfileId?.id, selectedProjectId, dispatch]);

  // Clear conversations when project changes
  // useEffect(() => {
  //   return () => {
  //     dispatch(setConversations(null));
  //     dispatch(setSwaggerConversations(null));
  //   };
  // }, [selectedProjectId, dispatch]);

  // useEffect(() => {
  //   if (isUpdating) {
  //     inputFieldRef?.current?.focus();
  //   }
  // }, [isUpdating]);

  // useEffect(() => {
  //   const url_path = location.hash;
  //   const urlSelectedApp = url_path.split("/")[1];
  //   if (urlSelectedApp === "cb") dispatch(setApp(constants.CHATBOT));
  //   else if (
  //     urlSelectedApp === "chat" ||
  //     urlSelectedApp === "swagger-apispecification"
  //   ) {
  //     dispatch(setApp(constants.TESTCASE_GENERATION));
  //   } else if (urlSelectedApp === "tc") {
  //     dispatch(setApp(constants.TESTCODE_GENERATION));
  //   } else if (urlSelectedApp === "resume") {
  //     dispatch(setApp(constants.RESUME_RATING));
  //   } else if (urlSelectedApp === "interview") {
  //     dispatch(setApp(constants.INTERVIEW_QUESTION));
  //   } else if (urlSelectedApp === "us")
  //     dispatch(setApp(constants.USER_STORY_APP));
  // }, [location.hash]);

//   useEffect(() => {
//     console.log("useEffect 1")
//     if (!conversations || conversations?.length == 0 || isConversationsLoading)
//       return;

//     const url_path = location.hash;
//     const inUrlConversationId = url_path.substring(
//       url_path.lastIndexOf("/") + 1
//     );
//     if (url_path.startsWith("#/swagger-apispecification")) return;
//     if (
//       !_.endsWith(window.location.hash, `#${routes[selectedApp]?.NEW_CHAT}`)
//     ) {
//       const allConversations = Object.values(conversations || {}).flat();
// const selectedUrlConversation = allConversations.find(
//   (conv) => conv.conversation_id === inUrlConversationId
// );
//       if (selectedUrlConversation) {
//         dispatch(setSelectedConversation(selectedUrlConversation));
//       } else {
//         if (
//           conversations &&
//           !selectedUrlConversation &&
//           !isSwithing &&
//           selectedApp !== constants.RESUME_RATING &&
//           selectedApp !== constants.INTERVIEW_QUESTION
//         ) {
//           dispatch(setMessages(null));
//           dispatch(setSelectedConversation(null));
//           dispatch(setIsNewChat(true));
//           {
//             selectedApp &&
//               navigate(routes[selectedApp]?.NEW_CHAT, { replace: true });
//           }
//         }
//       }
//     } else {
//       dispatch(setIsNewChat(true));
//       dispatch(setMessages(null));
//       dispatch(setSelectedConversation(null));
//     }
//   }, [conversations, isConversationsLoading]);

  // useEffect(() => {
  //   console.log("useEffect 2")
  //   if (!swagger_conversations) return;

  //   const url_path = location.hash;
  //   const inUrlConversationId = url_path.substring(
  //     url_path.lastIndexOf("/") + 1
  //   );
  //   if (
  //     url_path.startsWith("#/chat") ||
  //     url_path.startsWith("#/cb") ||
  //     url_path.startsWith("#/resume") ||
  //     url_path.startsWith("#/interview") ||
  //     url_path.startsWith("#/tc") ||
  //     url_path.startsWith("#/us")
  //   ) {
  //     return;
  //   }
  //   if (
  //     !_.endsWith(
  //       window.location.hash,
  //       `#${routes[selectedApp]?.NEW_SWAGGER_CHAT}`
  //     )
  //   ) {
  //     const selectedUrlConversation = swagger_conversations?.find(
  //       (conv) => conv.conversation_id === inUrlConversationId
  //     );
  //     if (selectedUrlConversation) {
  //       dispatch(setFocusedSwaggerConversation(selectedUrlConversation));
  //       dispatch(setSelectedConversation(selectedUrlConversation));
  //       dispatch(setNewSwaggerConversationValue(false));

  //       const fixedLLm = llmMenuItems?.find(
  //         (inst) => inst.id === selectedUrlConversation.llm
  //       );
  //       dispatch(setSelectedLLM(fixedLLm));
  //       dispatch(setSwaggerUrl(selectedUrlConversation?.swagger_url));
  //     } else {
  //       dispatch(setSelectedConversation(null));
  //       dispatch(setNewSwaggerConversationValue(true));
  //       {
  //         selectedApp &&
  //           navigate(routes[selectedApp]?.NEW_SWAGGER_CHAT, { replace: true });
  //       }
  //     }
  //   } else {
  //     dispatch(setSelectedConversation(null));
  //     dispatch(setNewSwaggerConversationValue(true));
  //   }
  // }, [swagger_conversations]);

  const handleAppSelection = () => {
    if (!isFileUploading && Object.keys(enabledApps)?.length > 1) {
      dispatch(setApp(null));
      dispatch(setConversations(null));
      dispatch(setConvoSwitchLoading(false));
      navigate(routes.ROOT);
    }
    dispatch({ type: CLOSEDRAWER });
    dispatch(setAPISpecFirstRender(true));
  };

  const handleConfirm = () => {
    if (selectedConversation?.swagger_url) {
      dispatch(
        deleteSwaggerConversation(selectedConversation?.conversation_id)
      );
    } else {
      dispatch(deleteConversation(selectedConversation?.conversation_id));
    }
    setOpen(false);
  };

  const formatAppName = (appName) => {
    if (!appName) return "";
    return appName
      .toLowerCase()
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const handleProjectList = async () => {
    try {
      await dispatch(loadProjectList({ isMyProjectsPage: true }));
      dispatch(userProfile());
    } catch (error) {
      callToast(
        {
          title: constants.ERROR,
          description: error,
        },
        constants.ERROR_TOAST
      );
    }
  };

  const handleProjectModal = () => {
    setIsModalOpen(true);
  };

  const items =
    projects.length > 0
      ? projects.map((project) => ({
        key: project.id,
        label: project.project_name,
        onClick: () => setTempSelectedProject(project), // Store entire project object
      }))
      : [{ key: "no-projects", label: "No Projects Available" }];

  const handleProjectModalOk = () => {
    if (tempSelectedProject) {
      const projectId = tempSelectedProject.id;
      dispatch(setProjectId(projectId));
      dispatch(updateUserProfile(userProfileId?.id, projectId));
      dispatch(userProfile());
      dispatch(loadProjectDetails(projectId));
      dispatch(loadConversations(userProfileId?.id, projectId));

      setIsModalOpen(false);
    }
  };

  const handleModalCancel = () => {
    setIsModalOpen(false);
    setTempSelectedProject(null);
  };

  // useEffect(() => {
  //   console.log("useEffect 1")
  //   const currentProject = userProfileId?.current_project;
  //   if (
  //     selectedProjectId &&
  //     currentProject &&
  //     currentProject !== selectedProjectId
  //   ) {
  //     dispatch(userProfile());
  //   }
  // }, [selectedProjectId]);

  // useEffect(() => {
  //   console.log("useEffect 2")
  //   if (projects.length > 0 && !selectedProjectId) {
  //     if (userProfileId?.current_project) {
  //       dispatch(setProjectId(userProfileId.current_project));
  //     }
  //   }
  // }, [projects, userProfileId]);

  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId
  );


  const handleModalHeight = () => {
    return isDropdownOpen ? "auto" : "auto";
  };

  const getDisplayProjectName = () => {
    if (tempSelectedProject) {
      return tempSelectedProject.project_name;
    }
    if (selectedProject) {
      return selectedProject.project_name;
    }
    return "Select Project";
  };

  return (
    <>
      <CommonModal
        childComp={DeleteConfimation}
        open={open}
        setOpen={setOpen}
        title={"Delete Chat"}
        handleConfirm={handleConfirm}
        okText={"Delete"}
      />
      <div className="sidebar__container">
        <div className="sidebar-header__container">
          <div className="sidebar__header">
            <div className="header__app_name">
              {!isSidebarDisappeared && appLogo(selectedApp, enabledApps)}
              {selectedApp && <span>{formatAppName(selectedApp)}</span>}
              {!selectedApp && <UserDetails />}
            </div>

            <div className="header__user--settings">
              {selectedApp && (
                <Tooltip title="New Testcode">
                  <FontAwesomeIcon
                    icon={faPenToSquare}
                    className="settings--icon"
                    onClick={handleNewChat}
                  />
                </Tooltip>
              )}
              {selectedApp && selectedApp === constants.TESTCODE_GENERATION && (
                <BulkUploader />
              )}
              <FontAwesomeIcon
                icon={faHouse}
                className="settings--icon"
                onClick={handleAppSelection}
              />
              {isSidebarDisappeared && (
                <FontAwesomeIcon
                  icon={faSquareMinus}
                  className="settings--icon"
                  onClick={handleSidebarMinimize}
                />
              )}
            </div>
          </div>

          {(selectedApp === constants.TESTCODE_GENERATION ||
            selectedApp === constants.TESTCASE_GENERATION) && (
              <ConfigProvider
                theme={{
                  token: {
                    colorPrimary: "#7453C8",
                    // colorPrimary: "#000000",
                  },
                }}
              >
                <div>
                  <div className="project__container-div">
                    <Modal
                      title="Projects"
                      centered
                      open={isModalOpen}
                      onCancel={handleModalCancel}
                      className="project-modal"
                      onOk={handleProjectModalOk}
                      okText="Select"
                      styles={{
                        height: handleModalHeight(),
                        overflow: "hidden",
                        transition: "height 0.3s ease",
                        width: "100%",
                      }}
                    >
                      <p
                        style={{
                          marginBottom: "10px",
                          textAlign: "center",
                          color: "#555",
                        }}
                      >
                        Please Select a Project, this project will be used to
                        fetch the templates.
                      </p>

                      <Dropdown
                        menu={{
                          items,
                        }}
                        trigger={["click"]}
                        onOpenChange={(open) => {
                          setIsDropdownOpen(open);
                          if (open) handleProjectList();
                        }}
                        dropdownRender={(menu) => (
                          <div className="drop-down-render">{menu}</div>
                        )}
                        style={{ width: "100%" }}
                      >
                        <p
                          className="modal__button__container"
                          style={{
                            marginBottom: "10px",
                            cursor: "pointer",
                            width: "28rem",
                            display: "flex",
                            justifyContent: "space-between",
                          }}
                        >
                          {/* Changed this line to use getDisplayProjectName() */}
                          {getDisplayProjectName()}
                          <DownOutlined style={{ float: "right" }} />
                        </p>
                      </Dropdown>
                    </Modal>

                    <p className="button__container" onClick={handleProjectModal}>
                      {getDisplayProjectName()}
                    </p>
                  </div>
                </div>
              </ConfigProvider>
            )}

          {selectedApp === "TESTCASE_GENERATION" && (
            <div className="button__container" onClick={handleAddSwagger}>
              {constants.SWAGGER_CONSTANTS.add_swagger_button}
            </div>
          )}

          {selectedApp === null && isSettingsPage && (
            <NavLinkComponent links={links} />
          )}

          {selectedApp && (
            <div className="chat-history__main">
              <div className="chat-history__container">
                {/* Swagger Chat History */}
                {selectedApp === "TESTCASE_GENERATION" &&
                  swagger_conversations &&
                  Array.isArray(swagger_conversations) &&
                  swagger_conversations.length > 0 && (
                    <p className="chat-history__heading">
                      {constants.SWAGGER_CONSTANTS.swagger_chat_placeholder}
                    </p>
                  )}
                {selectedApp === "TESTCASE_GENERATION" &&
                  (!swagger_conversations || !userProfileId?.id ? (
                    selectedApp === undefined ? (
                      <Spinner text="Loading app..." />
                    ) : selectedApp ? (
                      <div className="chat-history__spinner">
                        {selectedApp !== constants.RESUME_RATING &&
                          selectedApp !== constants.INTERVIEW_QUESTION && (
                            <Spinner text="Loading chats" />
                          )}
                      </div>
                    ) : (
                      <Spinner text="Loading chats" />
                    )
                  ) : (
                    swagger_conversations.length > 0 &&
                    selectedApp !== constants.RESUME_RATING &&
                    selectedApp !== constants.INTERVIEW_QUESTION && (
                      <div className="chat-history--items">
                        {swagger_conversations?.map((conv) =>
                          isUpdating?.conversation_id !==
                            conv.conversation_id ? (
                            <ConversationItem
                              key={conv.conversation_id}
                              selectedApp={selectedApp}
                              selectedConversation={selectedConversation}
                              setOpen={setOpen}
                              conversation={conv}
                              swaggerConv={true}
                            />
                          ) : (
                            <div
                              className="edit__container"
                              key={conv.conversation_id}
                            >
                              <>
                                <Input
                                  className="edit__input"
                                  defaultValue={isUpdating?.title}
                                  onKeyDown={(event) =>
                                    handleKeyPress(event, conv)
                                  }
                                  onBlur={() => {
                                    dispatch(setIsUpdating(null));
                                  }}
                                  ref={inputFieldRef}
                                />
                                <div className="edit__input--action">
                                  <FontAwesomeIcon
                                    id="check_button"
                                    icon={faCheck}
                                    className="input__action--icon icon__check"
                                    onMouseDown={(event) => {
                                      event.stopPropagation();
                                      updateTitle(conv);
                                    }}
                                  />
                                  <FontAwesomeIcon
                                    icon={faXmark}
                                    className="input__action--icon"
                                  />
                                </div>
                              </>
                            </div>
                          )
                        )}
                      </div>
                    )
                  ))}

                {/* Chat History */}

                {selectedApp !== constants.RESUME_RATING &&
                  selectedApp !== constants.INTERVIEW_QUESTION && (
                    <p className="chat-history__heading">Chats</p>
                  )}

                {!conversations || !userProfileId || !userProfileId.id ? (
                  selectedApp ? (
                    <div className="chat-history__spinner">
                      {selectedApp !== constants.RESUME_RATING &&
                        selectedApp !== constants.INTERVIEW_QUESTION && (
                          <Spinner text="Loading chats" />
                        )}
                    </div>
                  ) : (
                    []
                  )
                ) : conversations.length > 0 &&
                  selectedApp !== constants.RESUME_RATING &&
                  selectedApp !== constants.INTERVIEW_QUESTION ? (
                  <div className="chat-history--items">
                    {conversations?.map((conv) =>
                      isUpdating?.conversation_id !== conv.conversation_id ? (
                        <ConversationItem
                          key={conv.conversation_id}
                          selectedApp={selectedApp}
                          selectedConversation={selectedConversation}
                          setOpen={setOpen}
                          conversation={conv}
                        />
                      ) : (
                        <div
                          className="edit__container"
                          key={conv.conversation_id}
                        >
                          <>
                            <Input
                              className="edit__input"
                              defaultValue={isUpdating?.title}
                              onKeyDown={(event) => handleKeyPress(event, conv)}
                              onBlur={() => {
                                dispatch(setIsUpdating(null));
                              }}
                              ref={inputFieldRef}
                            />
                            <div className="edit__input--action">
                              <FontAwesomeIcon
                                id="check_button"
                                icon={faCheck}
                                className="input__action--icon icon__check"
                                onMouseDown={(event) => {
                                  event.stopPropagation();
                                  updateTitle(conv);
                                }}
                              />
                              <FontAwesomeIcon
                                icon={faXmark}
                                className="input__action--icon"
                              />
                            </div>
                          </>
                        </div>
                      )
                    )}
                  </div>
                ) : (
                  selectedApp !== constants.RESUME_RATING &&
                  selectedApp !== constants.INTERVIEW_QUESTION && (
                    <div className="chat-history__container">
                      <div className="chat-history__no-chat">
                        <p>No Chats</p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          )}
        </div>
        {selectedApp && <UserDetailsSidebar />}
      </div>
    </>
  );
};

export default Navbar;