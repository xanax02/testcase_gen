import React, { useState, useEffect, useRef } from "react";
import {
  Table,
  Modal,
  Input,
  Dropdown,
  Menu,
  Pagination,
  ConfigProvider,
} from "antd";
import {
  selectDetails,
  selectProjectRagLoading,
  selectRagInfoDataTotal,
} from "../../store/selectors/RagSelectors";
import { useDispatch, useSelector } from "react-redux";
import {
  loadProjectJsonData,
  fetchRagInfoTableRowData,
  setRagInfoTableRowData,
  createRagResourceFromJson,
} from "../../store/actions/RagActions";
import "./RagInfoTable.scss";
import { selectJsonloading } from "../../store/selectors/RagSelectors";
import { selectJsondata } from "../../store/selectors/RagSelectors";
import { formatDate } from "../../libs/moment";
import RagInfoTableRowModal from "./RagInfoTableRowModal/RagInfoTableRowModal";
import Spinner from "../common/Spinner/Spinner";
import { useDebounce } from "../../hooks/useDebounce";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faEllipsisV } from "@fortawesome/free-solid-svg-icons";
import RagInfoTableRowEditModal from "./RagInfoTableRowEditModal/RagInfoTableRowEditModal";
import {
  setTestTemplateCode,
  setTestTemplateName,
  setTestTemplateSteps,
} from "../../store/actions/testcodeActions";
import InfoTooltip from "../common/InfoTooltip";

