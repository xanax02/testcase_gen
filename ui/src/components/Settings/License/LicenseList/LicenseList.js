import React, { useEffect } from "react";
import PaginationComponent from "../../../common/pagination/pagination";
import { useDispatch, useSelector } from "react-redux";
import {
  setActiveLicense,
  setActiveLicenseIndex,
} from "../../../../store/actions/licenseActions";
import LicenseItem from "../LicenseItem/LicenseItem"; // Import LicenseItem component
import _ from "lodash";
import { selectLicenseIndex } from "../../../../store/selectors/licenseSelector";
import "./LicenseList.scss";

const LicenseList = ({
  licenses,
  currentPage,
  onPageChange,
  totalItems,
  limit,
}) => {
  const dispatch = useDispatch();
  const selectedIndex = useSelector(selectLicenseIndex); // Retrieve the currently selected license index

  useEffect(() => {
    if (!_.isEmpty(licenses)) {
      // Automatically set the first active or installed license
      const firstActiveOrInstalled =
        licenses.find((license) => license.state === "active") ||
        licenses.find((license) => license.state === "installed");

      if (firstActiveOrInstalled) {
        dispatch(setActiveLicense(firstActiveOrInstalled));
        dispatch(setActiveLicenseIndex(firstActiveOrInstalled.id));
      }
    }
  }, [licenses, dispatch]);

  // Handle clicking a license
  const handleItemClick = (licenseItem) => {
    if (!["expired", "deactivated"].includes(licenseItem.state)) {
      dispatch(setActiveLicense(licenseItem)); // Update active license
      dispatch(setActiveLicenseIndex(licenseItem.id)); // Update selected index
    }
  };

  return (
    <div className="Listing">
      <div className="License_List">
        {!_.isEmpty(licenses) ? (
          _.map(licenses, (licenseItem) => (
            <LicenseItem
              key={licenseItem.id} // Use id as the key
              licenseItem={licenseItem}
              selectedIndex={selectedIndex} // Pass the current selected index
              onClick={handleItemClick} // Pass the click handler
            />
          ))
        ) : (
          <p>No licenses available.</p>
        )}
      </div>

      {/* Pagination component */}
      <div className="pagination">
        <PaginationComponent
          totalItems={totalItems} // Total items to paginate
          pageSize={limit} // Items per page
          currentPage={currentPage} // Current page
          onPageChange={onPageChange} // Page change handler
        />
      </div>
    </div>
  );
};

export default LicenseList;
