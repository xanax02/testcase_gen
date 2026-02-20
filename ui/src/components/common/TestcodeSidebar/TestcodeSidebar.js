import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faFolderPlus } from "@fortawesome/free-solid-svg-icons";
import { useLocation, useNavigate } from "react-router-dom";
import { Dropdown, Tooltip, Modal, Menu, Input } from "antd";
import {
  faChevronDown,
  faFolder,
  faEllipsisVertical,
} from "@fortawesome/free-solid-svg-icons";
import { ConfigProvider } from "antd";

import constants from "../../../constants";
import { selectIsSidebarDisappeared } from "../../../store/selectors/drawerSelectors";
import { appLogo } from "../../../libs/appNavbarUtil";
import { selectEnabledApps } from "../../../store/selectors/appSelector";
import { setApp } from "../../../store/actions/appActions";
import {
  loadConversations,
  setConversations,
  setConvoSwitchLoading,
  getAndSetSelectedConversation,
  deleteConversation,
  setUpdatedTitle,
  setMessages,
} from "../../../store/actions/chatActions";
import { setAPISpecFirstRender } from "../../../store/actions/apiSpecAction";
import { faSquareMinus } from "@fortawesome/free-regular-svg-icons";
import { routes } from "../../../constants/routes";
import {
  loadProjectDetails,
  loadProjectList,
  setProjectId,
  updateUserProfile,
  userProfile,
} from "../../../store/actions/RagActions";
import {
  selectProjectId,
  selectRagProjects,
  selectUserProfile,
} from "../../../store/selectors/RagSelectors";
import { callToast } from "../Toast/toastHelper";
import { UserDetailsSidebar } from "../UserDetails/UserDetailsSidebar";
import { CLOSEDRAWER } from "../../../store/actiontypes";
import BulkUploader from "../BulkUploader/BulkUploader";
import {
  createFolder,
  deleteFolder,
  downloadFolderAsZip,
  fetchFolders,
  loadFolderConversations,
  updateFolder,
} from "../../../store/actions/folderAction";
import {
  selectFolders,
  selectLoading,
  selectChildLoading,
} from "../../../store/selectors/folderSelector";
import Spinner from "../Spinner/Spinner";
// import { loadTestcodeConversations } from "../../../store/actions/testcodeActions";
import ConversationItem from "../ConversationItem/ConversationItem";
import {
  selectIsUpdating,
  selectSelectedConversation,
} from "../../../store/selectors/chatSelectors";
import DeleteComfirmation from "../DeleteComfirmation/DeleteComfimation";
import CommonModal from "../CommonModal/CommonModal";
import "./TestcodeSidebar.scss";

