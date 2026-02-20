import React from "react";
import { useNavigate } from "react-router-dom";
import NotFoundImg from "../../assets/404.png";
import "./NotFound.scss";
import { useSelector } from "react-redux";
import {
  selectEnabledApps,
  selectSelectedApp,
} from "../../store/selectors/appSelector";
import { routes } from "../../constants/routes";

const NotFound = () => {
  const navigate = useNavigate();
  const selectedApp = useSelector(selectSelectedApp);
  const enabledApps = useSelector(selectEnabledApps);

  const handleHomeClick = () => {
    if (selectedApp) {
      navigate(routes[selectedApp].NEW_CHAT);
    } else if (enabledApps?.length > 1) {
      navigate(routes.ROOT);
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="not-found__container">
      <div className="img__container">
        <img src={NotFoundImg} />
      </div>
      <div className="not-fount__text">
        <h2>Page Not Found</h2>
        <p>
          We can&apos;t see to find a page you are looking for. Don&apos;t worry
          and try it out again.
        </p>
      </div>
      <div className="not-found__actions">
        <button onClick={handleHomeClick}>Back to home</button>
      </div>
    </div>
  );
};

export default NotFound;
