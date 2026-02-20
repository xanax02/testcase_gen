import { Outlet, useLocation } from "react-router-dom"; // Import useLocation hook
import AppSelection from "../../components/AppSelection/AppSelection";
import { UserDetails } from "../../components/common/UserDetails/UserDetails";
import Disclaimer from "../../components/common/Disclaimer/Disclaimer";
import { Layout } from "antd";
import "./AppSelector.scss";
import { useEffect } from "react";
import { useSelector,useDispatch } from "react-redux";
import {userProfile,setProjectId} from '../../store/actions/RagActions'
import { selectUserProfile } from "../../store/selectors/RagSelectors";

export default function AppSelectorPage() {
  const location = useLocation(); // Get the current route location
  const dispatch = useDispatch();
  const userprofile = useSelector(selectUserProfile);
  useEffect(() => {
      dispatch(userProfile());
      dispatch(setProjectId(userprofile?.current_project));
  }, []);

  return (
    <div className="selector__container">
      <div className="user-detail__container">
        <div className="user-btn__container">
          <UserDetails />
        </div>
      </div>
      <Disclaimer center={true} />

      {/* Conditionally render AppSelection or Outlet based on the current path */}
      {location.pathname === "/app" ? (
        <div className="app-selector__container">
          <AppSelection />
        </div>
      ) : (
        <Layout className="outlet__container">
          <Outlet /> {/* Render child components if path is not /app */}
        </Layout>
      )}
    </div>
  );
}
