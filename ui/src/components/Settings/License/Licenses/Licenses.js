import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadLicenseList } from "../../../../store/actions/licenseActions";
import "./Licenses.scss";
import Breadcrumbs from "../../../common/Breadcrumbs/Breadcrumbs";
import LicenseContent from "../LicenseContent/LicenseContent";
import Spinner from "../../../common/Spinner/Spinner";
import {
  selectLicenses,
  selectIsLoading,
  setTotalCount,
} from "../../../../store/selectors/licenseSelector";
import LicenseUploadModal from "../UploadModal/LicenseUploadModal";
import LicenseList from "../LicenseList/LicenseList"; // Import LicenseList component

const Licenses = () => {
  const dispatch = useDispatch();

  // Use selectors to get data from Redux state
  const licenses = useSelector(selectLicenses);
  const isLoading = useSelector(selectIsLoading);
  const totalItems = useSelector(setTotalCount);
  // Total number of licenses, update this based on your API response
  const [isUploading, setIsUploading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const limit = 5; // Set the fixed number of items per page as 5

  // Fetch the license list when the page changes
  useEffect(() => {
    const offset = (currentPage - 1) * limit; // Calculate offset based on the current page
    dispatch(loadLicenseList({ limit, offset, page: currentPage })); // Pass limit, offset, and page to the API
  }, [dispatch, currentPage, limit]); // Re-run effect whenever currentPage changes

  const handlePageChange = (page) => {
    setCurrentPage(page); // Update currentPage when the user clicks a page
  };

  if (isLoading) {
    return <Spinner text="Loading" color="blue" />;
  }

  return (
    <div className="licenses-page">
      <div className="breadcrumbs_container">
        <Breadcrumbs />
      </div>

      <div className="Header_Container">
        <div className="heading">Licenses</div>
        <div className="upload">
          <LicenseUploadModal
            title="Upload License"
            UploadText="Supported file: .lic"
            isUploading={isUploading} // Pass upload status
            setIsUploading={setIsUploading} // Pass callback to update status
          />
        </div>
      </div>

      <div className="Content_Container">
        <LicenseContent />
        <LicenseList
          licenses={licenses}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          totalItems={totalItems} // Pass the total number of licenses to LicenseList
          limit={limit} // Pass the limit to LicenseList
        />
      </div>
    </div>
  );
};

export default Licenses;
