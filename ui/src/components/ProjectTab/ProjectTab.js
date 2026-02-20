import React, { useEffect } from "react";
import { theme, Spin } from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  selectDetails,
  selectMembersRole,
  selectRagResource,
  selectLoadingUpdate,
  selectRagStatus,
} from "../../store/selectors/RagSelectors";
import {
  fetchRagResourceDetails,
  clearRagResource,
} from "../../store/actions/RagActions";
import ProjectInfo from "../ProjectInfo/ProjectInfo";
import RagResourcesCollapsible from "../RagResourceCollapsable/RagResourceCollapsable";
import Spinner from "../common/Spinner/Spinner"; // Import the custom Spinner component
import "./ProjectTab.scss";
import constants from "../../constants";
import { CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";
import InfoTooltip from "../common/InfoTooltip";

const ProjectTab = ({ projectDetails }) => {
  const { token } = theme.useToken();
  const dispatch = useDispatch();

  // Access rag_resources, rag_resource, and loader from Redux
  const ragResources = useSelector(
    (state) => selectDetails(state)?.rag_resources
  );
  const ProjectId = useSelector((state) => selectDetails(state)?.id);
  const project_status = useSelector((state) => selectDetails(state)?.status);
  const rag_details = useSelector(selectRagResource);
  const loader = useSelector(selectLoadingUpdate);
  const role = useSelector(selectMembersRole);
  // const [tabItems, setTabItems] = useState([]);
  const ragStatus = useSelector(selectRagStatus);
  // console.log("statussss", ragStatus);

  // Function to render status indicator
  const renderStatusIndicator = () => {
    if (ragStatus === "loading") {
      return <Spin size="small" style={{ marginRight: 8 }} />;
    }

    if (ragStatus === "success" || project_status === "processed") {
      return (
        <CheckCircleOutlined style={{ color: "#52c41a", marginRight: 8 }} />
      );
    }

    if (
      ragStatus === "error" ||
      (project_status === "un-processed" && ragResources)
    ) {
      return (
        <CloseCircleOutlined style={{ color: "#f5222d", marginRight: 8 }} />
      );
    }

    return null;
  };

  useEffect(() => {
    if (ragResources) {
      dispatch(fetchRagResourceDetails(ragResources));
    } else {
      dispatch(clearRagResource());
    }

    // Conditionally set tab items based on role
    const items = [
      {
        key: "1",
        label: (
          <div style={{ display: 'flex', alignItems: 'center' }}>
            Project Information
            <InfoTooltip content="General details and configuration for this project." />
          </div>
        ),
        children: loader ? (
          <Spinner text={constants.RAG.LOADER} color="blue" />
        ) : (
          <ProjectInfo projectDetails={projectDetails} />
        ),
        style: {
          marginBottom: 24,
          background: token.colorFillAlter,
          borderRadius: token.borderRadiusLG,
          border: "none",
        },
      },
    ];

    if (role !== constants.RAG.LABELS.ROLE[1]) {
      items.push({
        key: "2",
        label: (
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span>RAG Resource</span>
            {renderStatusIndicator()}
            <InfoTooltip content="Manage the documents and data sources used for Retrieval-Augmented Generation." />
          </div>
        ),
        children: (
          <RagResourcesCollapsible
            projectDetails={projectDetails}
            ragResource={rag_details}
            projectId={ProjectId}
          />
        ),
        style: {
          marginBottom: 24,
          background: token.colorFillAlter,
          borderRadius: token.borderRadiusLG,
          border: "none",
        },
      });
    }

    // setTabItems(items);
  }, [ragResources, role, projectDetails, ragStatus]); // Add ragStatus to dependencies

  return (
    <div className="project-details-content">
      <div className="project_details">
        <div className="card card-project-info">
          <ProjectInfo projectDetails={projectDetails} />
        </div>
        {role !== constants.RAG.LABELS.ROLE[1] && (
          <div className="card card-rag-info">
            <RagResourcesCollapsible
              projectDetails={projectDetails}
              ragResource={rag_details}
              projectId={ProjectId}
            />
          </div>
        )}
        {/* <Collapse
          bordered={false}
          accordion
          defaultActiveKey={["1"]}
          expandIcon={({ isActive }) => (
            <CaretRightOutlined rotate={isActive ? 90 : 0} />
          )}
          style={{
            background: token.colorBgContainer,
          }}
          items={tabItems}
        /> */}
      </div>
    </div>
  );
};

export default ProjectTab;