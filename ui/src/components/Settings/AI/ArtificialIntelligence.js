import React from "react";
import "./ArtificialIntelligence.scss";
import Breadcrumbs from "../../common/Breadcrumbs/Breadcrumbs";

const ArtificialIntelligence = () => {
  return (
    <div className="AI-container">
      <div className="breadcrumbs_container">
        <Breadcrumbs />
      </div>
      <div className="header-container">
        Configuring AI-related settings here.
      </div>
    </div>
  );
};

export default ArtificialIntelligence;
