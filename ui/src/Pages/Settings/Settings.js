import Sidebar from "../../components/Sidebar/Sidebar";
import { Outlet } from "react-router-dom";
import { Layout } from "antd";

export default function SettingsPage() {
  return (
    <Layout className="root__container">
      <Sidebar />
      <Layout className="outlet__container">
        <Outlet />
      </Layout>
    </Layout>
  );
}
