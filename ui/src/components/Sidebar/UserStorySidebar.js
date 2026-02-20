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
} from "../../store/selectors/chatSelectors";
import { Input, Tooltip } from "antd";
import {
  deleteConversation,
  loadConversations,
  setIsUpdating,
  setUpdatedTitle,
} from "../../store/actions/chatActions";
import Spinner from "../common/Spinner/Spinner";
import "../common/Navbar/Navbar.scss";
import { selectIsSidebarDisappeared } from "../../store/selectors/drawerSelectors";
import DeleteConfimation from "../common/DeleteComfirmation/DeleteComfimation";
import CommonModal from "../common/CommonModal/CommonModal";
import constants from "../../constants";
import {
  selectEnabledApps,
  selectSelectedApp,
} from "../../store/selectors/appSelector";
import { selectFileUploading } from "../../store/selectors/chatbotSelectors";
import ConversationItem from "../common/ConversationItem/ConversationItem";
import { UserDetailsSidebar } from "../common/UserDetails/UserDetailsSidebar";
import { UserDetails } from "../common/UserDetails/UserDetails";
import { appLogo } from "../../libs/appNavbarUtil";
import {
  useCommonSidebarActions,
  formatAppName,
} from "../../libs/sidebarUtils";
import useMutate from "../../hooks/useMutate";
import useGetConvDataFromUrl from "../../hooks/useGetConvDataFromUrl";

const UserStorySidebar = () => {
  const mutateUserStoryTitle = useMutate(setUpdatedTitle);
  const getConvDataFromUrl = useGetConvDataFromUrl(constants.USER_STORY_APP);
  const selectedApp = useSelector(selectSelectedApp);
  const isUpdating = useSelector((state) => selectIsUpdating(state));
  const conversations = useSelector((state) => selectConversations(state));
  const selectedConversation = useSelector((state) =>
    selectSelectedConversation(state)
  );
  const isSidebarDisappeared = useSelector(selectIsSidebarDisappeared);
  const isFileUploading = useSelector(selectFileUploading);
  const enabledApps = useSelector(selectEnabledApps);

  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const inputFieldRef = useRef();

  const { handleNewChat, handleSidebarMinimize, handleAppSelection } =
    useCommonSidebarActions();

  useEffect(() => {
    if (!conversations) {
      dispatch(loadConversations());
    }
  }, [dispatch]);

  useEffect(() => {
    if (conversations?.length > 0) {
      getConvDataFromUrl();
    }
  }, [conversations]);

  const handleConfirm = () => {
    dispatch(deleteConversation(selectedConversation?.conversation_id));
    setOpen(false);
  };

  const handleTitleUpdate = (conv) => {
    mutateUserStoryTitle(conv, inputFieldRef.current?.input?.value, null);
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
                <Tooltip title="New User Story">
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

          {selectedApp && (
            <div className="chat-history__main">
              <div className="chat-history__container">
                <p className="chat-history__heading">Chats</p>

                {!conversations ? (
                  selectedApp ? (
                    <div className="chat-history__spinner">
                      <Spinner text="Loading chats" />
                    </div>
                  ) : (
                    []
                  )
                ) : conversations.length > 0 ? (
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
                ) : (
                  <div className="chat-history__container">
                    <div className="chat-history__no-chat">
                      <p>No Chats</p>
                    </div>
                  </div>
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

export default UserStorySidebar;
