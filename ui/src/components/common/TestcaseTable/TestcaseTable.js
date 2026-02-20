import { Table, ConfigProvider } from "antd";
import PropTypes from "prop-types";

import "./TestcaseTable.scss";
import { useDispatch, useSelector } from "react-redux";
import {
  setSelectedMessageId,
  setSelectedTestcasesIds,
} from "../../../store/actions/chatActions";
import {
  selectSelectedTestcaseMessageId,
  selectSelectedTestcasesIds,
} from "../../../store/selectors/chatSelectors";

// two arrays of object should be provided as props for this component
// one containing objects for table heading and columns for the table (columns)
// another contain data for each row of table (data).

// DUMMY_DATA for example
//

//  column will have the array of object object which will create the header and number of columns of the table,
// each object have title and dataIndex which will be the heading for each column
// below is the example that is creating Title, Description, Input, Output field in the table column

const TestcaseTable = (props) => {
  const { data, columns, showRowSelection } = props;
  const dispatch = useDispatch();
  const selectedRowKeys = useSelector((state) =>
    selectSelectedTestcasesIds(state),
  );
  const selectedTestcaseMsg = useSelector((state) =>
    selectSelectedTestcaseMessageId(state),
  );
  columns.forEach((column) => {
    if (column.dataIndex === "test_steps") {
      column.render = (text) => (
        <div>
          {text.split(/[\n;]/).map((step, index) => (
            <div key={index} className="test">
              {!/^\d+\./.test(step.trim()) && index > 0 ? <br /> : null}
              {/^\d+\./.test(step.trim()) ? step.trim() : ` ${step.trim()}`}
            </div>
          ))}
        </div>
      );
    }
  });

  const rowSelection = {
    selectedRowKeys,
    onChange: (selectedRowKeys, selectedRows) => {
      if (
        selectedRows.length > 0 &&
        selectedRows[0].message_id !== selectedTestcaseMsg
      ) {
        dispatch(setSelectedMessageId(selectedRows[0].message_id));
      } else if (selectedRows.length == 0) {
        dispatch(setSelectedMessageId(null));
      }
      dispatch(setSelectedTestcasesIds(selectedRowKeys));
    },
  };

  return (
    <div className="table__container">
      <ConfigProvider
        theme={{
          components: {
            Table: {
              headerBg: "#F5F5F5",
            },
          },
          token: {
            borderRadius: 0,
            colorPrimary: "#7453C8",
            controlItemBgActive: "#E2D8FF",
            controlItemBgActiveHover: "#E2D8FF",
          },
        }}
      >
        <Table
          className="testcase__table"
          pagination={false}
          bordered={false}
          rowSelection={
            showRowSelection ? { type: "checkbox", ...rowSelection } : undefined
          }
          columns={columns}
          dataSource={data}
          scroll={{ x: 500 }}
        />
      </ConfigProvider>
    </div>
  );
};
export default TestcaseTable;

TestcaseTable.propTypes = {
  data: PropTypes.array.isRequired,
  columns: PropTypes.array.isRequired,
};
