import React from "react";
import { Breadcrumb, message } from "antd";
import { useNavigate, useLocation, matchPath } from "react-router-dom";
import _ from "lodash"; // Import Lodash
import { extractRoutes } from "../../../libs/extractRoutes";
import "./Breadcrumbs.scss";

const Breadcrumbs = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const routes = extractRoutes();

  // Split current path into segments for breadcrumb generation
  const pathSegments = location.pathname
    ? location.pathname.split("/").filter(Boolean)
    : [];

  // Generate breadcrumb items
  const breadcrumbs = !_.isEmpty(pathSegments)
    ? pathSegments.map((segment, index) => {
        const path = `/${pathSegments.slice(0, index + 1).join("/")}`;
        return {
          path,
          breadcrumbName: _.capitalize(segment), // Using _.capitalize from Lodash
        };
      })
    : [{ path: "/", breadcrumbName: "Home" }];

  // Check if the path is valid by checking it against defined routes
  const isValidPath = (path) =>
    _.some(routes, (routePath) => matchPath(routePath, path));

  // Handle click on breadcrumb: check if path is valid before navigating
  const handleClick = (path) => {
    if (isValidPath(path)) {
      navigate(path);
    } else {
      message.error(`Invalid path: ${path}`);
    }
  };

  return (
    <Breadcrumb>
      {breadcrumbs.map((breadcrumb, index) => (
        <Breadcrumb.Item
          key={breadcrumb.path}
          className={
            _.isEqual(index, breadcrumbs.length - 1) ? "active-breadcrumb" : ""
          }
        >
          <a
            onClick={() => handleClick(breadcrumb.path)}
            style={{ textDecoration: "none" }}
          >
            {breadcrumb.breadcrumbName}
          </a>
        </Breadcrumb.Item>
      ))}
    </Breadcrumb>
  );
};

export default Breadcrumbs;
