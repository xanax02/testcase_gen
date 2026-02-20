import { useRef, useState, useEffect } from "react";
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
} from "../../store/selectors/chatSelectors";
import { Input, Dropdown, Tooltip, Modal, ConfigProvider } from "antd";
import {
  deleteConversation,
  loadConversations,
  loadSwaggerConversations,
  setIsUpdating,
  setUpdatedTitle,
  setUpdatedSwaggerTitle,
  deleteSwaggerConversation,
} from "../../store/actions/chatActions";
import Spinner from "../common/Spinner/Spinner";
import "../common/Navbar/Navbar.scss";
import { selectIsSidebarDisappeared } from "../../store/selectors/drawerSelectors";
import DeleteConfimation from "../common/DeleteComfirmation/DeleteComfimation";
import CommonModal from "../common/CommonModal/CommonModal";
import constants from "../../constants";
import { selectEnabledApps } from "../../store/selectors/appSelector";
import { selectFileUploading } from "../../store/selectors/chatbotSelectors";
import ConversationItem from "../common/ConversationItem/ConversationItem";
import {
  selectRagProjects as selectProjects,
  selectUserProfile,
  selectProjectId,
} from "../../store/selectors/RagSelectors";
import {
  loadProjectDetails,
  loadProjectList,
  updateUserProfile,
  userProfile,
  setProjectId,
} from "../../store/actions/RagActions";
import { DownOutlined } from "@ant-design/icons";
import { UserDetailsSidebar } from "../common/UserDetails/UserDetailsSidebar";
import { appLogo } from "../../libs/appNavbarUtil";
import {
  useCommonSidebarActions,
  formatAppName,
} from "../../libs/sidebarUtils";
import { callToast } from "../common/Toast/toastHelper";
import useMutate from "../../hooks/useMutate";
import useGetConvDataFromUrl from "../../hooks/useGetConvDataFromUrl";

