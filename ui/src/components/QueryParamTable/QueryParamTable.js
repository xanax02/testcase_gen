import React, { useState, useEffect } from "react";
import { Table, Input, Checkbox, Select, ConfigProvider } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

import "./QueryParamTable.scss";
import { useDispatch, useSelector } from "react-redux";
import {
  selectApiSpecParamsData,
  selectInvalidTableDataIds,
} from "../../store/selectors/apiSpecSelector";
import {
  addInvalidTableDataId,
  removeValidTableDataId,
  setTableData,
} from "../../store/actions/apiSpecAction";
import _ from "lodash";
import InfoTooltip from "../common/InfoTooltip";

const QueryParamTable = (props) => {
  const {
    inputRefs,
    table_id,
    name_disabled,
    required_disabled,
    new_row_disabled,
    select_disabled,
    delete_disabled,
  } = props;
  const dispatch = useDispatch();

  const table_data = useSelector((state) => selectApiSpecParamsData(state));
  const data = table_data[table_id] ? table_data[table_id] : [];
  const [dataDesc, setDataDesc] = useState(null);
  const [isNameUnique, setIsNameUnique] = useState(true);
  const [isValidData, setIsValidData] = useState(true);

  const InvalidTableDataIds = useSelector(selectInvalidTableDataIds);

  useEffect(() => {
    if (data.length === 0) {
      addNewRow();
    }

    //remove null el from refs
    if (inputRefs?.current.includes(null)) {
      const updatedRefs = inputRefs?.current.filter((el) => el != null);
      inputRefs.current = updatedRefs;
    }

    //validation for duplicate query parameter names
    setIsNameUnique(true);
    let uniqueNames = [];

    setIsValidData(true);
    data.map((row, i) => {
      if (i <= data.length - 2) {
        if (!row.name && row.description) {
          setIsValidData(false);
        }
        if (row.name && uniqueNames.includes(row.name)) {
          setIsNameUnique(false);
        } else {
          uniqueNames.push(row.name);
        }
      }
    });

    //to disable submit button
    if (
      (!isValidData || !isNameUnique) &&
      !InvalidTableDataIds.includes(table_id)
    ) {
      dispatch(addInvalidTableDataId(table_id));
    } else if (
      isValidData &&
      isNameUnique &&
      InvalidTableDataIds.includes(table_id)
    ) {
      dispatch(removeValidTableDataId(table_id));
    }
  }, [data, isValidData, isNameUnique]);

  useEffect(() => {
    const deb = _.debounce(() => {
      if (dataDesc) dispatch(setTableData(dataDesc.table_id, dataDesc.newData));
    }, 1000);

    deb();

    return () => {
      deb.cancel();
    };
  }, [dataDesc]);

  const addNewRow = () => {
    const newData = {
      key: data.length,
      name: "",
      description: "",
      required: false,
      type: "String",
    };
    dispatch(setTableData(table_id, [...data, newData]));
  };

  const checkAndSave = () => {
    const last_key = data.length - 1;
    const item = data[last_key];
    if (item.name || item.description) {
      addNewRow();
    }
  };

  const handleInputChange = (e, fieldName, record) => {
    const newData = [...data];
    const index = newData.findIndex((item) => record.key === item.key);
    if (index > -1) {
      newData[index][fieldName] = e.target.value;
      if (fieldName === "description") {
        setDataDesc({ table_id, newData });
      } else {
        dispatch(setTableData(table_id, newData));
      }
      if (!new_row_disabled) {
        checkAndSave();
      }
    }
  };

  const handleCheckboxChange = (e, record) => {
    const newData = [...data];
    const index = newData.findIndex((item) => record.key === item.key);
    if (index > -1) {
      newData[index]["required"] = e.target.checked;
      dispatch(setTableData(table_id, newData));
      checkAndSave();
    }
  };

  const handleTypeChange = (value, record) => {
    const newData = [...data];
    const index = newData.findIndex((item) => record.key === item.key);
    if (index > -1) {
      newData[index]["type"] = value;
      dispatch(setTableData(table_id, newData));
      if (!new_row_disabled) {
        checkAndSave();
      }
    }
  };

  const handleOnKeyDown = (event, currentIndex) => {
    const totalInputs = inputRefs?.current.length;

    try {
      if (event.key === "ArrowUp") {
        if (currentIndex > 1) {
          event.preventDefault();
          inputRefs.current[currentIndex - 2].focus();
        }
      }
      if (event.key === "ArrowDown" && currentIndex < totalInputs - 2) {
        event.preventDefault();
        inputRefs.current[currentIndex + 2].focus();
      }
      if (event.key === "ArrowRight" && currentIndex < totalInputs - 1) {
        event.preventDefault();
        inputRefs.current[currentIndex + 1].focus();
      }
      if (event.key === "ArrowLeft" && currentIndex > 0) {
        event.preventDefault();
        inputRefs.current[currentIndex - 1].focus();
      }
    } catch (_) {
      _;
    }
  };

  const columsStucture = [
    {
      title: (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          Name
          <InfoTooltip content="The exact key name of the parameter as defined in the API." />
        </div>
      ),
      dataIndex: "name",
      editable: true,
      width: "28%",
      render: (text, record, index) =>
        !name_disabled ? (
          <Input
            // suffix=<span className="asterisk">*</span>
            ref={inputRefs ? (el) => (inputRefs.current[index * 2] = el) : null}
            value={record.name}
            onChange={(e) => handleInputChange(e, "name", record)}
            className="input-field"
            placeholder="Name"
            onKeyDown={(event) => handleOnKeyDown(event, index * 2)}
          />
        ) : (
          record.name
        ),
    },
    {
      title: (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          Description
          <InfoTooltip content="A brief explanation of what this parameter does." />
        </div>
      ),
      dataIndex: "description",
      editable: true,
      width: "42%",
      render: (text, record, index) => (
        <ConfigProvider
          theme={{
            components: {
              Input: {
                colorBgContainerDisabled: "#ffff",
              },
            },
          }}
        >
          <Input
            ref={
              inputRefs ? (el) => (inputRefs.current[index * 2 + 1] = el) : null
            }
            disabled={record.name || record.description ? false : true}
            value={record.description}
            onChange={(e) => handleInputChange(e, "description", record)}
            className="input-field"
            placeholder="Description"
            onKeyDown={(event) => handleOnKeyDown(event, index * 2 + 1)}
          />
        </ConfigProvider>
      ),
    },
    {
      title: (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          Required
          <InfoTooltip content="Check if this parameter is mandatory for the API call." />
        </div>
      ),
      dataIndex: "required",
      width: "10%",
      render: (text, record) => (
        <Checkbox
          disabled={required_disabled || !record.name ? true : false}
          checked={record.required}
          onChange={(e) => handleCheckboxChange(e, record)}
          className="required__checkbox"
        />
      ),
    },
    {
      title: (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          Type
          <InfoTooltip content="The data type expected for this parameter." />
        </div>
      ),
      dataIndex: "type",
      width: "15%",
      render: (text, record) => (
        <ConfigProvider
          theme={{
            components: {
              Select: {
                optionActiveBg: "#E2D8FF",
                optionSelectedBg: "#E2D8FF",
              },
            },
          }}
        >
          <Select
            disabled={
              select_disabled ? select_disabled : record.name ? false : true
            }
            value={record.type}
            onChange={(value) => handleTypeChange(value, record)}
            className={
              record.name
                ? "dropdown-toggle__type"
                : "dropdown-toggle__type dropdown-toggle__type_unfocused"
            }
          >
            <Select.Option value="String">String</Select.Option>
            <Select.Option value="Number">Number</Select.Option>
            <Select.Option value="Boolean">Boolean</Select.Option>
            <Select.Option value="File">File</Select.Option>
            <Select.Option value="Array">Array</Select.Option>
            <Select.Option value="Object">Object</Select.Option>
            <Select.Option value="Integer">Integer</Select.Option>
            <Select.Option value="Float">Float</Select.Option>
            <Select.Option value="Date">Date</Select.Option>
            <Select.Option value="Datetime">Datetime</Select.Option>
          </Select>
        </ConfigProvider>
      ),
    },
    {
      title: "",
      dataIndex: "operation",
      width: "5%",
      render: (_, record) => {
        const deleteVisible = record.name?.length == 0;
        return (
          <FontAwesomeIcon
            style={
              deleteVisible ? { visibility: "hidden" } : { cursor: "pointer" }
            }
            icon={faTrash}
            className="trash-icon"
            onClick={() => handleDelete(record.key)}
          />
        );
      },
    },
  ];

  const columns = delete_disabled
    ? columsStucture.filter((col_item) => {
        if (col_item.dataIndex === "name") {
          col_item.width = "26.1%";
        }
        if (col_item.dataIndex !== "operation") {
          return col_item;
        }
      })
    : columsStucture;

  const handleDelete = (key) => {
    const dataSource = [...data];
    const updatedData = dataSource
      .filter((item) => item.key !== key)
      .map((item, index) => ({ ...item, key: index }));
    dispatch(setTableData(table_id, updatedData));
  };

  return (
    <>
      {!isValidData && (
        <p className="name-warning">Value required in Name column.</p>
      )}
      {!isNameUnique && (
        <p className="name-warning">Name column values should be unique.</p>
      )}
      <ConfigProvider
        theme={{
          components: {
            Table: {
              cellPaddingBlock: 8,
            },
          },
        }}
      >
        <Table
          columns={columns}
          dataSource={data}
          pagination={false}
          rowClassName="editable-row"
          className="custom-table"
        />
      </ConfigProvider>
    </>
  );
};

export default QueryParamTable;
