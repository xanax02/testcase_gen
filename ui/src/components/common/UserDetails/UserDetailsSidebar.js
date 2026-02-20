import {
  faFolderTree,
  faGear,
  faRightFromBracket,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../../../store/actions/authAction";
import { Menu, message, Modal } from "antd"; // Updated to include Modal
import {
  setIsNewChat,
  setMessages,
  setSelectedConversation,
} from "../../../store/actions/chatActions";
import "./UserDetails.scss";
import { useNavigate } from "react-router-dom";
import {
  selectUser,
  selectUserAvatarColor,
} from "../../../store/selectors/authSelectors";
import { selectSelectedVersion } from "../../../store/selectors/appSelector";
import { useEffect, useState } from "react"; // Added useState
import { loadVersionInfo, setApp } from "../../../store/actions/appActions";
import "./UserDetails.scss";
import useNavigateUser from "../../../hooks/useNavigateUser";
import { selectSelectedApp } from "../../../store/selectors/appSelector";
import { loadTasks } from "../../../store/actions/testcodeActions";
import constants from "../../../constants";
import { selecttasks } from "../../../store/selectors/testcodeSelector";

export function UserDetailsSidebar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userDetails = useSelector(selectUser);
  const userAvatarColorHex = useSelector(selectUserAvatarColor);
  const selectedVersion = useSelector(selectSelectedVersion);
  const selectedUserDetails = useSelector(selectUser);
  const userNavigationHandler = useNavigateUser(userDetails);
  const selectedApp = useSelector(selectSelectedApp);

  const no_tasks = useSelector(selecttasks);
  const totalTasksInQueue = no_tasks?.total_pendening_tasks;
  const startedTaskPosition =
    no_tasks?.user_pending_tasks[0]?.created_list_position;

  const [isModalOpen, setIsModalOpen] = useState(false); // Modal state

  useEffect(() => {
    if (selectedApp === constants.TESTCODE_GENERATION) {
      dispatch(loadTasks());
    }
  }, [selectedApp]);

  const logoutHandle = () => {
    dispatch(logoutUser());
    navigate("/login", { replace: true });
    dispatch(setSelectedConversation(null));
    dispatch(setMessages(null));
    dispatch(setIsNewChat(true));
  };

  const settingsNavigationHandler = () => {
    dispatch(setApp(null));
    try {
      if (!userDetails) {
        message.warn("User details missing. Redirecting to login.");
        navigate("/login", { replace: true });
        return;
      }

      if (userDetails.is_staff) {
        navigate("/settings", { replace: true });
      } else {
        navigate("/app");
      }
    } catch (error) {
      message.error("Navigation error. Redirecting to the home page.");
      navigate("/app", { replace: true });
    }
  };

  const handleMenuClick = (e) => {
    if (e.key === "logout") {
      logoutHandle();
    } else if (e.key === "settings") {
      settingsNavigationHandler();
    }
  };

  useEffect(() => {
    dispatch(loadVersionInfo());
  }, [dispatch]);

  const handleProjectModalOk = () => {
    dispatch(loadTasks()); // Refresh task data
    setIsModalOpen(true); // Close the modal
  };

  const userButtonMenuItems = [
    {
      key: "sub1",
      label: (
        <div className="userSd--btn">
          {userAvatarColorHex ? (
            <div
              className="user--img"
              style={{ backgroundColor: userAvatarColorHex }}
            >
              <span>{userDetails?.username[0].toUpperCase()}</span>
            </div>
          ) : (
            <div className="user--img">
              <img src={userDetails?.extra_data.picture} alt="" />
            </div>
          )}
          <p className="user--name">
            {userDetails?.extra_data?.name?.length > 0
              ? userDetails?.extra_data.name
              : userDetails?.username}
          </p>
        </div>
      ),
      children:
        selectedApp === constants.TESTCODE_GENERATION ||
          selectedApp === constants.TESTCASE_GENERATION
          ? [
            ...(userDetails?.is_superuser
          ? [
              {
                key: "users",
                label: "Users",
                icon: <FontAwesomeIcon icon={faUsers} />,
                className: "user-menu-item",
              },
            ]
          : []),
            {
              key: "projects",
              label: selectedUserDetails?.is_staff
                ? "Projects"
                : "My Projects",
              icon: <FontAwesomeIcon icon={faFolderTree} />,
              className: "user-menu-item",
            },
          ]
          : [], // Empty array if not in TESTCODE_GENERATION app
    },
  ];

  const userItemClickHandler = (e) => {
    if (e.key === "users") {
      userNavigationHandler();
    } else if (e.key === "projects") {
      navigate(
        userDetails.is_superuser ? "/app/projects" : "/app/my-projects",
        {
          replace: true,
        }
      );
    }
  };

  return (
    <>
      <div className="user-sidebar">
        {selectedApp === constants.TESTCODE_GENERATION && (
          <Menu>
            <div
              className="task-status"
              onClick={
                startedTaskPosition != null
                  ? () => setIsModalOpen(true)
                  : undefined
              }
              style={{
                cursor: startedTaskPosition != null ? "pointer" : "default",
              }}
            >
              <div className="total-tasks">
                Total Tasks: {totalTasksInQueue}
              </div>

              {startedTaskPosition != null && (
                <div className="started-tasks">
                  User Task Position: {startedTaskPosition}
                </div>
              )}
            </div>
          </Menu>
        )}

        <Menu
          selectable={false}
          items={userButtonMenuItems}
          onClick={userItemClickHandler}
        />
        <Menu onClick={handleMenuClick} className="user__dash_options">
          {userDetails.is_superuser && (
            <Menu.Item
              key="settings"
              icon={
                <FontAwesomeIcon
                  icon={faGear}
                  className="dropdown__menu--setting"
                />
              }
              className="dropdown__menu--item sidebar-settings"
            >
              Settings
            </Menu.Item>
          )}
          <Menu.Item
            key="logout"
            icon={
              <FontAwesomeIcon
                icon={faRightFromBracket}
                className="dropdown__menu--logout"
              />
            }
            className="dropdown__menu--item sidebar-logout"
          >
            Logout
          </Menu.Item>
          <Menu.Divider />
          <Menu.Item
            className="dropdown__menu--item dropdown__menu--app-version sidebar-app-version menu-version-info"
            disabled
          >
            <span className="version">Version {selectedVersion}</span>
          </Menu.Item>
        </Menu>
      </div>

      {/* Project Modal */}
      {startedTaskPosition !== null && startedTaskPosition !== undefined && (
        <Modal
          className="user-task-modal"
          title="User Task Info"
          centered
          open={isModalOpen}
          onCancel={() => setIsModalOpen(false)}
          onOk={handleProjectModalOk}
          okText="Refresh"
          okButtonProps={{
            style: {
              backgroundColor: "#7453c8",
            },
          }}
        >
          There are a total of {totalTasksInQueue} pending tasks. Your task is
          currently {startedTaskPosition} in order.
          {/* TODO: Insert actual project selection logic here */}
        </Modal>
      )}
    </>
  );
}
