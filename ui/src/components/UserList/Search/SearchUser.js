import React, { useState, useMemo, useEffect, useCallback } from "react";
import { Input } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import debounce from "lodash.debounce";
import "./SearchUser.scss";
import InfoTooltip from "../../common/InfoTooltip";

const SearchUser = ({
  onSearch,
  placeholder = "Search or filter results",
  debounceTime = 300,
  tooltipContent = "Search by username or email address to filter the list.",
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Modify handleSearch to directly take a value
  const handleSearch = useCallback(
    (value) => {
      setSearchTerm(value);
      if (onSearch) {
        onSearch(value);
      }
    },
    [onSearch]
  );

  // Create a memoized debounced version of handleSearch
  const debouncedSearch = useMemo(() => {
    return debounce(handleSearch, debounceTime);
  }, [handleSearch, debounceTime]);

  // Handle input change
  const onChangeSearch = (e) => {
    const value = e.target.value;
    // Immediately update the input value
    setSearchTerm(value);
    // Trigger debounced search
    debouncedSearch(value);
  };

  // Clean up debounced function on component unmount
  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  return (
    <div className="search-bar-container" style={{ display: 'flex', alignItems: 'center' }}>
      <div style={{ flex: 1 }}>
        <Input
          placeholder={placeholder}
          value={searchTerm}
          onChange={onChangeSearch}
          className="search-input"
          suffix={
            <div className="search-button">
              <FontAwesomeIcon icon={faSearch} className="search-icon" />
            </div>
          }
        />
      </div>
      {tooltipContent && (
        <div style={{ marginLeft: '8px' }}>
          <InfoTooltip content={tooltipContent} />
        </div>
      )}
    </div>
  );
};

export default SearchUser;