const TestcaseGenerationSidebar = () => {
  const mutateTestcaseTitle = useMutate(setUpdatedTitle);
  const mutateSwaggerTitle = useMutate(setUpdatedSwaggerTitle);

  const getConvDataFromUrl = useGetConvDataFromUrl(
    constants.TESTCASE_GENERATION
  );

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
  const selectedProjectId = useSelector(selectProjectId);

  const [open, setOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tempSelectedProject, setTempSelectedProject] = useState(null);
  const dispatch = useDispatch();
  const inputFieldRef = useRef();

  const {
    handleNewChat,
    handleAddSwagger,
    handleSidebarMinimize,
    handleAppSelection,
  } = useCommonSidebarActions();

  // Load user profile and projects
  useEffect(() => {
    dispatch(userProfile());
  }, []);

  useEffect(() => {
    if (
      (conversations &&
        Array.isArray(conversations) &&
        conversations?.length > 0) ||
      swagger_conversations?.length > 0
    ) {
      getConvDataFromUrl(constants.TESTCASE_GENERATION);
    } else if (
      (conversations &&
        typeof conversations === "object" &&
        Object.entries(conversations).length > 0) ||
      swagger_conversations?.length > 0
    ) {
      getConvDataFromUrl(constants.TESTCASE_GENERATION);
    }
  }, [conversations, swagger_conversations]);

  // Load conversations when profile is available
  useEffect(() => {
    dispatch(setProjectId(userProfileId?.current_project));
    dispatch(loadProjectList({ isMyProjectsPage: true }));
    if (userProfileId && (!conversations || !swagger_conversations)) {
      if (!conversations) {
        dispatch(
          loadConversations(userProfileId.user, userProfileId?.current_project)
        );
      }
      if (!swagger_conversations) {
        dispatch(
          loadSwaggerConversations(
            userProfileId.user,
            userProfileId.current_project
          )
        );
      }
    }
  }, [userProfileId]);

  // Load conversations when project changes
  useEffect(() => {
    if (userProfileId?.id && selectedProjectId) {
      dispatch(loadConversations(userProfileId.id, selectedProjectId));
      dispatch(
        loadSwaggerConversations(userProfileId?.user, selectedProjectId)
      );
    }
  }, [userProfileId, selectedProjectId, dispatch]);

  //delete conversation
  const handleDeleteConfirm = () => {
    if (selectedConversation?.swagger_url) {
      dispatch(
        deleteSwaggerConversation(selectedConversation?.conversation_id)
      );
    } else {
      dispatch(deleteConversation(selectedConversation?.conversation_id));
    }
    setOpen(false);
  };

  //update conversation title
  const handleTitleUpdate = (conv) => {
    if (conv?.swagger_url) {
      mutateSwaggerTitle(
        conv,
        inputFieldRef.current?.input?.value,
        selectedProjectId
      );
    } else {
      mutateTestcaseTitle(
        conv,
        inputFieldRef.current?.input?.value,
        selectedProjectId
      );
    }
    dispatch(setIsUpdating(null));
  };

  //update conversation title on keypress
  const handleTitleKeyPress = (event, conv) => {
    if (event.key === "Escape") {
      dispatch(setIsUpdating(null));
    }
    if (event.key === "Enter") {
      handleTitleUpdate(conv);
    }
  };

  //handle project list
  const handleProjectList = () => {
    try {
      dispatch(loadProjectList({ isMyProjectsPage: true }));
      // dispatch(userProfile());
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
          onClick: () => setTempSelectedProject(project),
        }))
      : [{ key: "no-projects", label: "No Projects Available" }];

  const handleProjectModalOk = () => {
    if (tempSelectedProject) {
      const projectId = tempSelectedProject.id;
      dispatch(setProjectId(projectId));
      dispatch(updateUserProfile(userProfileId?.id, projectId));
      dispatch(loadProjectDetails(projectId));
      setIsModalOpen(false);
    }
  };

  const handleModalCancel = () => {
    setIsModalOpen(false);
    setTempSelectedProject(null);
  };

  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId
  );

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
        handleConfirm={handleDeleteConfirm}
        okText={"Delete"}
      />

      <div className="sidebar__container">
        <div className="sidebar-header__container">
          <div className="sidebar__header">
            <div className="header__app_name">
              {!isSidebarDisappeared &&
                appLogo(constants.TESTCASE_GENERATION, enabledApps)}
              <span>{formatAppName(constants.TESTCASE_GENERATION)}</span>
              {/* {!selectedApp && <UserDetails />} */}
            </div>

            <div className="header__user--settings">
              <Tooltip title="New Testcase">
                <FontAwesomeIcon
                  icon={faPenToSquare}
                  className="settings--icon"
                  onClick={() => handleNewChat(constants.TESTCASE_GENERATION)}
                />
              </Tooltip>

              <FontAwesomeIcon
                icon={faHouse}
                className="settings--icon"
                onClick={() => handleAppSelection(enabledApps, isFileUploading)}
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

          {/* Project Selection */}
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: "#7453C8",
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
                >
                  <p
                    style={{
                      marginBottom: "10px",
                      textAlign: "center",
                      color: "#555",
                    }}
                  >
                    Please Select a Project, this project will be used to fetch
                    the templates.
                  </p>

                  <Dropdown
                    menu={{ items }}
                    trigger={["click"]}
                    onOpenChange={(open) => {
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

          {/* Add Swagger Button */}
          <div
            className="button__container"
            onClick={() => handleAddSwagger(constants.TESTCASE_GENERATION)}
          >
            {constants.SWAGGER_CONSTANTS.add_swagger_button}
          </div>

          <div className="chat-history__main">
            <div className="chat-history__container">
              {/* Swagger Chat History */}
              {swagger_conversations &&
                Array.isArray(swagger_conversations) &&
                swagger_conversations.length > 0 && (
                  <p className="chat-history__heading">
                    {constants.SWAGGER_CONSTANTS.swagger_chat_placeholder}
                  </p>
                )}

              {!swagger_conversations || !userProfileId?.id ? (
                <div className="chat-history__spinner">
                  <Spinner text="Loading chats" />
                </div>
              ) : (
                swagger_conversations.length > 0 && (
                  <div className="chat-history--items">
                    {swagger_conversations?.map((conv) =>
                      isUpdating?.conversation_id !== conv.conversation_id ? (
                        <ConversationItem
                          key={conv.conversation_id}
                          selectedApp={constants.TESTCASE_GENERATION}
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
                          <Input
                            className="edit__input"
                            defaultValue={isUpdating?.title}
                            onKeyDown={(event) =>
                              handleTitleKeyPress(event, conv)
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
                                handleTitleUpdate(conv);
                              }}
                            />
                            <FontAwesomeIcon
                              icon={faXmark}
                              className="input__action--icon"
                            />
                          </div>
                        </div>
                      )
                    )}
                  </div>
                )
              )}

              {/* Regular Chat History */}
              {/* Regular Chat History */}
              <p className="chat-history__heading">Chats</p>

              {!conversations || !userProfileId?.id ? (
                <div className="chat-history__spinner">
                  <Spinner text="Loading chats" />
                </div>
              ) : (
                (() => {
                  // If conversations is an object (grouped by username)
                  if (
                    typeof conversations === "object" &&
                    conversations !== null &&
                    !Array.isArray(conversations)
                  ) {
                    const hasChats = Object.values(conversations).some(
                      (arr) => arr.length > 0
                    );

                    return hasChats ? (
                      // Render grouped by username
                      Object.entries(conversations).map(
                        ([username, userConversations]) =>
                          userConversations.length > 0 && (
                            <div key={username} className="user-chat-group">
                              <p className="chat-history__username">
                                {username}
                              </p>
                              <div className="chat-history--items">
                                {userConversations.map((conv) =>
                                  isUpdating?.conversation_id !==
                                  conv.conversation_id ? (
                                    <ConversationItem
                                      key={conv.conversation_id}
                                      selectedApp={
                                        constants.TESTCASE_GENERATION
                                      }
                                      selectedConversation={
                                        selectedConversation
                                      }
                                      setOpen={setOpen}
                                      conversation={conv}
                                    />
                                  ) : (
                                    <div
                                      className="edit__container"
                                      key={conv.conversation_id}
                                    >
                                      <Input
                                        className="edit__input"
                                        defaultValue={isUpdating?.title}
                                        onKeyDown={(e) =>
                                          handleTitleKeyPress(e, conv)
                                        }
                                        onBlur={() =>
                                          dispatch(setIsUpdating(null))
                                        }
                                        ref={inputFieldRef}
                                      />
                                      <div className="edit__input--action">
                                        <FontAwesomeIcon
                                          icon={faCheck}
                                          className="input__action--icon icon__check"
                                          onMouseDown={(e) => {
                                            e.stopPropagation();
                                            handleTitleUpdate(conv);
                                          }}
                                        />
                                        <FontAwesomeIcon
                                          icon={faXmark}
                                          className="input__action--icon"
                                        />
                                      </div>
                                    </div>
                                  )
                                )}
                              </div>
                            </div>
                          )
                      )
                    ) : (
                      <div className="chat-history__no-chat">
                        <p>No Chats</p>
                      </div>
                    );
                  }
                  // If conversations is already an array (flat structure)
                  else if (Array.isArray(conversations)) {
                    return conversations.length > 0 ? (
                      <div className="chat-history--items">
                        {conversations.map((conv) =>
                          isUpdating?.conversation_id !==
                          conv.conversation_id ? (
                            <ConversationItem
                              key={conv.conversation_id}
                              selectedApp={constants.TESTCASE_GENERATION}
                              selectedConversation={selectedConversation}
                              setOpen={setOpen}
                              conversation={conv}
                            />
                          ) : (
                            <div
                              className="edit__container"
                              key={conv.conversation_id}
                            >
                              <Input
                                className="edit__input"
                                defaultValue={isUpdating?.title}
                                onKeyDown={(e) => handleTitleKeyPress(e, conv)}
                                onBlur={() => dispatch(setIsUpdating(null))}
                                ref={inputFieldRef}
                              />
                              <div className="edit__input--action">
                                <FontAwesomeIcon
                                  icon={faCheck}
                                  className="input__action--icon icon__check"
                                  onMouseDown={(e) => {
                                    e.stopPropagation();
                                    handleTitleUpdate(conv);
                                  }}
                                />
                                <FontAwesomeIcon
                                  icon={faXmark}
                                  className="input__action--icon"
                                />
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    ) : (
                      <div className="chat-history__no-chat">
                        <p>No Chats</p>
                      </div>
                    );
                  }
                  // Fallback if data format is unexpected
                  return (
                    <div className="chat-history__no-chat">
                      <p>No chats available</p>
                    </div>
                  );
                })()
              )}
            </div>
          </div>
        </div>

        <UserDetailsSidebar />
      </div>
    </>
  );
};

export default TestcaseGenerationSidebar;
