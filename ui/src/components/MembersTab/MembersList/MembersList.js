import React, { useEffect } from "react";
import PropTypes from "prop-types";
import { Table, Tooltip, Dropdown, Menu, Modal, ConfigProvider, Select, Button } from "antd";
import { MoreOutlined, WarningOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { loadProjectMembers, removeProjectMember, updateProjectMemberRole } from "../../../store/actions/RagActions";
import { selectMembersList,selectMembersRole } from "../../../store/selectors/RagSelectors";
import { formatDate } from "../../../libs/moment";
import "./MembersList.scss";
import constants from "../../../constants";
import InfoTooltip from "../../common/InfoTooltip";

const MembersListTable = ({ projectId, projectName, members, isMembersLoading }) => {
  const dispatch = useDispatch();
  const defaultMembersList = useSelector(selectMembersList);
  const membersList = members || defaultMembersList;

  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedMember, setSelectedMember] = React.useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = React.useState(false);
  const [memberRole, setMemberRole] = React.useState(constants.RAG.LABELS.ROLE[1]);
  const role = useSelector(selectMembersRole ); // Get the role from the state
 
  useEffect(() => {
    if (!members && projectId) {
      dispatch(loadProjectMembers(projectId));
    }
  }, [projectId, dispatch, members]);

  const formattedData = membersList.map((member) => ({
    key: member.id,
    Username: member.username,
    Role: member.role,
    CreatedAt: member.created_at,
  }));

  const handleHrefClick = (e, record) => {
    e.preventDefault();
    const hrefValue = e.currentTarget.getAttribute("href");
    if (hrefValue === "#delete") {
      setSelectedMember(record); // Set the selected member to remove
      setIsModalOpen(true); // Open the modal
    } else if (hrefValue === "#view") {
      setSelectedMember(record);
      setMemberRole(record.Role);
      setIsViewModalOpen(true);
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedMember) return;

    try {
      dispatch(removeProjectMember(projectId, selectedMember.key));
      setIsModalOpen(false);
    } catch (_) {
      // message.error("Failed to remove the member. Please try again.");
    }
  };

  const handleCancelDelete = () => {
    setIsModalOpen(false);
  };

  const handleCancelView = () => {
    setIsViewModalOpen(false);
  };

  const handleRoleChange = (value) => {
    setMemberRole(value);
  };

  const handleConfirmRoleChange = () => {
    if (!selectedMember) return;

    dispatch(
      updateProjectMemberRole(projectId, selectedMember.key, memberRole)
    );
    setIsViewModalOpen(false);
  };

  return (
    <div className="project-table-container">
      <div id="loading">
        {isMembersLoading ? (
          <div>
            <Table loading dataSource={formattedData} pagination={false} size="middle" />
          </div>
        ) : (
          <Table  dataSource={formattedData} pagination={false} size="middle">
            <Table.Column
              title={constants.RAG.LABELS.TABLE[1]}
              dataIndex={constants.RAG.LABELS.TABLE[1]}
              key={constants.RAG.LABELS.TABLE[1]}
              width={250}
              ellipsis
              render={(text) => (
                <Tooltip title={text}>
                  <span>{text}</span>
                </Tooltip>
              )}
            />
            <Table.Column
              title={
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  {constants.RAG.LABELS.TABLE[2]}
                  <InfoTooltip content="Defines the user's access level and permissions for this project." />
                </div>
              }
              dataIndex={constants.RAG.LABELS.TABLE[2]}
              key={constants.RAG.LABELS.TABLE[2]}
              width={260}
              render={(text) => (
                <Tooltip title={text}>
                  <span>{text}</span>
                </Tooltip>
              )}
            />
            <Table.Column
              title={constants.RAG.LABELS.TABLE[0]}
              dataIndex={constants.RAG.LABELS.TABLE[0]}
              key={constants.RAG.LABELS.TABLE[0]}
              width={250}
              render={(text) => (
                <span>{formatDate(text)}</span>
              )}
            />
            <Table.Column
              title={<span style={{background: '#f5f5f5'}}></span>}
              key="dropdown"
              width={45}
              render={(_, record) => (
                role !== constants.RAG.LABELS.ROLE[1] && (
                  <Dropdown
                    overlay={
                      <Menu className="menu-class">
                        <Menu.Item key="view">
                          <a
                            href="#view"
                            onClick={(e) => handleHrefClick(e, record)}
                          >
                            View/Edit
                          </a>
                        </Menu.Item>
                        <Menu.Item key="delete">
                          <a
                            href="#delete"
                            onClick={(e) => handleHrefClick(e, record)}
                          >
                            Delete
                          </a>
                        </Menu.Item>
                      </Menu>
                    }
                    trigger={["click"]}
                    placement="bottomRight"
                  >
                    <span
                      onClick={(e) => e.preventDefault()}
                      id="click-option"
                    >
                      < MoreOutlined id="outlined" />
                    </span>
                  </Dropdown>
                )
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
              <WarningOutlined /> Confirm Removal
            </p>
          }
          onOk={handleConfirmDelete}
          okText="Remove"
          onCancel={handleCancelDelete}
        >
          <p>
            Do you want to Remove <strong>{selectedMember?.Username}</strong>{" "}
            from <strong>{projectName}</strong>
          </p>
        </Modal>

        <Modal
          className="common-modal-view"
          centered
          open={isViewModalOpen}
          title={<p>Member Details</p>}
          onCancel={handleCancelView}
          footer={[
            <Button key="cancel" onClick={handleCancelView}>
              Cancel
            </Button>,
            <Button
              key="confirm"
              type="primary"
              onClick={handleConfirmRoleChange}
            >
              Confirm
            </Button>,
          ]}
        >
          <p>
            <strong>Name:</strong> {selectedMember?.Username}
          </p>
          <p style={{ display: 'flex', alignItems: 'center' }}>
            <strong>Role:</strong>
            <InfoTooltip content="Select 'Owner' for full administrative access or 'Member' for standard access." />
            <Select
              style={{ marginLeft: '10px' }}
              id="role-selection"
              value={memberRole}
              onChange={handleRoleChange}
              options={[
                { value: constants.RAG.LABELS.ROLE[1], label: constants.RAG.LABELS.ROLE[1]},
                { value: constants.RAG.LABELS.ROLE[0], label: constants.RAG.LABELS.ROLE[0]}
              ]}
            />
          </p>
        </Modal>
      </ConfigProvider>
    </div>
  );
};

MembersListTable.propTypes = {
  projectId: PropTypes.string.isRequired,
};

export default MembersListTable;
