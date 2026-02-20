import React, { memo } from "react";
import { NavLink } from "react-router-dom";
import PropTypes from "prop-types";
import "./NavLinkComponent.scss";

const NavLinkComponent = ({ links }) => {
  return (
    <div className="nav-links-container">
      {links.map((link) => (
        <div className="nav-item-container" key={link.path}>
          <NavLink
            to={link.path}
            end
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          >
            {link.label}
          </NavLink>
        </div>
      ))}
    </div>
  );
};

NavLinkComponent.propTypes = {
  links: PropTypes.arrayOf(
    PropTypes.shape({
      path: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default memo(NavLinkComponent);
