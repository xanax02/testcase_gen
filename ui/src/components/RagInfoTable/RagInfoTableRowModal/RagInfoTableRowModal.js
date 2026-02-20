import React from "react";
import { useSelector } from "react-redux";
import { Card, Descriptions } from "antd";
import {
  selectRagInfoTableRowData,
  selectRagInfoTableRowDataLoading,
} from "../../../store/selectors/RagSelectors";
import Spinner from "../../common/Spinner/Spinner";
import "./RagInfoTableRowModal.scss";
import { formatDate } from "../../../libs/moment";

const RagInfoTableRowModal = () => {
  const rowData = useSelector(selectRagInfoTableRowData);
  const rowDataLoading = useSelector(selectRagInfoTableRowDataLoading);

  if (rowDataLoading) {
    return (
      <div className="rag-info-table-row-modal">
        <Spinner />
      </div>
    );
  }

  if (!rowData) {
    return (
      <div className="rag-info-table-row-modal">
        <Card className="rag-info-details-card">
          <p>No data available</p>
        </Card>
      </div>
    );
  }

  const {
    testcase_name,
    status,
    created_at,
    created_by,
    updated_at,
    updated_by,
    data,
    file_path,
    version,
    embedding_version,
    last_embedding_sync_at,
    file_content,
    error_message,
  } = rowData;

  return (
    <div className="rag-info-table-row-modal">
      <Card className="rag-info-details-card">
        <div className="details-container">
          <div className="header-section">
            <h3 className="testcase-title">
              {testcase_name || "Test Case Details"}
            </h3>
            <span className={`status-badge ${status?.toLowerCase()}`}>
              {status || "N/A"}
            </span>
          </div>

          <div className="scrollable-content">
            <div className="details-section">
              <Descriptions bordered column={1} size="middle">
                <Descriptions.Item
                  label="Test Case Name"
                  className="detail-item"
                >
                  {testcase_name || "N/A"}
                </Descriptions.Item>
                <Descriptions.Item label="Status" className="detail-item">
                  <span className={`status-text ${status?.toLowerCase()}`}>
                    {status || "N/A"}
                  </span>
                </Descriptions.Item>
                <Descriptions.Item label="Created At" className="detail-item">
                  {formatDate(created_at)}
                </Descriptions.Item>
                <Descriptions.Item label="Created By" className="detail-item">
                  {created_by || "N/A"}
                </Descriptions.Item>
                <Descriptions.Item label="Last Updated" className="detail-item">
                  {formatDate(updated_at)}
                </Descriptions.Item>
                <Descriptions.Item label="Updated By" className="detail-item">
                  {updated_by || "N/A"}
                </Descriptions.Item>
                <Descriptions.Item label="Version" className="detail-item">
                  {version || "1"}
                </Descriptions.Item>
                <Descriptions.Item
                  label="Embedding Version"
                  className="detail-item"
                >
                  {embedding_version || "N/A"}
                </Descriptions.Item>
                <Descriptions.Item
                  label="Last Embedding Sync At"
                  className="detail-item"
                >
                  {formatDate(last_embedding_sync_at)}
                </Descriptions.Item>
                <Descriptions.Item label="File Path" className="detail-item">
                  {file_path?.[0] || "N/A"}
                </Descriptions.Item>
                {error_message && (
                  <Descriptions.Item
                    label="Error Message"
                    className="detail-item"
                  >
                    <div className="error-message">{error_message}</div>
                  </Descriptions.Item>
                )}
              </Descriptions>
            </div>

            <div className="test-info-section">
              <div className="test-content">
                <div className="content-section">
                  <h4 className="section-title">Test Steps</h4>
                  {data ? (
                    <pre className="test-steps">{data}</pre>
                  ) : (
                    <p className="no-data">No test steps available</p>
                  )}
                </div>

                <div className="content-section">
                  <h4 className="section-title">Test Code</h4>
                  {file_content ? (
                    <pre className="test-code">
                      <code>{file_content}</code>
                    </pre>
                  ) : (
                    <p className="no-data">No test code available</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default RagInfoTableRowModal;
