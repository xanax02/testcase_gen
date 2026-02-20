import React from "react";
import "./General.scss";
import Breadcrumbs from "../../common/Breadcrumbs/Breadcrumbs";
const General = () => {
  return (
    <div className="general-container">
      <div className="breadcrumbs_container">
        <Breadcrumbs />
      </div>
      <div className="header-container">This is the General Page Settings</div>
    </div>
  );
};

export default General;
