// Created to show the data usage per app for a User
import React from "react";
import "./DataUsage.scss";

const DataUsage = ({ data = {} }) => {
  // const available = data.total - data.remaining

  return (
    <div className="data-usage-container">
      {data?.total && (
        <p className="data-usage-per-app">
          Available requests:{" "}
          {data?.remaining != null
            ? `${data.remaining}/${data.total}`
            : `${data.total}`}
        </p>
      )}
    </div>
  );
};

export default DataUsage;
