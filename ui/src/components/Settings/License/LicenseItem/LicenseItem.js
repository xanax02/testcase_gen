import React from "react";
import GetStatusComponent from "../StatusComponent/StatusComponent";
const formatLicenseDate = require("../../../../libs/licenseUtils");

const LicenseItem = ({ licenseItem, selectedIndex, onClick }) => {
  const isExpired = ["expired", "deactivated"].includes(licenseItem.state);
  const isSelected = licenseItem.id === selectedIndex; // Check if the current license is selected

  return (
    <div>
      <div
        className={`LicenseItems ${isExpired ? "expired" : ""} ${
          isSelected ? "selected" : ""
        }`}
        onClick={() => !isExpired && onClick(licenseItem)} // Trigger only if not expired
        style={{
          cursor: isExpired ? "not-allowed" : "pointer",
        }}
      >
        <div className="License_state">
          <div className="License_type">Standard License</div>
          <div className="License_date">
            {formatLicenseDate(
              licenseItem.state,
              licenseItem.start_date,
              licenseItem.expiry_date,
            )}
          </div>
        </div>
        <div className="LicenseIcon">
          <GetStatusComponent status={licenseItem.state} />
        </div>
      </div>
    </div>
  );
};

export default LicenseItem;
