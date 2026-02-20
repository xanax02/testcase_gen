// LicenseUploadModal.js
import React, { useState, useEffect } from "react";
import { Modal, Button, message, Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import PropTypes from "prop-types";
import "./LicenseUploadModal.scss";
import { useDispatch, useSelector } from "react-redux";
import FileDragger from "../../../chatbot-feature/FileDragger/FileDragger";
import { uploadLicense } from "../../../../store/actions/licenseActions"; // Adjust path if needed
import {
  selectUploadedLicFile,
  selectLoadingUpload,
} from "../../../../store/selectors/licenseSelector";

const LicenseUploadModal = ({ open, setOpen, title }) => {
  const dispatch = useDispatch();
  const uploadedLicFile = useSelector(selectUploadedLicFile);
  const [, setSelectedFile] = useState(uploadedLicFile); // Store uploaded file
  const loadingUpload = useSelector(selectLoadingUpload);

  // Close modal on cancel
  useEffect(() => {
    setSelectedFile(uploadedLicFile); // Sync selectedFile with uploadedLicFile when the component mounts or updated
  }, [uploadedLicFile]); // Depend on uploadedLicFile to update selectedFile when it changes
  const handleCancel = () => setOpen(false);

  // Handle file upload with error handling
  const handleFileUpload = async () => {
    if (!uploadedLicFile) {
      message.error("Please select a file before uploading."); // Alert if no file selected

      return;
    }

    try {
      // Dispatch uploadLicense and pass callback to handle the response
      dispatch(
        uploadLicense(uploadedLicFile, (response) => {
          if (response?.data?.status?.status_type === "SUCCESS") {
            setOpen(false); // Close modal on success
          } else {
            message.error("Upload failed. Please try again.");
          }
        }),
      );
    } catch (error) {
      message.error(`Upload failed: ${error.message}`);
    }
  };

  // Close modal on 'OK' button click
  const handleOk = () => setOpen(false);

  return (
    <Modal
  open={open}
  title={title}
  onOk={handleOk}
  onCancel={handleCancel}
  width={1035}
  bodyStyle={{ height: 370 }}
  className="license-upload-modal" // Add a unique class
  footer={[
    <Button
      className="modal-cancel-button"
      key="back"
      onClick={handleCancel}
    >
      Cancel
    </Button>,
    <Button
      className="modal-upload-button"
      key="submit"
      onClick={handleFileUpload}
      disabled={loadingUpload}
    >
      {loadingUpload ? (
        <Spin
          indicator={<LoadingOutlined spin />}
          size="small"
          style={{ marginRight: 8 }}
        />
      ) : null}
      Upload
    </Button>,
  ]}
>
  <div className="upload-content">
    <FileDragger type={"LIC"} onConfirm={(file) => setSelectedFile(file)} />
  </div>
  <div className="modal-divider" />
</Modal>
  );
};

// PropType validation for LicenseUploadModal
LicenseUploadModal.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  UploadText: PropTypes.string.isRequired,
};

// Main Component
const LicenseUpload = ({ title, UploadText }) => {
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal state

  return (
    <>
      <button className="upload-button" onClick={() => setIsModalOpen(true)}>
        Upload
      </button>

      <LicenseUploadModal
        open={isModalOpen}
        setOpen={setIsModalOpen}
        title={title}
        UploadText={UploadText}
      />
    </>
  );
};

// PropType validation for LicenseUpload
LicenseUpload.propTypes = {
  title: PropTypes.string.isRequired,
  UploadText: PropTypes.string.isRequired,
};

export default LicenseUpload;
