import React from "react";
import Sider from "antd/es/layout/Sider";

import "./Sidebar.scss";
import { useDispatch } from "react-redux";
import { setIsSidebarDisappeared } from "../../store/actions/drawerActions";
import AppSpecificSidebar from "./AppSpecificSidebar";
const Sidebar = () => {
  const dispatch = useDispatch();
  // const isSidebarDisappeared = useSelector(selectIsSidebarDisappeared);
  return (
    <Sider
      className="sider__container"
      width={"21.57rem"}
      breakpoint="lg"
      collapsedWidth={"0"}
      trigger={null}
      onBreakpoint={(broken) => {
        dispatch(setIsSidebarDisappeared(broken));
      }}
    >
      {/* {!isSidebarDisappeared && isSidebarDisappeared != null && ( */}
      <AppSpecificSidebar />
      {/* )} */}
    </Sider>
  );
};

export default Sidebar;
