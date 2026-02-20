import React, { useState } from "react";
import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Table,
  Dropdown,
  Menu,
  Tooltip,
  Modal,
  ConfigProvider,
  message,
} from "antd";
import { MoreOutlined, WarningOutlined } from "@ant-design/icons";
import {
  loadProjectList,
  deleteProject,
  setProjectDetails,
} from "../../store/actions/RagActions";
import { formatDate } from "../../libs/moment";
import "./ProjectListingTable.scss";
import InfoTooltip from "../common/InfoTooltip";

const ProjectListingTable = ({
  data,
  onSortChange,
  isMyProjectsPage,
  isLoading,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const formattedData = data.map((project) => ({
    key: project.id,
    ProjectName: project.project_name,
    ProjectDescription: project.description,
    CreatedAt: project.created_at,
    CreatedBy: project.created_by_username,
    originalProject: project,
  }));

  const fieldMapping = {
    CreatedAt: "created_at",
  };

  const handleHrefClick = (e, record) => {
    e.preventDefault();
    if (e.currentTarget.getAttribute("href") === "#delete") {
      setSelectedProject(record);
      setIsModalOpen(true);
    }
  };

  const handleConfirmDelete = async () => {
    try {
      dispatch(deleteProject(selectedProject.key));
      dispatch(
        loadProjectList({
          limit: 9,
          offset: 0,
          sortBy: "-created_at",
        })
      );
      setIsModalOpen(false);
    } catch (error) {
      message.error("Failed to delete the project. Please try again.");
    }
  };

  const handleCancelDelete = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="project-table-container">
      {/* Show Spinner when isLoading is true */}
      <div id="loading">
        {isLoading ? (
          <Table
            loading
            dataSource={formattedData}
            pagination={false}
            size="middle"
          />
        ) : (
          <Table
            dataSource={formattedData}
            pagination={false}
            size="middle"
            scroll={{ x: "max-content", y: "calc(100vh - 300px)" }} // Add this line
            onChange={(pagination, filters, sorter) => {
              if (sorter.field && sorter.order) {
                const sortField = fieldMapping[sorter.field] || sorter.field;
                const sortBy =
                  sorter.order === "ascend" ? sortField : `-${sortField}`;
                onSortChange(sortBy);
              }
            }}
          >
            <Table.Column
              title={<div className="project-name-title">Project Name</div>}
              dataIndex="ProjectName"
              key="ProjectName"
              width={"25%"}
              ellipsis
              align="left"
              render={(text, record) => (
                <Tooltip title={text}>
                  <a
                    href={
                      isMyProjectsPage
                        ? `/app/my-projects/${record.key}`
                        : `/app/projects/${record.key}`
                    }
                    onClick={(e) => {
                      try {
                        e.preventDefault(); // Ensure navigation is always prevented
                        if (!record.originalProject) {
                          message.error(
                            "Project details are missing. Unable to navigate."
                          );
                          return;
                        }

                        // Set project details before navigation
                        dispatch(setProjectDetails(record.originalProject));

                        // Navigate to the appropriate project page
                        navigate(
                          isMyProjectsPage
                            ? `/app/my-projects/${record.key}`
                            : `/app/projects/${record.key}`
                        );
                      } catch (error) {
                        message.error(error);
                      }
                    }}
                    className="project-link"
                  >
                    {text}
                  </a>
                </Tooltip>
              )}
            />

            <Table.Column
              title="Description"
              dataIndex="ProjectDescription"
              key="ProjectDescription"
              width={"20%"}
              align="left"
              render={(text) => (
                <Tooltip title={text}>
                  <div
                    style={{
                      // width: "550px",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      textAlign: "left",
                    }}
                  >
                    {text}
                  </div>
                </Tooltip>
              )}
            />
            <Table.Column
              title="Created at"
              dataIndex="CreatedAt"
              key="CreatedAt"
              sorter={true}
              width={"25%"} // Add fixed width
              align="center" // Ensure consistent alignment
              render={(text) => <span>{formatDate(text)}</span>}
            />
            <Table.Column
              title={
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  Created by
                  <InfoTooltip content="The user who created this project and has owner privileges." />
                </div>
              }
              key="CreatedByAndAction"
              width={"15%"} // Keep this width consistent with the render content
              align="center" // Ensure consistent alignment
              render={(text, record) => (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div style={{ textAlign: "center", flex: 1 }}>
                    <Tooltip title={record.CreatedBy}>
                      <span>{record.CreatedBy}</span>
                    </Tooltip>
                  </div>
                  <div style={{ flexShrink: 0 }}>
                    <Dropdown
                      overlay={
                        <Menu>
                          <Menu.Item key="view">
                            <span
                              onClick={() => {
                                dispatch(
                                  setProjectDetails(record.originalProject)
                                );
                                navigate(
                                  isMyProjectsPage
                                    ? `/app/my-projects/${record.key}`
                                    : `/app/projects/${record.key}`
                                );
                              }}
                              style={{ cursor: "pointer", color: "inherit" }}
                            >
                              View / Edit
                            </span>
                          </Menu.Item>
                          {!isMyProjectsPage && (
                            <Menu.Item key="delete">
                              <a
                                href="#delete"
                                onClick={(e) => handleHrefClick(e, record)}
                              >
                                Delete
                              </a>
                            </Menu.Item>
                          )}
                        </Menu>
                      }
                      trigger={["click"]}
                      placement="bottomRight"
                    >
                      <MoreOutlined
                        style={{
                          fontSize: "20px",
                          cursor: "pointer",
                        }}
                      />
                    </Dropdown>
                  </div>
                </div>
              )}
            />
          </Table>
        )}
      </div>

      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#7453C8",
          },
        }}
      >
        <Modal
          className="common-modal-delete"
          centered
          open={isModalOpen}
          title={
            <p>
              <WarningOutlined /> Confirm Delete
            </p>
          }
          onOk={handleConfirmDelete}
          okText="Delete"
          onCancel={handleCancelDelete}
        >
          <p>
            Do you want to delete{" "}
            <strong>{selectedProject?.ProjectName}</strong> permanently?
          </p>
        </Modal>
      </ConfigProvider>
    </div>
  );
};

ProjectListingTable.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      project_name: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      created_at: PropTypes.string.isRequired,
      created_by_username: PropTypes.string.isRequired,
    })
  ).isRequired,
  onSortChange: PropTypes.func.isRequired,
  isMyProjectsPage: PropTypes.bool.isRequired,
  isLoading: PropTypes.bool.isRequired, // Ensure isLoading is properly validated
};

export default ProjectListingTable;
