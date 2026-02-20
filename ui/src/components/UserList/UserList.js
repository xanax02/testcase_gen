import React, { useEffect, useState } from "react";
import "./UserList.scss";
// import Breadcrumbs from "../Breadcrumbs/Breadcrumbs";
import UserTable from "./Table/UserTable";
import SearchUser from "./Search/SearchUser";
// import Navbar from "../common/Navbar/Navbar";
import PaginationComponent from "../common/pagination/pagination";
import { loadDataUsageList } from "../../store/actions/dataUsageAction";
import {
  searchDataUsage,
  clearSearchResults,
} from "../../store/actions/dataUsageAction";
import { useDispatch, useSelector } from "react-redux";
import { selectDataUsageList } from "../../store/selectors/datausageSelector";

const UserList = () => {
  const dispatch = useDispatch();
  const totalItems = useSelector((state) => state.dataUsageReducer.totaluser);
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10; // Set the fixed number of items per page as 10

  const dataUsageList = useSelector(selectDataUsageList);
  const searchResults = useSelector(
    (state) => state.dataUsageReducer.searchResults || []
  );
  const [isSearchActive, setIsSearchActive] = useState(false);

  // Effect for loading initial data or paginated data
  useEffect(() => {
    // If not in search mode, load regular data usage list
    if (!isSearchActive) {
      const offset = (currentPage - 1) * limit;
      dispatch(loadDataUsageList({ limit, offset, page: currentPage }));
    }
  }, [dispatch, currentPage, limit, isSearchActive]);

  const handlePageChange = (page) => {
    setCurrentPage(page); // Update currentPage when the user clicks a page
  };

  // Handle search results
  const handleSearchResults = (searchTerm) => {
    if (searchTerm) {
      // Dispatch search action
      dispatch(searchDataUsage(searchTerm));
      setIsSearchActive(true);
      setCurrentPage(1); // Reset to first page when searching
    } else {
      // If search term is empty, clear search results and reset to default view
      dispatch(clearSearchResults());
      setIsSearchActive(false);
    }
  };

  // Determine which data to display
  const displayData = isSearchActive ? searchResults : dataUsageList;

  return (
    <>
      <div className="navbar-user">{/* <Navbar /> */}</div>
      <div className="user-container">
        <div className="header-container">Users</div>
        <div className="search-bar">
          <SearchUser
            onSearch={handleSearchResults}
            placeholder="Search users"
            debounceTime={350}
          />
        </div>
        <div className="user-table">
          <UserTable data={displayData} />
        </div>
        {!isSearchActive && (
          <div className="pagination">
            <PaginationComponent
              totalItems={totalItems}
              pageSize={limit}
              currentPage={currentPage}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default UserList;
