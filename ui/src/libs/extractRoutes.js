// utils/extractRoutes.js
import routerConfig from "../constants/routerConfig";
import { routes } from "../constants/routes";

/**
 * Recursively extract full paths from nested route objects.
 * @param {Array} routeObjects - Array of route objects.
 * @param {string} parentPath - The parent path to prepend.
 * @returns {Array} - Array of full route paths.
 */
const flattenRoutes = (routeObjects, parentPath = "") => {
  return routeObjects.reduce((acc, route) => {
    // Join parent and current path, handling leading/trailing slashes
    let fullPath =
      parentPath && route.path
        ? `${parentPath.replace(/\/$/, "")}/${route.path.replace(/^\//, "")}`
        : route.path || parentPath;

    acc.push(fullPath);

    if (route.children) {
      acc = acc.concat(flattenRoutes(route.children, fullPath));
    }
    return acc;
  }, []);
};

export const extractRoutes = () => {
  // Extract full paths from routerConfig's route groups
  const configPaths = Object.values(routerConfig).flatMap((group) =>
    flattenRoutes(group),
  );

  // Extract paths from routes.js
  const routesPaths = Object.values(routes).flatMap((route) => {
    if (typeof route === "object") {
      return Object.values(route);
    }
    return route;
  });

  return [...configPaths, ...routesPaths];
};
