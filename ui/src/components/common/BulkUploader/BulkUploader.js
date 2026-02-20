import { ConfigProvider, Modal, Select, Tooltip } from "antd";
import { useEffect, useState } from "react";
import "./BulkUploader.scss";
import Dragger from "antd/es/upload/Dragger";
import { InboxOutlined } from "@ant-design/icons";
import { callToast } from "../Toast/toastHelper";
import constants from "../../../constants";
import { useDispatch, useSelector } from "react-redux";
import { selectLLM } from "../../../store/selectors/chatSelectors";
import {
  selectProjectId,
  selectUserProfile,
} from "../../../store/selectors/RagSelectors";
import { bulkUpload } from "../../../store/actions/testcodeActions";
import { useNavigate } from "react-router-dom";
import { routes } from "../../../constants/routes";
import {
  loadConversations,
  loadLLMs,
} from "../../../store/actions/chatActions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileArrowUp } from "@fortawesome/free-solid-svg-icons";
import * as XLSX from "xlsx";
import { selectSelectedApp } from "../../../store/selectors/appSelector";
import { loadFolderConversations } from "../../../store/actions/folderAction";

const BulkUploader = ({ open, setOpen, folderId }) => {
  const [fileList, setFileList] = useState([]);
  const [submitLoading, setSubmitLoading] = useState(false);
  const llmData = useSelector(selectLLM);
  const [selectedLLM, setSelectedLLM] = useState();
  const userProfileId = useSelector(selectUserProfile);
  const projectId = useSelector(selectProjectId);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const selectedApp = useSelector(selectSelectedApp);

  const selectOnChange = (llm) => {
    llm && setSelectedLLM(llm);
  };

  useEffect(() => {
    if (llmData) {
      // Reorder llmData: default first, active in middle, inactive at end
      const reorderedLLMs = [...llmData].sort((a, b) => {
        // Put is_default=true at the beginning
        if (a.is_default && !b.is_default) return -1;
        if (!a.is_default && b.is_default) return 1;

        // Put status='inactive' at the end
        if (a.status === "inactive" && b.status !== "inactive") return 1;
        if (a.status !== "inactive" && b.status === "inactive") return -1;

        // Keep original order for everything else
        return 0;
      });

      // Set the selected LLM to the first one (which should be the default if available)
      setSelectedLLM(reorderedLLMs[0]?.llm_id);
    } else {
      dispatch(loadLLMs());
    }
  }, [llmData]);

  const allowedTypes = [
    "text/csv",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ];

  const validateFile = (file) => {
    if (allowedTypes.includes(file?.type)) {
      setFileList([file]);
    } else
      callToast(
        {
          tittle: constants.ERROR,
          description: "Failed to upload file",
        },
        constants.ERROR_TOAST
      );
  };

  const props = {
    name: "file",
    multiple: false,
    fileList: fileList,
    accept:
      ".csv, application/vnd.ms-escel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    onChange(info) {
      if (info?.file?.status && info.file.status === "removed") {
        setFileList([]);
      } else {
        validateFile(info.file);
      }
    },
    beforeUpload: () => {
      return false;
    },
  };

  const handleSubmit = () => {
    setSubmitLoading(true);
    const callbackFn = (respPromise, dispatch) => {
      respPromise
        .then((resp) => {
          if (resp?.data?.status?.status_type === constants.SUCCESS_TYPE) {
            const route = resp?.data?.data?.conversation_list[0];
            if (route.length > 0) {
              if (selectedApp === constants.TESTCODE_GENERATION)
                folderId && dispatch(loadFolderConversations(folderId));
              else dispatch(loadConversations(userProfileId.id, projectId));
              navigate(`${routes.TESTCODE_GENERATION.PATH}${route}`);
            }
          } else {
            callToast(
              { tittle: constants.ERROR, description: "Something went wrong!" },
              constants.ERROR_TOAST
            );
          }
        })
        .catch((_) => _)
        .finally(() => {
          setOpen(false);
          setSubmitLoading(false);
          setFileList([]);
        });
    };

    if (!folderId) {
      callToast(
        {
          tittle: constants.ERROR,
          description: "Folder not selected for bulk upload",
        },
        constants.ERROR_TOAST
      );
      return;
    }
    dispatch(
      bulkUpload(folderId, projectId, selectedLLM, fileList[0], callbackFn)
    );
  };

  const handleDownloadSample = () => {
    const data = constants.SAMPLE_FILE_DATA;

    const ws = XLSX.utils.aoa_to_sheet(data);

    const columnWidths = data[0].map((_, colIdx) => ({
      wch: Math.max(
        ...data.map((row) => (row[colIdx] ? row[colIdx].toString().length : 10))
      ),
    }));
    ws["!cols"] = columnWidths;

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "TestCases");

    XLSX.writeFile(wb, "sample-file.xlsx");
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#7453C8",
          // colorPrimary: "#000000",
        },
      }}
    >
      <div>
        <div onClick={() => setOpen(true)} className="bulk-upload-setting">
          <Tooltip title="Bulk Upload">
            <FontAwesomeIcon icon={faFileArrowUp} />
          </Tooltip>
        </div>
        <Modal
          title="Upload Excel or CSV File"
          okText="Submit"
          confirmLoading={submitLoading}
          onOk={handleSubmit}
          open={open}
          onCancel={() => setOpen(false)}
          okButtonProps={{
            disabled: fileList?.length === 0 ? true : false,
          }}
        >
          <p style={{ marginBottom: "10px" }}>
            Please ensure the file follows the required format.
            <span
              onClick={handleDownloadSample}
              className="bulk-upload__download-sample"
            >
              Download sample file
            </span>
          </p>
          <Select
            className="bulk-upload__llm-selector"
            onChange={(data) => selectOnChange(data)}
            options={llmData?.map((data) => ({
              value: data?.llm_id,
              label: data?.label,
            }))}
            value={selectedLLM}
            defaultValue={llmData && llmData[0]?.llm_id}
          />
          <Dragger className="bulk-upload__container" {...props}>
            <p className="ant-upload-drag-icon">
              <InboxOutlined />
            </p>
            <p className="ant-upload-text">
              Click or drag file to this area to upload
            </p>
            <p className="ant-upload-hint">Support for a single upload.</p>
          </Dragger>
        </Modal>
      </div>
    </ConfigProvider>
  );
};

export default BulkUploader;
