// import Sidebar from "../../components/Sidebar/Sidebar";
import { Outlet, useNavigate } from "react-router-dom";
import { Layout } from "antd";
import UserList from "../../components/UserList/UserList";
import { UserDetails } from "../../components/common/UserDetails/UserDetails";
// import Navbar from "../../components/common/Navbar/Navbar";
import "./Users.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome } from "@fortawesome/free-solid-svg-icons";

export default function UsersPage() {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/app");
  };

  return (
    <Layout className="root__container">
      <div className="user-detail__container">
        <div className="user-btn__container">
          <UserDetails />
        </div>
        <FontAwesomeIcon className="nav-app-icon" onClick={handleNavigate} icon={faHome} />
      </div>
      <Layout className="outlet__container">
        {/* Redirect to /users if on the base users path */}
        <UserList />
        <Outlet />
      </Layout>
    </Layout>
  );
}
