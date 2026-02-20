import React, { useState, useEffect } from "react";
import { Select, Button, Modal, message } from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  loadUserList,
  addMembers,
  loadProjectMembers,
  searchProjectMembers,
  clearSearchProjectMembersResults,
} from "../../store/actions/RagActions";
import "./MembersTab.scss";
import MembersListTable from "./MembersList/MembersList";
import {
  selectDetails,
  selectUsers,
  selectSetTotalMembers,
  selectSearchResults,
  selectMembersRole,
  selectIsMembersloading,
} from "../../store/selectors/RagSelectors";
import PaginationComponent from "../common/pagination/pagination";
import SearchUser from "../UserList/Search/SearchUser";
import constants from "../../constants";

const { Option } = Select;

const MembersTab = (projectDetails) => {
  const dispatch = useDispatch();
  const user_list = useSelector(selectUsers);
  const project_id = useSelector(selectDetails);
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [selectedRole, setSelectedRole] = useState(constants.RAG.LABELS.ROLE[1]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const id = project_id.id;
  const totalMembers = useSelector(selectSetTotalMembers);
  const [currentPage, setCurrentPage] = useState(1);
  const searchMemberResult = useSelector(selectSearchResults);
  const pageSize = 10;
  const [isSearchActive, setIsSearchActive] = useState(false);
  const members_loading = useSelector(selectIsMembersloading);
  const role = useSelector(selectMembersRole); // Get the role from the state


  // Fetch user list
  useEffect(() => {
    dispatch(loadUserList());
  }, []);

  // Separate useEffect for pagination
  useEffect(() => {
    if (id && !isSearchActive) {
      const offset = (currentPage - 1) * pageSize;
      dispatch(loadProjectMembers(id, { limit: pageSize, offset }));
    }
  }, [currentPage, id, isSearchActive, pageSize, dispatch]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleAddMember = () => {
    if (!selectedMembers.length || !selectedRole) {
      message.warning("Please select at least one member and a role.");
      return;
    }

    if (!id) {
      message.error("Project ID is missing.");
      return;
    }

    dispatch(addMembers({ projectId: id, selectedMembers, selectedRole }));

    setIsModalVisible(false);
    setSelectedMembers([]);
    setSelectedRole(constants.RAG.LABELS.ROLE[1]);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setSelectedMembers([]);
    setSelectedRole(constants.RAG.LABELS.ROLE[1]);
  };

  // Handle search results
  const handleSearchResults = (searchTerm) => {
    if (searchTerm) {
      // Dispatch search action
      dispatch(searchProjectMembers(id, searchTerm));
      setIsSearchActive(true);
      setCurrentPage(1); // Reset to first page when searching
    } else {
      // If search term is empty, clear search results and reset to default view
      dispatch(clearSearchProjectMembersResults());
      setIsSearchActive(false);
      setCurrentPage(1);   // Reset to first page and load members
      dispatch(loadProjectMembers(id, { limit: pageSize, offset: 0 }));
    }
  };

  return (
    <div className="project-members-content">
      <div className="heading">
        <div className="project-header">Project Members</div>

        {/* Conditionally render the Add Member button based on the role */}
        {role === constants.RAG.LABELS.ROLE[0] && (
          <Button
            className="add-member-btn"
            onClick={() => setIsModalVisible(true)}
          >
            Add Member
          </Button>
        )}
      </div>

      <div className="search-project-members">
        <SearchUser
          onSearch={handleSearchResults}
          placeholder="Search Members"
          debounceTime={350}
        />
      </div>
      <div className="member-table">
        {/* Pass project_id to MembersListTable */}
        <MembersListTable
          projectId={id}
          projectName={projectDetails.projectDetails.project_name}
          members={isSearchActive ? searchMemberResult : null}
          isMembersLoading={members_loading}
        />
      </div>

      <Modal
        visible={isModalVisible}
        title="Add Member"
        onOk={handleAddMember} // Explicitly ensuring it's passed as a function
        onCancel={handleCancel} // Same for cancel
        className="project-creation-modal members"
        width={1035}
        footer={[
          <Button className="Cancel" key="cancel" onClick={handleCancel}>
            Cancel
          </Button>,
          <Button
            className="save_button"
            key="save"
            onClick={handleAddMember}
          >
            Add
          </Button>,
        ]}
      >
        <div className="DetailsContainer">
          <div className="projectname">
            <div className="pname">Select Member</div>
            <div className="pdetail">
              <Select
                mode="multiple"
                showSearch // Enables search box
                optionFilterProp="children" // Tells Select to filter options by what's rendered (i.e., username)
                placeholder="Select Member(s)"
                value={selectedMembers}
                onChange={(values) => setSelectedMembers(values)}
                style={{ width: "100%" }}
                dropdownStyle={{ maxHeight: 150, overflowY: "auto" }}
              >
                {user_list && user_list.length > 0 ? (
                  user_list.map((user) => (
                    <Option key={user.id} value={user.id}>
                      {user.username}
                    </Option>
                  ))
                ) : (
                  <Option disabled>No users available</Option>
                )}
              </Select>
            </div>
          </div>
          <div className="projectDescription">
            <div className="pdname">Select Role</div>
            <div className="pd-detail">
              <Select
                placeholder="Select Role"
                value={selectedRole}
                onChange={(value) => setSelectedRole(value)}
                style={{ width: "100%" }}
              >
                <Option value={constants.RAG.LABELS.ROLE[1]}>Member</Option>
                <Option value={constants.RAG.LABELS.ROLE[0]}>Owner</Option>
              </Select>
            </div>
          </div>
        </div>
      </Modal>
      <div className="pagination">
        {!isSearchActive && (
          <PaginationComponent
            totalItems={totalMembers}
            pageSize={pageSize}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
};

export default MembersTab;
