import {
  faGear,
  faRightFromBracket,
  faPenToSquare,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Dropdown, Menu, message } from "antd"; // Add message for user notifications
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../../../store/actions/authAction";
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
import { useEffect } from "react";
import { loadVersionInfo, setApp } from "../../../store/actions/appActions";
import useNavigateUser from "../../../hooks/useNavigateUser";

export function UserDetails() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userDetails = useSelector(selectUser);
  const userAvatarColorHex = useSelector(selectUserAvatarColor);
  const selectedVersion = useSelector(selectSelectedVersion);

  const user = useSelector(selectUser);

  const logoutHandle = () => {
    try {
      dispatch(logoutUser());
      navigate("/login", { replace: true });
      dispatch(setSelectedConversation(null));
      dispatch(setMessages(null));
      dispatch(setIsNewChat(true));
    } catch (error) {
      message.error("Failed to log out. Please try again.");
    }
  };

  const settingsNavigationHandler = () => {
    try {
      if (!userDetails) {
        message.warn("User details missing. Redirecting to login.");
        navigate("/login", { replace: true });
        return;
      }

      if (userDetails.is_staff) {
        dispatch(setApp(null));
        navigate("/settings", { replace: true });
      } else {
        navigate("/app");
      }
    } catch (error) {
      message.error("Navigation error. Redirecting to the home page.");
      navigate("/app", { replace: true });
    }
  };

  const userNavigationHandler = useNavigateUser(userDetails);

  const handleMenuClick = (e) => {
    if (e.key === "logout") {
      logoutHandle();
    } else if (e.key === "settings") {
      settingsNavigationHandler();
    } else if (e.key === "users") {
      userNavigationHandler();
    } else if (e.key === "projects") {
      navigate(userDetails.is_superuser ? "/app/projects" : "/app/my-projects", {
        replace: true,
      });
    }
  };

  useEffect(() => {
    try {
      dispatch(loadVersionInfo());
    } catch (error) {
      message.error("Failed to load application version.");
    }
  }, [dispatch]);

  const menu = (
    <Menu onClick={handleMenuClick} className="dropdown__menu">
      {userDetails?.is_staff && (
        <Menu.Item
          key="settings"
          icon={<FontAwesomeIcon icon={faGear} />}
          className="dropdown__menu--item"
        >
          Settings
        </Menu.Item>
      )}

      {user.is_staff && (
        <Menu.Item
          key="users"
          icon={
            <FontAwesomeIcon
              icon={faUsers} // Change to faUsers for the users icon
              className="dropdown__menu--logout"
            />
          }
          onClick={userNavigationHandler}
          className="dropdown__menu--item"
        >
          Users
        </Menu.Item>
      )}

      <Menu.Item
        key="projects"
        icon={
          <FontAwesomeIcon
            icon={faPenToSquare}
            className="dropdown__menu--setting"
          />
        }
        className="dropdown__menu--item"
      >
        {userDetails?.is_staff ? "Projects" : "My Projects"}
      </Menu.Item>

      <Menu.Item
        key="logout"
        icon={<FontAwesomeIcon icon={faRightFromBracket} />}
        className="dropdown__menu--item"
      >
        Logout
      </Menu.Item>

      <Menu.Divider />

      <Menu.Item
        className="dropdown__menu--item dropdown__menu--app-version"
        disabled
      >
        Version {selectedVersion || "Unknown"}
      </Menu.Item>
    </Menu>
  );

  return (
    <Dropdown overlay={menu} trigger={["click"]}>
      <div className="user--btn">
        {userAvatarColorHex ? (
          <div
            className="user--img"
            style={{ backgroundColor: userAvatarColorHex }}
          >
            <span>{userDetails?.username[0]?.toUpperCase() || "?"}</span>
          </div>
        ) : (
          <div className="user--img">
            <img
              src={userDetails?.extra_data?.picture || ""}
              alt="User avatar"
            />
          </div>
        )}
        <p className="user--name">
          {userDetails?.extra_data?.name || userDetails?.username || "Unknown"}
        </p>
      </div>
    </Dropdown>
  );
}
