import { useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSquareMinus,
  faHouse,
  faPenToSquare,
} from "@fortawesome/free-solid-svg-icons";
import { Tooltip } from "antd";
import "../common/Navbar/Navbar.scss";
import { selectIsSidebarDisappeared } from "../../store/selectors/drawerSelectors";
import constants from "../../constants";
import {
  selectEnabledApps,
} from "../../store/selectors/appSelector";
import { selectFileUploading } from "../../store/selectors/chatbotSelectors";
import { UserDetailsSidebar } from "../common/UserDetails/UserDetailsSidebar";
import { UserDetails } from "../common/UserDetails/UserDetails";
import { appLogo } from "../../libs/appNavbarUtil";
import { useCommonSidebarActions, formatAppName } from "../../libs/sidebarUtils";

const MinimalSidebar = ({ selectedApp }) => {
  
  const isSidebarDisappeared = useSelector(selectIsSidebarDisappeared);
  const isFileUploading = useSelector(selectFileUploading);
  const enabledApps = useSelector(selectEnabledApps);

  const { handleNewChat, handleSidebarMinimize, handleAppSelection } = useCommonSidebarActions();

  // Helper function to get the tooltip text based on selectedApp
  const getTooltipText = (app) => {
    switch (app) {
      case constants.RESUME_RATING:
        return "New Resume Rating";
      case constants.INTERVIEW_QUESTION:
        return "New Interview Question";
      default:
        return "New Chat";
    }
  };



  return (
    <>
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
                <Tooltip title={getTooltipText(selectedApp)}>
                  <FontAwesomeIcon
                    icon={faPenToSquare}
                    className="settings--icon"
                    onClick={() => handleNewChat(selectedApp)}
                  />
                </Tooltip>
              )}
              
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

          {/* These apps don't show chat history */}
        </div>
        
        {selectedApp && <UserDetailsSidebar />}
      </div>
    </>
  );
};

export default MinimalSidebar;