const RagInfoTab = () => {
  const [tableData, setTableData] = useState([]);
  const [modalConfirmLoading, setModalConfirmLoading] = useState(false);
  const dispatch = useDispatch();
  const project_id = useSelector(selectDetails)?.id;
  const chunk_data = useSelector(selectJsondata);
  const data_loading = useSelector(selectJsonloading);
  const project_status = useSelector(selectDetails)?.status; // status of currently selected project
  const [testcaseSearchText, setTestcaseSearchText] = useState(""); //testcase search text
  const [sort_by, setSortBy] = useState("-updated_at"); //sort by
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
  }); // pagination page number and data per page
  const ragDataTotal = useSelector(selectRagInfoDataTotal);
  const debouncedTestcaseSearchText = useDebounce(testcaseSearchText, 500);
  //rag data modal states
  const [ragDataOpen, setRagDataOpen] = useState(false);
  const [ragDataEditOpen, setRagDataEditOpen] = useState(false);
  const [ragDataAddOpen, setRagDataAddOpen] = useState(false);
  const ragInfoTableRowEditModalRef = useRef(null);
  const currentProjectRagLoading = useSelector(selectProjectRagLoading)[
    project_id
  ];

  const handleRowClick = (record) => {
    dispatch(setRagInfoTableRowData(null)); //flush the old data first
    dispatch(fetchRagInfoTableRowData(record.id));
    setRagDataOpen(true);
  };

  const handleModalClose = () => {
    setModalConfirmLoading(false);
    setRagDataOpen(false);
    setRagDataEditOpen(false);
    setRagDataAddOpen(false);
    dispatch(setTestTemplateCode(null));
    dispatch(setTestTemplateSteps(null));
    dispatch(setTestTemplateName(null));
  };

  //fetches table data
  const ragInfoTableDataFetcher = () => {
    const limit = pagination.pageSize;
    const offset = (pagination.current - 1) * limit;
    dispatch(
      loadProjectJsonData({
        project_id,
        name: debouncedTestcaseSearchText,
        sort_by,
        limit,
        offset,
      })
    );
  };

  //fetching  table data on refresh, mounting, searching, pagination change
  useEffect(() => {
    ragInfoTableDataFetcher();
  }, [dispatch, project_id, debouncedTestcaseSearchText, sort_by, pagination]);

  //to check if user is searching
  // the page should go to 1
  const prevSearchQuery = useRef(debouncedTestcaseSearchText);
  useEffect(() => {
    if (prevSearchQuery != debouncedTestcaseSearchText) {
      setPagination((state) => ({ ...state, current: 1 }));
    }
  }, [debouncedTestcaseSearchText]);

  useEffect(() => {
    if (chunk_data && chunk_data !== tableData) {
      setTableData(chunk_data);
    } else if (!chunk_data) setTableData([]);
  }, [chunk_data]);

  // table change handler
  //eslint-disable-next-line
  const handleTableChange = (pagination, filters, sorter) => {
    if (sorter.columnKey === "created_at") {
      setSortBy(sorter.order === "ascend" ? "created_at" : "-created_at");
    } else if (sorter.columnKey === "updated_at") {
      setSortBy(sorter.order === "ascend" ? "updated_at" : "-updated_at");
    }
  };

  // edit handler for chunk row
  const handleRowEditClick = (e, record) => {
    e?.domEvent?.stopPropagation();
    setRagDataEditOpen(true);
    dispatch(fetchRagInfoTableRowData(record?.id));
  };

  //edit action dispathcer for chunk updation
  const ragInfoEditHandler = () => {
    setModalConfirmLoading(true);
    if (ragInfoTableRowEditModalRef.current) {
      ragInfoTableRowEditModalRef.current?.submitEditChanges({
        ragInfoTableDataFetcher,
        handleModalClose,
      });
    }
  };

  // add action dispathcer for chunk addtion
  const ragInfoAddHandler = () => {
    if (ragInfoTableRowEditModalRef.current) {
      setModalConfirmLoading(true);
      ragInfoTableRowEditModalRef.current?.submitAddChanges({
        ragInfoTableDataFetcher,
        handleModalClose,
      });
    }
  };

  //page change by pagination component
  const handlePageChange = (page, pageSize) => {
    setPagination(() => ({ current: page, pageSize }));
  };

  //save draft or failed status chunks in db
  const handleSaveAll = () => {
    if (project_id) {
      dispatch(createRagResourceFromJson({ project_id }));
    }
  };

  const columns = [
    {
      title: "Testcase name",
      dataIndex: "testcase_name",
      key: "name",
      className: "testcase-name-column",
      render: (_, record) => <span>{record?.testcase_name || "-"}</span>,
    },
    {
      title: (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          Status
          <InfoTooltip content="Draft: Pending review. Active: Live in RAG. Failed: Error processing." />
        </div>
      ),
      dataIndex: "status",
      key: "testcase_status",
      render: (_, record) => (
        <span
          className={`status-badge ${record?.status?.toLowerCase() || "-"}`}
          style={{
            padding: "2px 8px",
            borderRadius: "10px",
            fontSize: "12px",
            fontWeight: 500,
            textTransform: "capitalize",
            whiteSpace: "nowrap",
            backgroundColor:
              record?.status?.toLowerCase() === "draft"
                ? "#fff7e6"
                : record?.status?.toLowerCase() === "failed"
                ? "#fff2f0"
                : record?.status?.toLowerCase() === "active"
                ? "#f6ffed"
                : "#fafafa",
            border:
              record?.status?.toLowerCase() === "draft"
                ? "1px solid #ffd591"
                : record?.status?.toLowerCase() === "failed"
                ? "1px solid #ffccc7"
                : record?.status?.toLowerCase() === "active"
                ? "1px solid #b7eb8f"
                : "1px solid #d9d9d9",
            color:
              record?.status?.toLowerCase() === "draft"
                ? "#fa8c16"
                : record?.status?.toLowerCase() === "failed"
                ? "#f5222d"
                : record?.status?.toLowerCase() === "active"
                ? "#52c41a"
                : "rgba(0, 0, 0, 0.65)",
          }}
        >
          {record?.status}
        </span>
      ),
    },
    {
      title: "Created by",
      dataIndex: "created_by",
      key: "created_by",
      render: (_, record) => <span>{record?.created_by || "-"}</span>,
    },

    {
      title: "Created at",
      dataIndex: "created_at",
      key: "created_at",
      sorter: true,
      render: (_, record) => (
        <span>{formatDate(record?.created_at) || "-"}</span>
      ),
    },
    {
      title: "Updated by",
      dataIndex: "updated_by",
      key: "updated_by",
      render: (_, record) => <span>{record?.updated_by || "-"}</span>,
    },
    {
      title: "Updated at",
      dataIndex: "updated_bat",
      key: "updated_at",
      sorter: true,
      render: (_, record) => (
        <span>{formatDate(record?.updated_at) || "-"}</span>
      ),
    },
    {
      title: "Action",
      key: "action",
      render: (text, record) => (
        <Dropdown
          overlay={
            <Menu>
              <Menu.Item key="1" onClick={(e) => handleRowEditClick(e, record)}>
                Edit
              </Menu.Item>
            </Menu>
          }
          trigger={["click"]}
        >
          <span
            onClick={(e) => e.stopPropagation()}
            style={{
              cursor: "pointer",
              fontSize: "16px",
              width: "16px",
              display: "inline-block",
            }}
          >
            <FontAwesomeIcon icon={faEllipsisV} />
          </span>
        </Dropdown>
      ),
    },
  ];
  return (
    <div className="rag-info-page">
      <Modal
        open={ragDataOpen}
        onOk={() => handleModalClose()}
        onCancel={() => handleModalClose()}
        centered={true}
        okButtonProps={{ style: { backgroundColor: "#825fda" } }}
        cancelButtonProps={{ style: { display: "none" } }}
        width={1200}
        confirmLoading={modalConfirmLoading}
      >
        <RagInfoTableRowModal />
      </Modal>
      <Modal
        open={ragDataEditOpen || ragDataAddOpen}
        onOk={() =>
          (ragDataEditOpen && ragInfoEditHandler()) ||
          (ragDataAddOpen && ragInfoAddHandler())
        }
        onCancel={() => handleModalClose()}
        centered={true}
        okText={ragDataAddOpen ? "Add" : "Edit"}
        okButtonProps={{ style: { backgroundColor: "#825fda" } }}
        width={1200}
        confirmLoading={modalConfirmLoading}
      >
        <RagInfoTableRowEditModal
          chunkAdder={ragDataAddOpen ? true : false}
          projectId={project_id}
          ref={ragInfoTableRowEditModalRef}
        />
      </Modal>
      <div className="rag-info-header">Chunk Info</div>
      <div className="rag-info-search-bar-container">
        <Input
          className="rag-info-search-input"
          placeholder="Search by testcase name"
          value={testcaseSearchText}
          onChange={(e) => setTestcaseSearchText(e.target.value)}
          suffix={
            <div className="rag-info-search-button">
              <FontAwesomeIcon
                icon={faSearch}
                className="rag-info-search-icon"
              />
            </div>
          }
        />
      </div>
      <div className="rag-info-table-container">
        <div className="loading">
          <Table
            onChange={handleTableChange}
            loading={{
              spinning: data_loading,
              indicator: <Spinner small={true} />,
            }}
            dataSource={tableData}
            columns={columns}
            rowKey="id"
            pagination={false}
            tableLayout="fixed"
            onRow={(record) => {
              return {
                onClick: () => handleRowClick(record),
              };
            }}
            footer={() => (
              <div className="rag-info-table-actions">
                <ConfigProvider
                  theme={{
                    token: {
                      colorPrimary: "#7453c8",
                      colorPrimaryBorder: "#7453c8",
                    },
                  }}
                >
                  <Pagination
                    className="table-action-pagination"
                    onChange={handlePageChange}
                    current={pagination.current}
                    pageSize={pagination.pageSize}
                    total={ragDataTotal}
                    showSizeChanger={true}
                  />
                </ConfigProvider>
                <div className="table-action-buttons">
                  <button
                    disabled={
                      project_status === "processed" ||
                      tableData?.length === 0 ||
                      currentProjectRagLoading
                    }
                    className="table-action-save"
                    onClick={handleSaveAll}
                  >
                    {currentProjectRagLoading && (
                      <span className="rag-info-table-actions-spinner">
                        <Spinner small={true} />
                      </span>
                    )}
                    Save all
                  </button>
                  <button
                    className="table-action-save table-action-add"
                    onClick={() => setRagDataAddOpen(true)}
                  >
                    Add testcase
                  </button>
                </div>
              </div>
            )}
          />
        </div>
      </div>
    </div>
  );
};

export default RagInfoTab;
