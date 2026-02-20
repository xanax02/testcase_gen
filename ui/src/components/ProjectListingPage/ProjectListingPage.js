import React, { useState, useEffect } from "react";
import { Input } from "antd";
import "./ProjectListingPage.scss";
import ProjectListingTable from "../ProjectListingTable/ProjectListingTable";
import ProjectDetails from "../ProjectDetails/ProjectDetails";
import Breadcrumbs from "../Breadcrumbs/Breadcrumbs";
import PaginationComponent from "../common/pagination/pagination";
import ProjectCreationModal from "../ProjectCreationModal/ProjectCreationModal";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import {
  loadProjectList,
  createProject,
  searchProject,
  clearSearchResults,
} from "../../store/actions/RagActions";
import {
  selectTotalCount,
  selectRagLoading,
  selectDetails,
  selectRagProjects,
} from "../../store/selectors/RagSelectors";
import { callToast } from "../../components/common/Toast/toastHelper";
import constants from "../../constants";
import InfoTooltip from "../common/InfoTooltip";

const ProjectListingPage = () => {
  const { Search } = Input;
  const dispatch = useDispatch();
  const location = useLocation();

  const name = useSelector(selectDetails);
  const projects = useSelector(selectRagProjects);
  const totalProjects = useSelector(selectTotalCount);
  const projectLoading = useSelector(selectRagLoading);
  const searchResults = useSelector(
    (state) => state.RagReducer.searchResults || []
  );
  const searchTotalCount = useSelector(
    (state) => state.RagReducer.searchTotalCount
  );

  const isMyProjectsPage = location.pathname.includes("my-projects");
  const isListingPage =
    location.pathname === "/app/projects" ||
    location.pathname === "/app/my-projects";

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("-created_at");
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const pageSize = 10;

  // Fetch project list
  useEffect(() => {
    if (isListingPage) {
      const offset = (currentPage - 1) * pageSize;
      dispatch(
        loadProjectList({
          limit: pageSize,
          offset,
          isMyProjectsPage,
          sortBy,
        })
      );
    }
  }, [currentPage, sortBy, dispatch, isMyProjectsPage, isListingPage]);

  // Page change handler

  const handlePageChange = (page) => {
    setCurrentPage(page);
    const offset = (page - 1) * pageSize;
    if (isSearchActive) {
      dispatch(searchProject(searchTerm, isMyProjectsPage, pageSize, offset));
    } else {
      dispatch(
        loadProjectList({ limit: pageSize, offset, sortBy, isMyProjectsPage })
      );
    }
  };

  // Sort change handler
  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
    setCurrentPage(1);
  };

  // Search handler
  const handleSearch = (value) => {
    if (value) {
      setSearchTerm(value);
      setIsSearchActive(true);
      setCurrentPage(1); // Reset page to first for new search
      dispatch(searchProject(value, isMyProjectsPage, 10, 0)); // Include pagination
    } else {
      dispatch(clearSearchResults());
      setIsSearchActive(false);
      setSearchTerm("");
    }
  };

  // Open project creation modal
  const handleProjectCreation = () => {
    try {
      setIsModalOpen(true);
    } catch (error) {
      callToast(
        {
          title: constants.ERROR,
          description: constants.MODAL_ERROR,
        },
        constants.ERROR_TOAST
      );
    }
  };

  // Save new project
  const handleProjectSave = async (projectData) => {
    try {
      dispatch(createProject(projectData));
      setIsModalOpen(false);
      const offset = (currentPage - 1) * pageSize;
      dispatch(loadProjectList({ limit: pageSize, offset, sortBy }));
    } catch (error) {
      callToast(
        {
          title: constants.ERROR,
          description: error.message,
        },
        constants.ERROR_TOAST
      );
    }
  };

  // Display projects: search results or full list
  const displayProjects = isSearchActive ? searchResults : projects;

  // if (projectLoading) return <Spinner text="Loading" color="blue" />;

  // Early return for non-listing pages
  if (!isListingPage) return <ProjectDetails projectName={name} />;

  return (
    <div className="page_container">
      <div className="project-container">
        <div className="navbar-project">
          <Breadcrumbs />
        </div>
        <div className="header-container">
          <div className="header-title" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            Projects
            <InfoTooltip content="Workspaces where you can manage knowledge bases, configure LLMs, and control team access." />
          </div>
          {!isMyProjectsPage && (
            <button
              className="add-project-btn"
              onClick={handleProjectCreation}
              aria-label="Add New Project"
            >
              Add Project
            </button>
          )}
        </div>
        <div className="search-bar">
          <Search
            placeholder="Search by Project Name"
            onSearch={handleSearch}
            allowClear
            aria-label="Search projects"
          />
        </div>
        <div className="project-table">
          <ProjectListingTable
            data={displayProjects}
            onSortChange={handleSortChange}
            currentPage={currentPage}
            sortBy={sortBy}
            isMyProjectsPage={isMyProjectsPage}
            isLoading={projectLoading} // Pass the loading state
          />
        </div>
        <div className="pagination">
          <PaginationComponent
            totalItems={isSearchActive ? searchTotalCount : totalProjects}
            pageSize={pageSize}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        </div>
        <ProjectCreationModal
          open={isModalOpen}
          setOpen={setIsModalOpen}
          title="Add New Project"
          onSave={handleProjectSave}
        />
      </div>
    </div>
  );
};

export default ProjectListingPage;
