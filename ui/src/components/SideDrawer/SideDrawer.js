import React from "react";
import { Drawer } from "antd";
import AppSpecificSidebar from "../Sidebar/AppSpecificSidebar";

const SideDrawer = ({ open, closeSidebarDrawer }) => {
  return (
    <>
      <Drawer
        className="drawer__container__testingg"
        closable={false}
        width={"21.57rem"}
        placement="left"
        onClose={closeSidebarDrawer}
        open={open}
        styles={{ body: { padding: 0 } }}
      >
        <AppSpecificSidebar />
      </Drawer>
    </>
  );
};

export default SideDrawer;
