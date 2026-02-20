import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Tabs, Spin } from "antd";
import Breadcrumbs from "../Breadcrumbs/Breadcrumbs";
import {
  fetchRagResourceDetails,
  loadProjectDetails,
  loadMemberDetails,
  setJsonFileData,
  setRagInfoDataCount,
} from "../../store/actions/RagActions";
import ProjectTab from "../ProjectTab/ProjectTab";
import MembersTab from "../MembersTab/MembersTab";
import RagInfoTab from "../RagInfoTable/RagInfoTable"; // Import RagInfoTab
import Disclaimer from "../../components/common/Disclaimer/Disclaimer";
import "./ProjectDetails.scss";
import { useParams } from "react-router-dom";
import {
  selectDetails,
  selectRagLoading,
  selectRagResource,
  selectMembersRole,
} from "../../store/selectors/RagSelectors";
import constants from "../../constants";
import InfoTooltip from "../common/InfoTooltip";

const ProjectDetails = () => {
  const dispatch = useDispatch();
  const params = useParams();
  const id = params.id;
  const projects = useSelector(selectDetails);
  const project_status = useSelector(selectDetails)?.status;
  const resource_type = useSelector(selectRagResource)?.resource_type; // Renamed for clarity
  const isLoading = useSelector(selectRagLoading);
  const role = useSelector(selectMembersRole);
  const [isDisclaimerClosed, setIsDisclaimerClosed] = useState(false);

  const ragInfoTablePermission = useMemo(() => {
    if (projects?.rag_update === 2) {
      return true;
    } else if (projects?.rag_update === 1) {
      return role === constants.RAG.LABELS.ROLE[0];
    }
    return false;
  }, [projects]);

  useEffect(() => {
    if (id) {
      dispatch(loadProjectDetails(id));
      dispatch(loadMemberDetails(id));
      dispatch(setJsonFileData(null));
      dispatch(setRagInfoDataCount(0));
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
      label: <div className="tab-label">Project Information</div>,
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
  if (ragInfoTablePermission) {
    tabItems.push({
      key: "RagInfo",
      label: (
        <div className="tab-label" style={{ display: 'flex', alignItems: 'center' }}>
          RagInfo
          <InfoTooltip content="Manage Retrieval-Augmented Generation (RAG) resources used to provide context to the AI." />
        </div>
      ),
      children: <RagInfoTab />, // Using RagInfoTab Component
    });
  }

  const handleDisclaimerClose = () => {
    setIsDisclaimerClosed(true);
  };

  return (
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
  );
};

export default ProjectDetails;