export const TestcodeSidebar = ({ appName }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tempSelectedProject, setTempSelectedProject] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const folders = useSelector(selectFolders);
  const folderLoading = useSelector(selectLoading);
  const [folderItems, setFolderItems] = useState([]);
  const selectedConversation = useSelector(selectSelectedConversation);
  const [open, setOpen] = useState(false); // for delete confirmations in ConversationItem
  const [bulkUploadOpen, setBulkUploadOpen] = useState(false);
  const [bulkUploadFolderId, setBulkUploadFolderId] = useState(null);
  const [deleteFolderOpen, setDeleteFolderOpen] = useState(false);
  const [folderToDelete, setFolderToDelete] = useState(null);
  const [editingFolder, setEditingFolder] = useState(null);
  const [editFolderName, setEditFolderName] = useState("");
  const [newFolderModalOpen, setNewFolderModalOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");

  const isChildLoading = useSelector(selectChildLoading);
  const isUpdating = useSelector(selectIsUpdating);

  const location = useLocation();

  const dispatch = useDispatch();
  const isSidebarDisappeared = useSelector(selectIsSidebarDisappeared);
  const enabledApps = useSelector(selectEnabledApps);
  const userProfileId = useSelector(selectUserProfile);
  const projects = useSelector(selectRagProjects);
  const selectedProjectId = useSelector(selectProjectId);
  const [selectedProjectName, setSelectedProjectName] =
    useState("Select Project");
  const [openFolderKeys, setOpenFolderKeys] = useState([]);
  const [updateTestcodeTitleOpen, setUpdateTestcodeTitleOpen] = useState(false);
  const [updatedLocalTitle, setLocalUpdatedTitle] = useState("");

  const navigate = useNavigate();

  const handleAppSelection = () => {
    if (Object.keys(enabledApps)?.length > 1) {
      dispatch(setApp(null));
      dispatch(setConversations(null));
      dispatch(setConvoSwitchLoading(false));
      navigate(routes.ROOT);
    }
    dispatch({ type: CLOSEDRAWER });
    dispatch(setAPISpecFirstRender(true));
  };

  const handleSidebarMinimize = () => {
    dispatch({ type: CLOSEDRAWER });
  };

  const handleModalCancel = () => {
    setIsModalOpen(false);
    setTempSelectedProject(null);
  };

  const handleProjectModalOk = () => {
    if (tempSelectedProject) {
      const projectId = tempSelectedProject.id;

      // Update the actual selected project
      dispatch(setProjectId(projectId));

      // Update user profile and load data
      dispatch(updateUserProfile(userProfileId?.id, projectId));
      dispatch(userProfile());
      dispatch(loadProjectDetails(projectId));
      dispatch(loadConversations(userProfileId?.id, projectId));

      // Remove all search params from URL
      navigate(location.pathname, { replace: true });

      setIsModalOpen(false);
    }
  };

  const items =
    projects.length > 0
      ? projects.map((project) => ({
          key: project.id,
          label: project.project_name,
          onClick: () => setTempSelectedProject(project), // Store entire project object
        }))
      : [{ key: "no-projects", label: "No Projects Available" }];

  const handleProjectList = () => {
    try {
      dispatch(loadProjectList({ isMyProjectsPage: true }));
      dispatch(userProfile());

      //this is removed as it is seeting currentProject unnecessarly in UI but not in backend
      //thus giving false positive for selected project and giving error on conversation initialization
      // if (!selectedProjectId && projects.length > 0) {
      //   const defaultId = userProfileId?.current_project || projects[0].id;
      //   dispatch(setProjectId(defaultId));
      // }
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

  const getDisplayProjectName = () => {
    const selectedProject = projects.find(
      (project) => project.id === selectedProjectId
    );
    // 1. First priority: Show temp selection while browsing
    if (tempSelectedProject) {
      setSelectedProjectName(tempSelectedProject.project_name);
    }

    // 2. Second priority: Show the actual selected project
    else if (selectedProject) {
      setSelectedProjectName(selectedProject.project_name);
    }

    // 3. Fallback: Default text
    else setSelectedProjectName("Select Project");
  };

  useEffect(() => {
    if (selectedProjectId) {
      dispatch(fetchFolders(selectedProjectId));
    }
  }, [selectedProjectId]);

  //this effect will change the name of selected project in the project selector button
  // this will run when the projects changes
  // as project listing api could take more time to bring projects than retrieving the selected project
  // so this will handle the name change whenever the projects will be available
  useEffect(() => {
    getDisplayProjectName();
  }, [projects, tempSelectedProject, selectedProjectId]);

  // utility function to create item menu for folder's data
  const buildChildMenuItems = (items) => {
  if (!items) return [];

  // If it's an array of conversations
  if (Array.isArray(items)) {
    return items.map((item) => ({
      key: item.conversation_id,
      label: (
        <ConversationItem
          conversation={item}
          selectedApp={appName}
          selectedConversation={selectedConversation}
          setOpen={setOpen}
          swaggerConv={false}
        />
      ),
    }));
  }

  // If it's an object with user keys
  if (typeof items === "object") {
    return Object.entries(items).map(([username, conversations]) => ({
      key: `user-${username}`,
      label: <span className="chat-history__username">{username}</span>,
      children: Array.isArray(conversations)
        ? conversations.map((item) => ({
            key: item.conversation_id,
            label: (
              <ConversationItem
                conversation={item}
                selectedApp={appName}
                selectedConversation={selectedConversation}
                setOpen={setOpen}
                swaggerConv={false}
              />
            ),
          }))
        : [],
    }));
  }

  return [];
};


  // Check if a folder is expanded
  const isFolderExpanded = (folderId) => {
    return openFolderKeys.includes(folderId);
  };

  //this useEffect will retrieve the folders data and transform it into a menu items
  useEffect(() => {
    const buildMenuItems = (items) => {
      return items.map((item) => ({
        key: item.id,
        label: (
          <div
            className="folder-item-container"
            style={{ display: "flex", alignItems: "center" }}
          >
            <FontAwesomeIcon
              icon={faFolder}
              style={{
                marginRight: 8,
                color: isFolderExpanded(item.id) ? "#7453c8" : "#8c8c8c",
                transition: "color 0.2s",
              }}
            />
            <span
              style={{
                flex: 1,
                fontSize: "1rem",
                color: isFolderExpanded(item.id) ? "#7453c8" : "inherit",
              }}
            >
              {item.name}
            </span>
            <Dropdown overlay={getOptionsMenu(item)} trigger={["click"]}>
              <FontAwesomeIcon
                icon={faEllipsisVertical}
                style={{
                  color: "#8c8c8c",
                  padding: "4px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  "&:hover": {
                    backgroundColor: "#f5f5f5",
                    color: "#595959",
                  },
                  position: "absolute",
                  right: 5,
                }}
                onClick={(e) => {
                  e.stopPropagation();
                }}
              />
            </Dropdown>
          </div>
        ),
        children:
          isChildLoading && !item.children
            ? [{ key: "loading", label: <Spinner small={true} /> }]
            : item.children
            ? buildChildMenuItems(item.children)
            : null,
      }));
    };

    if (folders) {
      const transformedItems = buildMenuItems(folders);
      setFolderItems(transformedItems);
    }
  }, [folders, isChildLoading]);

  const handleOptionsClick = (e, folder) => {
    e.domEvent.stopPropagation();
    switch (e.key) {
      case "delete-folder":
        setFolderToDelete(folder);
        setDeleteFolderOpen(true);
        break;
      case "new-testcode":
        if (appName)
          navigate(`${routes[appName]?.NEW_CHAT}/?folder=${folder.id}`);
        dispatch(setMessages([]));
        break;
      case "bulk-upload":
        setBulkUploadFolderId(folder.id);
        setBulkUploadOpen(true);
        break;
      case "edit-folder":
        setEditingFolder(folder);
        setEditFolderName(folder.name || "");
        break;
      case "download-testcode":
        dispatch(downloadFolderAsZip(folder.id, folder.name));
        break;
      default:
        break;
    }
  };

  const getOptionsMenu = (folder) => (
    <Menu onClick={(e) => handleOptionsClick(e, folder)}>
      <Menu.Item key="new-testcode">New Testcode</Menu.Item>
      <Menu.Item key="edit-folder">Edit Folder</Menu.Item>
      <Menu.Item key="bulk-upload">Bulk upload</Menu.Item>
      <Menu.Item key="download-testcode">Download Testcode</Menu.Item>
      <Menu.Divider />
      <Menu.Item key="delete-folder">Delete Folder</Menu.Item>
    </Menu>
  );

  // This function handles clicks on the menu to expand folders.
  // Clicks on conversations are handled by the ConversationItem component itself.
  const handleMenuClick = (item) => {
    if (item.keyPath.length === 1) {
      // Open the folder immediately
      if (!openFolderKeys.includes(item.key)) {
        setOpenFolderKeys([...openFolderKeys, item.key]);
      }
      // Load folder conversations
      dispatch(loadFolderConversations(item.key));
      if (location.pathname.split("/").pop() === "new") {
        navigate(`${routes.TESTCODE_GENERATION.NEW_CHAT}?folder=${item.key}`);
      }
    }
  };

  const handleOpenChange = (keys) => {
    setOpenFolderKeys(keys);
  };

  // This effect will open the folder containing the selected conversation on load/refresh
  useEffect(() => {
    if (
      selectedConversation &&
      selectedConversation?.folder_id &&
      !openFolderKeys.includes(selectedConversation?.folder_id)
    ) {
      dispatch(loadFolderConversations(selectedConversation?.folder_id));
      setOpenFolderKeys([selectedConversation?.folder_id]);
    }
  }, [selectedConversation, dispatch]);

  // this effect will only run when the components mounts (on reload)
  // this will set the project that is selected by the user
  useEffect(() => {
    dispatch(userProfile(true));
    dispatch(loadProjectList({ isMyProjectsPage: true }));
    if (location.pathname.split("/").pop() === "new") dispatch(setMessages([]));
  }, []);

  //this effect will handle the route changes for selected testcode
  //getAndSetSelectedConversation will get the conversation data and call
  // setSelectedConversation action
  // this should not run when selectedConversation is already present
  // as on clicing edit button, this effect also gets running and resets the edit state
  // which in turn closes the edit modal
  useEffect(() => {
    const url = location.pathname.split("/");
    const selectedTestcodeId = url.pop();
    const appInUrl = url.pop();
    if (
      selectedTestcodeId &&
      selectedTestcodeId !== "new" &&
      appInUrl == "tc"
    ) {
      dispatch(setMessages([]));
      dispatch(getAndSetSelectedConversation(selectedTestcodeId, true));
      //   dispatch(setSelectedConversation(selectedTestcodeId));
    }
  }, [location.pathname]);

  const deleteCallback = (respPromise) => {
    respPromise
      .then((resp) => {
        if (resp?.status === 204) {
          navigate(`${routes.TESTCODE_GENERATION.NEW_CHAT}`);
          dispatch(fetchFolders(selectedProjectId, false));
        }
      })
      .catch(() => {});
  };

  const handleCreateNewFolderIconClick = () => {
    if (!selectedProjectId) {
      callToast(
        {
          title: constants.ERROR,
          description: "Please select a project.",
        },
        constants.ERROR_TOAST
      );
      return;
    }
    setNewFolderModalOpen(true);
  };

  const handleCreateFolder = () => {
    dispatch(
      createFolder(newFolderName, selectedProjectId, (respPromise) => {
        respPromise
          .then((resp) => {
            if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
              dispatch(fetchFolders(selectedProjectId, false));
            }
          })
          .catch((err) => {
            err;
          });
      })
    );
    setNewFolderModalOpen(false);
    setNewFolderName("");
  };

  //   conversation delte handler
  const handleConfirm = () => {
    const extendedTask = () => {
      navigate(
        `${routes.TESTCODE_GENERATION.NEW_CHAT}?folder=${selectedConversation?.folder_id}`
      );
      dispatch(loadFolderConversations(selectedConversation?.folder_id));
    };
    dispatch(
      deleteConversation(selectedConversation?.conversation_id, extendedTask)
    );
    setOpen(false);
  };

  //this useEffect will watch is isUpdating is changing of not
  //based on it it will open and close the testcode title update modal
  useEffect(() => {
    if (isUpdating) {
      setUpdateTestcodeTitleOpen(true);
    } else {
      setUpdateTestcodeTitleOpen(false);
    }
  }, [isUpdating]);

  const handleUpdateTestcodeTitle = () => {
    if (updatedLocalTitle && updatedLocalTitle.length > 0) {
      dispatch(
        setUpdatedTitle(
          selectedConversation,
          updatedLocalTitle,
          selectedProjectId,
          selectedConversation?.folder_id
        )
      );
    }
    setLocalUpdatedTitle("");
    setUpdateTestcodeTitleOpen(false);
  };

  //returned jsx of this component
  // return (
  //   <ConfigProvider
  //     theme={{
  //       token: {
  //         colorPrimary: "#7453C8",
  //         // colorPrimary: "#000000",
  //       },
  //     }}
  //   >
  //     <div className="testcode-sidebar__container">

  //     </div>
  //   </ConfigProvider>
  // )

  //this function will handle the edit folder name
  const handleEditFolderName = () => {
    if (editingFolder && editFolderName.trim()) {
      dispatch(
        updateFolder(
          editingFolder.id,
          editFolderName,
          (respPromise, dispatch) => {
            respPromise
              .then((resp) => {
                if (
                  resp?.data?.status?.status_type === constants.SUCCESS_TYPE
                ) {
                  dispatch(fetchFolders(selectedProjectId, false));
                }
              })
              .catch((err) => {
                err;
              });
            // .finally(() => {
            //   dispatch(setLoading(false));
            // });
          }
        )
      );
      setEditingFolder(null);
      setEditFolderName("");
    }
  };

  return (
    <div className="testcode-sidebar__container">
      {/* sidebar uppersection for user and chats */}
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#7453C8",
            // colorPrimary: "#000000",
          },
        }}
      >
        <CommonModal
          childComp={DeleteComfirmation}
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
                {!isSidebarDisappeared &&
                  appLogo(constants.TESTCODE_GENERATION, enabledApps)}
                <span>Testcode Generation</span>
              </div>

              <div className="header__user--settings">
                <Tooltip title="New Folder">
                  <FontAwesomeIcon
                    icon={faFolderPlus}
                    className="settings--icon"
                    onClick={handleCreateNewFolderIconClick}
                  />
                </Tooltip>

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
                    Please Select a Project, this project will be used to fetch
                    the templates.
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
                      {selectedProjectName}
                      <FontAwesomeIcon
                        icon={faChevronDown}
                        style={{ fontSize: 10, marginLeft: 4 }}
                      />
                    </p>
                  </Dropdown>
                </Modal>

                <p
                  className="button__container"
                  onClick={() => setIsModalOpen(true)}
                >
                  {selectedProjectName}
                </p>
              </div>
            </div>

            {appName && (
              <div className="chat-history__main">
                <div className="chat-history__container">
                  {/* Chat History */}

                  {folderLoading && <Spinner />}
                  {folderItems.length > 0 && !folderLoading && (
                    <div className="folder__container">
                      <Menu
                        mode="inline"
                        style={{ border: "none" }}
                        items={folderItems}
                        onClick={handleMenuClick}
                        onOpenChange={handleOpenChange}
                        openKeys={openFolderKeys}
                        inlineIndent={0}
                        expandIcon={null}
                      />
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          {/* Help and feedback button */}
          {appName && <UserDetailsSidebar />}
          {/* New Folder Modal */}
          <Modal
            title="Create New Folder"
            open={newFolderModalOpen}
            centered
            onOk={() => {
              handleCreateFolder();
              setNewFolderModalOpen(false);
              setNewFolderName("");
            }}
            onCancel={() => setNewFolderModalOpen(false)}
            okText="Create"
          >
            <Input
              placeholder="Folder name"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              onPressEnter={() => handleCreateFolder()}
              autoFocus
            />
          </Modal>
          {/* Delete Folder Confirmation Modal */}
          <Modal
            title="Delete Folder"
            open={deleteFolderOpen}
            centered
            onOk={() => {
              dispatch(deleteFolder(folderToDelete?.id, deleteCallback));
              setDeleteFolderOpen(false);
              setFolderToDelete(null);
            }}
            onCancel={() => setDeleteFolderOpen(false)}
            okText="Delete"
            // okButtonProps={{ danger: true }}
          >
            <p>Are you sure you want to delete this folder?</p>
            <p>All the testcode inside this folder will also be deleted.</p>
          </Modal>{" "}
          {/* Bulk Uploader Modal */}
          <BulkUploader
            open={bulkUploadOpen}
            setOpen={setBulkUploadOpen}
            folderId={bulkUploadFolderId}
          />
        </div>
        {/* Update Testcode Title Modal */}
        <Modal
          title="Update Testcode Title"
          open={updateTestcodeTitleOpen}
          centered
          onOk={() => {
            handleUpdateTestcodeTitle();
          }}
          onCancel={() => setUpdateTestcodeTitleOpen(false)}
          okText="Update"
        >
          <Input
            placeholder="Testcase name"
            value={updatedLocalTitle}
            onChange={(e) => setLocalUpdatedTitle(e.target.value)}
            onPressEnter={() => {
              handleUpdateTestcodeTitle();
            }}
            autoFocus
          />
        </Modal>
        {/* Edit Folder Modal */}
        <Modal
          title="Edit Folder Name"
          open={!!editingFolder}
          centered
          onOk={handleEditFolderName}
          onCancel={() => {
            setEditingFolder(null);
            setEditFolderName("");
          }}
          okText="Save Changes"
        >
          <Input
            placeholder="Enter folder name"
            value={editFolderName}
            onChange={(e) => setEditFolderName(e.target.value)}
            onPressEnter={handleEditFolderName}
            autoFocus
          />
        </Modal>
      </ConfigProvider>
    </div>
  );
};
