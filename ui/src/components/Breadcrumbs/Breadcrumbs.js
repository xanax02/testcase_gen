import React from "react";
import { Breadcrumb, message } from "antd";
import { useNavigate, useLocation } from "react-router-dom";
import _ from "lodash";

const Breadcrumbs = ({ projectDetails }) => {
  const navigate = useNavigate();
  const location = useLocation();
  // Split current path into segments for breadcrumb generation
  const pathSegments = location.pathname
    ? location.pathname.split("/").filter(Boolean)
    : [];

  // Generate breadcrumb items
  const breadcrumbs = !_.isEmpty(pathSegments)
    ? pathSegments.map((segment, index) => {
        const path = `/${pathSegments.slice(0, index + 1).join("/")}`;
        let breadcrumbName = _.capitalize(segment);

        // Check if the current segment matches the project_id and we have project details
        if (segment === projectDetails?.id) {
          breadcrumbName = projectDetails?.project_name || breadcrumbName;
        }

        return {
          path,
          breadcrumbName,
        };
      })
    : [{ path: "/", breadcrumbName: "Home" }];

  // Handle click on breadcrumb: navigate to the selected path
  const handleClick = (path) => {
    try {
      navigate(path);
    } catch (error) {
      message.error("Navigation failed:", error);
    }
  };

  return (
    <Breadcrumb>
      {breadcrumbs.map((breadcrumb, index) => (
        <Breadcrumb.Item
          key={breadcrumb.path}
          className={
            index === breadcrumbs.length - 1 ? "active-breadcrumb" : ""
          }
        >
          <a
            onClick={() => handleClick(breadcrumb.path)}
            className="cursor-pointer no-underline"
          >
            {breadcrumb.breadcrumbName}
          </a>
        </Breadcrumb.Item>
      ))}
    </Breadcrumb>
  );
};

export default Breadcrumbs;
