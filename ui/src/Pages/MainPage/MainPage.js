import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet } from "react-router";
import Layout from "antd/es/layout/layout";
import { OPENDRAWER, CLOSEDRAWER } from "../../store/actiontypes";

import "./MainPage.scss";
import Sidebar from "../../components/Sidebar/Sidebar";
import SideDrawer from "../../components/SideDrawer/SideDrawer";
import { drawerSelector } from "../../store/selectors/sidebarDrawerSelector";
import { Button } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import { selectIsSidebarDisappeared } from "../../store/selectors/drawerSelectors";
import { selectSelectedConversation } from "../../store/selectors/chatSelectors";
const MainPage = () => {
  const open = useSelector(drawerSelector);
  const dispatch = useDispatch();

  const selectedConversation = useSelector((state) =>
    selectSelectedConversation(state)
  );

  const isSidebarDisappeared = useSelector(selectIsSidebarDisappeared);

  useEffect(() => {
    if (selectedConversation?.title) {
      let title = selectedConversation?.title;
      if (selectedConversation?.title.length > 15) {
        title = selectedConversation?.title.slice(0, 15);
        title += "...";
      }
      document.title = `${title} - Testcases`;
    } else {
      document.title = "Coriolis-AI Lab";
    }
  }, [selectedConversation]);

  const openDrawer = () => {
    dispatch({ type: OPENDRAWER });
  };

  return (
    <Layout className="root__container">
      <Sidebar />
      <SideDrawer
        open={open}
        openSidebarDrawer={() => {
          dispatch({ type: OPENDRAWER });
        }}
        closeSidebarDrawer={() => {
          dispatch({ type: CLOSEDRAWER });
        }}
      />

      <Layout className="outlet__container">
        {isSidebarDisappeared && (
          <Button
            className="sidebar-btn"
            icon={<MenuOutlined />}
            onClick={openDrawer}
          />
        )}
        <Outlet />
      </Layout>
    </Layout>
  );
};

export default MainPage;
