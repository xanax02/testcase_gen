import { forwardRef, useImperativeHandle } from "react";
import TestcodeTemplate from "../../testcode-feature/TestcodeTemplate/TestcodeTemplate";
import { useDispatch, useSelector } from "react-redux";
import "./../RagInfoTableRowModal/RagInfoTableRowModal.scss";
import {
  selectRagInfoTableRowData,
  selectRagInfoTableRowDataLoading,
} from "../../../store/selectors/RagSelectors";
import Spinner from "../../common/Spinner/Spinner";
import { Card } from "antd";
import {
  selectTestTemplateCode,
  selectTestTemplateName,
  selectTestTemplateSteps,
} from "../../../store/selectors/testcodeSelector";
import {
  addTcInRagInfoTable,
  updateRagInfoTableData,
} from "../../../store/actions/RagActions";

const RagInfoTableRowEditModal = forwardRef((props, ref) => {
  const rowData = useSelector(selectRagInfoTableRowData);
  const rowDataLoading = useSelector(selectRagInfoTableRowDataLoading);

  const teststeps = useSelector(selectTestTemplateSteps);
  const testcode = useSelector(selectTestTemplateCode);
  const tcName = useSelector(selectTestTemplateName);

  const dispatch = useDispatch();

  useImperativeHandle(ref, () => ({
    submitEditChanges(onSuccess) {
      if (rowData) {
        dispatch(
          updateRagInfoTableData(
            {
              testcaseId: rowData?.id,
              steps: teststeps,
              code: testcode,
            },
            onSuccess
          )
        );
      }
    },
    submitAddChanges(onSucess) {
      if (teststeps && testcode && tcName && props.projectId) {
        dispatch(
          addTcInRagInfoTable(
            {
              testcase_name: tcName,
              teststeps,
              testcode,
              project_id: props.projectId,
            },
            onSucess
          )
        );
      }
    },
  }));

  if (rowDataLoading) {
    return (
      <div className="rag-info-table-row-modal">
        <Spinner />
      </div>
    );
  }

  if (!rowData && !props?.chunkAdder) {
    return (
      <div className="rag-info-table-row-modal">
        <Card className="rag-info-details-card">
          <p>No data available</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="rag-info-table-row-modal">
      <Card className="rag-info-details-card">
        <div className="header-section">
          <h3 className="testcase-title">
            {rowData?.testcase_name || "Test Case Details"}
          </h3>
        </div>
        <TestcodeTemplate
          // teststeps={rowData?.data}
          // testcode={rowData?.file_content}
          chunkTemplate={true}
          chunkName={props?.chunkAdder}
        />
      </Card>
    </div>
  );
});

RagInfoTableRowEditModal.displayName = RagInfoTableRowEditModal;
export default RagInfoTableRowEditModal;
