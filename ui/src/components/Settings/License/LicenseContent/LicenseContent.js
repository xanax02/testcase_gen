import React, { useState } from "react";
import PropTypes from "prop-types";
import { useSelector, useDispatch } from "react-redux";
import GetStatusComponent from "../StatusComponent/StatusComponent";
import CodeCopyBtn from "../../../copyCodeButton/copyCodeButton";
import LicenseActivation from "../LicenseActivation/LicenseActivation";
import { activateLicense } from "../../../../store/actions/licenseActions";
import {
  selectLicense,
  selectIsLicenseLoading,
} from "../../../../store/selectors/licenseSelector";
import "./LicenseContent.scss";
import KeyValueDisplay from "../../../common/KeyValueDisplay/KeyValueDisplay";
import constants from "../../../../constants";

const LicenseContent = ({ selectedLicense }) => {
  const dispatch = useDispatch();
  const [apiResponseStatus, setApiResponseStatus] = useState(null); // API response status
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal open state

  const isLoading = useSelector(selectIsLicenseLoading);
  const licenseFromRedux = useSelector(selectLicense);
  const license = selectedLicense || licenseFromRedux;
  const parsedData = license?.data ? JSON.parse(license.data) : {};

  // Handler for activating the license
  const handleActivate = async () => {
    if (!license.uuid) return; // Ensure UUID is valid
    try {
      const response = await dispatch(activateLicense(license.uuid));
      if (response?.data?.status?.status_type === "SUCCESS") {
        setApiResponseStatus("SUCCESS");
        return true; // Close modal
      } else {
        setApiResponseStatus("FAILURE");
        return false; // Keep modal open
      }
    } catch (error) {
      setApiResponseStatus("FAILURE");
      return false; // Keep modal open
    }
  };

  if (!license) {
    return (
      <div className="License_Content">
        {constants.LICENSE_CONTENT_TEXT.noContentAvailable}
      </div>
    );
  }

  return (
    <div className="License_Content">
      <div className="License_type">
        <div className="heading1">
          {constants.LICENSE_CONTENT_TEXT.standardLicenseHeading}
        </div>
        <div className="status">
          <GetStatusComponent status={license.state} />
        </div>
      </div>

      <div className="License_Info">
        <div className="License_element">
          <div className="key">License key</div>
          <div className="symbol">:</div>
          <div className="value">
            <div className="value_content">{license.key}</div>
            <div className="value_icon">
              <CodeCopyBtn isSettingsPage={true}>
                <span>{license.key}</span>
              </CodeCopyBtn>
            </div>
          </div>
        </div>
        <KeyValueDisplay keyText="Version" valueText={license.version} />
        <KeyValueDisplay
          keyText="Activated On"
          valueText={license.activation_date}
        />
        <KeyValueDisplay keyText="Expires On" valueText={license.expiry_date} />
      </div>

      <div className="License_Features">
        <div className="Features">
          <div className="heading_text">
            {constants.LICENSE_CONTENT_TEXT.featuresHeading}
          </div>
          <KeyValueDisplay keyText="Max Users" valueText={parsedData.users} />
        </div>

        <div className="Applications">
          <div className="heading_text">
            {constants.LICENSE_CONTENT_TEXT.applicationsHeading}
          </div>
          {parsedData.apps &&
            Object.entries(parsedData.apps).map(([key, value], index) => (
              <div key={index} className="application-item">
                <KeyValueDisplay
                  keyText={key}
                  valueText={`${value} requests`}
                />
              </div>
            ))}
        </div>
      </div>

      <div className="License_Owner">
        <div className="heading_text">
          {constants.LICENSE_CONTENT_TEXT.licenseeHeading}
        </div>
        <KeyValueDisplay
          keyText="Name"
          valueText={license.uploaded_by?.username}
        />
        <KeyValueDisplay
          keyText="Email"
          valueText={license.uploaded_by?.email}
        />
      </div>

      {license.state === "installed" && (
        <LicenseActivation
          open={isModalOpen}
          setOpen={setIsModalOpen}
          title={constants.LICENSE_CONTENT_TEXT.standardLicenseHeading}
          scheduleHeading={constants.LICENSE_CONTENT_TEXT.scheduleHeading}
          scheduleText={constants.LICENSE_CONTENT_TEXT.scheduleText}
          activationHeading={constants.LICENSE_CONTENT_TEXT.activationHeading}
          activationText={constants.LICENSE_CONTENT_TEXT.activationText}
          buttonText={constants.LICENSE_CONTENT_TEXT.buttonText}
          onActivate={handleActivate}
          isLoading={isLoading}
          apiResponseStatus={apiResponseStatus}
        />
      )}
    </div>
  );
};

LicenseContent.propTypes = {
  selectedLicense: PropTypes.shape({
    uuid: PropTypes.string.isRequired,
    key: PropTypes.string.isRequired,
    version: PropTypes.string.isRequired,
    state: PropTypes.string.isRequired,
    activation_date: PropTypes.string.isRequired,
    expiry_date: PropTypes.string.isRequired,
    data: PropTypes.string.isRequired,
    uploaded_by: PropTypes.shape({
      username: PropTypes.string,
      email: PropTypes.string,
    }),
  }),
};

export default LicenseContent;
