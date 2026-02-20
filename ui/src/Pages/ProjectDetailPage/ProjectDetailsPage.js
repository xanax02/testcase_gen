import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Tabs, Spin, ConfigProvider } from "antd";
import {
  fetchRagResourceDetails,
  loadProjectDetails,
  loadMemberDetails,
} from "../../store/actions/RagActions";
import Disclaimer from "../../components/common/Disclaimer/Disclaimer";
import "./ProjectDetailsPage.scss";
import { useParams } from "react-router-dom";
import {
  selectDetails,
  selectRagLoading,
  selectRagResource,
  selectMembersRole,
} from "../../store/selectors/RagSelectors";
import constants from "../../constants";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import ProjectTab from "../../components/ProjectTab/ProjectTab";
import MembersTab from "../../components/MembersTab/MembersTab";
import RagInfoTab from "../../components/RagInfoTable/RagInfoTable";

const ProjectDetailsPage = () => {
  const dispatch = useDispatch();
  const params = useParams();
  const id = params.id;
  const projects = useSelector(selectDetails);
  const project_status = useSelector(selectDetails)?.status;
  const resource_type = useSelector(selectRagResource)?.resource_type; // Renamed for clarity
  const isLoading = useSelector(selectRagLoading);
  const role = useSelector(selectMembersRole);

  const [isDisclaimerClosed, setIsDisclaimerClosed] = useState(false);

  useEffect(() => {
    if (id) {
      dispatch(loadProjectDetails(id));
      dispatch(loadMemberDetails(id));
    }
  }, [id, dispatch]);

  // Fetch rag resource details when rag_resource changes
  useEffect(() => {
    if (project_status == "processed" && selectRagResource) {
      dispatch(fetchRagResourceDetails(selectRagResource));
    }
  }, [selectRagResource, dispatch]);

  // Fetch rag resource details when rag_resource changes
  useEffect(() => {
    if (project_status === "processed" && selectRagResource) {
      dispatch(fetchRagResourceDetails(selectRagResource));
    }
  }, [selectRagResource]);

  if (isLoading) return <Spin size="large" />;

  // Tab items array with conditional RagInfo tab
  const tabItems = [
    {
      key: "projectInfoTab",
      label: <div className="tab-label">Project Details</div>,
      children: <ProjectTab projectDetails={projects} />, // Using ProjectTab Component
    },
    {
      key: "membersTab",
      label: <div className="tab-label">Members</div>,
      children: (
        <MembersTab
          teamMembers={projects?.team_members || []}
          projectDetails={projects}
        />
      ), // Using MembersTab Component
    },
  ];

  // Conditionally add the RagInfo tab
  if (
    resource_type === constants.RAG.TYPE.TEXT ||
    role !== constants.RAG.LABELS.ROLE[1]
  ) {
    tabItems.push({
      key: "RagInfo",
      label: <div className="tab-label">RagInfo</div>,
      children: <RagInfoTab />, // Using RagInfoTab Component
    });
  }

  const handleDisclaimerClose = () => {
    setIsDisclaimerClosed(true);
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#7453c8",
        },
      }}
    >
      <div key={resource_type} className="project-details-page">
        <div
          className={`disclaimer-testcase ${
            isDisclaimerClosed ? "no-display" : ""
          }`}
        >
          <Disclaimer center={true} closeHandler={handleDisclaimerClose} />
        </div>
        <div className="breadcrumbs">
          <Breadcrumbs projectDetails={projects} />
        </div>
        <div className="project-tabs-container">
          <Tabs
            defaultActiveKey="projectInfoTab"
            items={tabItems}
            tabBarStyle={{ display: "flex", justifyContent: "flex-start" }}
          />
        </div>
      </div>
    </ConfigProvider>
  );
};

export default ProjectDetailsPage;
