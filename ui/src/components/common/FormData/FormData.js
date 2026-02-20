import React, { useEffect, useRef, useState } from "react";
import { Anchor, ConfigProvider, Input, Select, Tooltip } from "antd";
import TextArea from "antd/es/input/TextArea";
import QueryParamTable from "../../QueryParamTable/QueryParamTable";
import { ReactComponent as DropDownIcon } from "../../../assets/DropDownVector.svg";
import "./FormData.scss";
import { useDispatch, useSelector } from "react-redux";
import {
  setAPISpecDescription,
  setAPISpecFirstDesc,
  setAPISpecFirstUrl,
  setAPISpecURL,
  setAPIspecMethod,
  setTableData,
} from "../../../store/actions/apiSpecAction";
import _ from "lodash";
import {
  selectApiSpecDescription,
  selectApiSpecFirstDesc,
  selectApiSpecFirstUrl,
  selectApiSpecMethod,
  selectApiSpecOpenState,
  selectApiSpecParamsData,
  selectApiSpecURL,
  selectSwaggerAPIData,
} from "../../../store/selectors/apiSpecSelector";
import { selectIsNewChat } from "../../../store/selectors/chatSelectors";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuestionCircle } from "@fortawesome/free-solid-svg-icons";

const FormData = () => {
  const URLval = useSelector((state) => selectApiSpecURL(state));
  const pathParamsVal = useSelector((state) => selectApiSpecParamsData(state));
  const descVal = useSelector((state) => selectApiSpecDescription(state));
  const [selectedAnchor, setSelectedAnchor] = useState("params");
  const [pathParams, setPathParams] = useState(
    pathParamsVal ? pathParamsVal["PATH_PARAMS"] : []
  );
  const [url, setUrl] = useState(URLval ? URLval : "");
  const [desc, setDesc] = useState(descVal ? descVal : "");
  const methodVal = useSelector((state) => selectApiSpecMethod(state));
  const [apiMethod, setApiMethod] = useState(methodVal);
  const [disableElement, setDisableValue] = useState(false);
  const dispatch = useDispatch();

  const inputRef = useRef(null);
  const textAreaRef = useRef(null);
  const queryParamsTableRef = useRef([]);
  const bodyParamsTableRef = useRef([]);
  const responseDataTableRef = useRef([]);

  const modalOpenState = useSelector(selectApiSpecOpenState);
  const firstURL = useSelector(selectApiSpecFirstUrl);
  const firstDesc = useSelector(selectApiSpecFirstDesc);
  const apiEndpointJSON = useSelector(selectSwaggerAPIData);
  const isNewChat = useSelector((state) => selectIsNewChat(state));

  useEffect(() => {
    if (!isNewChat && url && apiMethod) {
      setDisableValue(true);
    }
  }, [apiMethod, url]);

  const clickHandler = (event) => {
    event.preventDefault();
    const selectedhref = event.target.href.substring(
      event.target.href.lastIndexOf("/") + 1
    );
    setSelectedAnchor(selectedhref);
  };

  const handleMethodChange = (value) => {
    setApiMethod(value);
    dispatch(setAPIspecMethod(value));
  };

  useEffect(() => {
    if (URLval) {
      setUrl(URLval);
    }
    if (descVal) {
      setDesc(descVal);
    }
  }, [URLval, descVal]);

  // fillform data when swagger endpoint data is received
  useEffect(() => {
    if (apiEndpointJSON && !URLval) {
      setUrl(apiEndpointJSON["endpoint"]);
      setApiMethod(apiEndpointJSON["method"]);
      dispatch(setAPIspecMethod(apiEndpointJSON["method"]));
      setDisableValue(true);
      setDesc(apiEndpointJSON["description"]);
      updateParams(apiEndpointJSON);
    }
  }, [apiEndpointJSON]);

  useEffect(() => {
    if (firstURL && url.length > 0) dispatch(setAPISpecFirstUrl(false));

    const deb = _.debounce(() => {
      const trimmedUrl = url.trim();
      dispatch(setAPISpecURL(trimmedUrl));
    }, 500);

    deb();

    return () => {
      deb.cancel();
    };
  }, [url]);

  useEffect(() => {
    if (firstDesc && desc.length > 0) dispatch(setAPISpecFirstDesc(false));

    const deb = _.debounce(() => {
      const trimmedDesc = desc.trim();
      dispatch(setAPISpecDescription(trimmedDesc));
    }, 500);

    deb();

    return () => {
      deb.cancel();
    };
  }, [desc]);

  useEffect(() => {
    if (modalOpenState === false) {
      setUrl("");
      setDesc("");
    }
  }, [modalOpenState]);

  const formatParameterTableData = (parameters, typeFilter) => {
    if (!Array.isArray(parameters)) {
      return [];
    }

    return parameters.reduce((acc, param) => {
      if (param?.in === typeFilter) {
        acc.push({
          key: param.name,
          name: param.name,
          description: param.description || null,
          required: param.required,
          type: typeFilter === "body" ? param.schema?.type : param.type,
        });
      }
      return acc;
    }, []);
  };

  const memoize = (fn) => {
    const cache = new Map();
    return (...args) => {
      const key = JSON.stringify(args);
      if (cache.has(key)) {
        return cache.get(key);
      }
      const result = fn(...args);
      cache.set(key, result);
      return result;
    };
  };

  const memoizedParameterTableData = memoize(formatParameterTableData);

  const addNewRow = (data) => {
    const safeData = Array.isArray(data) ? data : [];

    const newData = {
      key: safeData.length,
      name: "",
      description: "",
      required: false,
      type: "String",
    };
    return [...safeData, newData];
  };

  const updateParams = (apiData) => {
    const pathData = apiData["pathData"];
    const parameterData = apiData["parameterData"];
    const responseData = apiData["responses"];

    // update pathParams
    if (Array.isArray(pathData) && pathData.length > 0) {
      const pathNames = pathData.map((param) => param.name);
      if (pathNames?.length > 0) {
        setPathParams(pathNames);
        const pathTable = memoizedParameterTableData(pathData, "path");
        dispatch(setTableData("PATH_PARAMS", pathTable));
      }
    } else {
      dispatch(setTableData("PATH_PARAMS", []));
      setPathParams([]);
    }

    // update bodyParams
    if (Array.isArray(parameterData) && parameterData.length > 0) {
      const formDataParams = memoizedParameterTableData(
        parameterData,
        "formData"
      );
      const bodyTable = memoizedParameterTableData(parameterData, "body");
      if (formDataParams.length > 0) {
        dispatch(setTableData("BODY_PARAMS", addNewRow(formDataParams)));
      } else if (bodyTable.length > 0) {
        dispatch(setTableData("BODY_PARAMS", addNewRow(bodyTable)));
      }
    } else {
      dispatch(setTableData("BODY_PARAMS", []));
    }

    // update queryParams
    if (Array.isArray(parameterData) && parameterData.length > 0) {
      const queryTable = memoizedParameterTableData(parameterData, "query");
      dispatch(setTableData("QUERY_PARAMS", addNewRow(queryTable)));
    } else {
      dispatch(setTableData("QUERY_PARAMS", []));
    }

    // update responseData
    if (responseData && typeof responseData === "object") {
      if (responseData) {
        const responseTable = Object.entries(responseData).map(
          ([status_code, data]) => {
            return {
              key: status_code,
              name: status_code,
              description: data["description"] || null,
              required: null,
              type: null,
            };
          }
        );
        dispatch(setTableData("RESPONSE_DATA", addNewRow(responseTable)));
      } else {
        dispatch(setTableData("RESPONSE_DATA", []));
      }
    } else {
      dispatch(setTableData("RESPONSE_DATA", []));
    }
  };

  const handleUrlInput = (event) => {
    setUrl(event.target.value);

    const regex = /\{([^}]+)\}/g;
    const matches = event.target.value.match(regex);
    if (matches) {
      const values = matches
        .map((param) => param.slice(1, -1))
        .filter((item) => item.trim() !== "");

      if (JSON.stringify(values) !== JSON.stringify(pathParams)) {
        setPathParams(values);
        const table_data = values.map((item) => {
          const index = pathParamsVal["PATH_PARAMS"]?.findIndex(
            (paramData) => paramData.key === item
          );

          if (index !== undefined && index !== -1) {
            return pathParamsVal["PATH_PARAMS"][index];
          }

          return {
            key: item,
            name: item,
            required: true,
            type: "String",
          };
        });
        dispatch(setTableData("PATH_PARAMS", table_data));
      }
    }

    if (matches === null) {
      if (pathParams?.length > 0) {
        dispatch(setTableData("PATH_PARAMS", []));
        setPathParams([]);
      }
    }
  };

  const handleUrlDesc = (event) => {
    setDesc(event.target.value);
  };

  const handleTextAreaKeyDown = (event) => {
    const caretPos = event.target.selectionStart;
    const textAreaValue = event.target.value;
    if (event.shiftKey && event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();

      const textBeforeCursor = textAreaValue.substring(0, caretPos);
      const textAfterCursor = textAreaValue.substring(caretPos);
      const updatedTextAreaValue = textBeforeCursor + "\n" + textAfterCursor;
      setDesc(updatedTextAreaValue);
      event.target.value = updatedTextAreaValue;
      event.target.selectionStart = event.target.selectionEnd = caretPos + 1;
    }
  };

  return (
    <>
      <ConfigProvider
        theme={{
          token: {
            colorPrimaryHover: "#D9D9D9",
            colorBorder: "#D9D9D9",
            colorText: "#404040",
            colorPrimary: "#e7e8ee",
            colorTextPlaceholder: "#A1A09E",
          },
          components: {
            Select: {
              optionSelectedColor: "#333333",
              optionSelectedBg: "#E2D8FF",
            },
            Anchor: {
              colorPrimary: "#7453C8",
              linkPaddingInlineStart: 34,
            },
          },
        }}
      >
        <div className="upper-formdata__container">
          <div className="api-endpoint__container">
            <div className="endpoint__header">
              <h4>API Endpoint</h4>
              <span className="required">*</span>
              <Tooltip
                placement="right"
                title="Enter the API endpoint where the request will be sent. Example: /api/movies/id"
                className="tooltip"
              >
                <FontAwesomeIcon
                  className="tooltip-icon"
                  icon={faQuestionCircle}
                />
              </Tooltip>
            </div>
            <div className="endpoint-input__container">
              <Select
                className="api-method__select"
                defaultValue={"GET"}
                suffixIcon={<DropDownIcon />}
                options={[
                  {
                    value: "GET",
                    label: "GET",
                  },
                  {
                    value: "POST",
                    label: "POST",
                  },
                  {
                    value: "PUT",
                    label: "PUT",
                  },
                  {
                    value: "PATCH",
                    label: "PATCH",
                  },
                  {
                    value: "DELETE",
                    label: "DELETE",
                  },
                ]}
                onChange={handleMethodChange}
                value={apiMethod}
                disabled={disableElement}
              />
              <Input
                className="api-endpoint__input"
                placeholder="eg. /api/movies/id"
                onChange={handleUrlInput}
                value={url}
                ref={inputRef}
                disabled={disableElement}
              />
            </div>
            {url.length === 0 && !firstURL && (
              <p className="error-msg">This field is required</p>
            )}
          </div>
          <div className="endpoint-desc__container">
            <div className="endpoint__header">
              <h4>Description</h4>
              <span className="required">*</span>
              <Tooltip
                placement="right"
                title="Briefly describe the purpose or functionality of the API endpoint."
                className="tooltip"
              >
                <FontAwesomeIcon
                  className="tooltip-icon"
                  icon={faQuestionCircle}
                />
              </Tooltip>
            </div>
            <TextArea
              className="desc__textarea"
              autoSize={{ minRows: 6, maxRows: 6 }}
              onChange={handleUrlDesc}
              value={desc}
              onKeyDown={handleTextAreaKeyDown}
              ref={textAreaRef}
            />
          </div>
          {desc.length === 0 && !firstDesc && (
            <p className="error-msg msg-desc">This field is required</p>
          )}
        </div>
        <div className="lower-formdata__container">
          <div className="formdata__anchor">
            <Anchor
              direction="horizontal"
              getCurrentAnchor={() => selectedAnchor}
              onClick={clickHandler}
              className="formdata-anchor__container parent-data-indicator"
              items={[
                {
                  key: "params",
                  href: "params",
                  title: "Params",
                },
                {
                  key: "body",
                  href: "body",
                  title: "Body",
                },
                {
                  key: "response",
                  href: "response",
                  title: "Response",
                },
              ]}
            />
            {(selectedAnchor === "body" ||
              selectedAnchor === "response" ||
              selectedAnchor === "params") && (
              <>
                {(pathParamsVal["PATH_PARAMS"]?.length > 0 ||
                  pathParamsVal["QUERY_PARAMS"]?.length > 1) && (
                  <span className="child-data-indicator--params" />
                )}
                {pathParamsVal["BODY_PARAMS"]?.length > 1 && (
                  <span className="child-data-indicator--body" />
                )}
                {pathParamsVal["RESPONSE_DATA"]?.length > 1 && (
                  <span className="child-data-indicator--resp" />
                )}
              </>
            )}
          </div>
          <div className="params__container">
            {selectedAnchor === "params" ? (
              <>
                <div className="query-params__container">
                  <div className="path-params__header">
                    <h4>Query Params</h4>
                    <Tooltip
                      placement="right"
                      title="Query parameters are key-value pairs appended to the URL to modify the request. Example: genre=action"
                      className="tooltip"
                    >
                      <FontAwesomeIcon
                        className="tooltip-icon"
                        icon={faQuestionCircle}
                      />
                    </Tooltip>
                  </div>
                  <QueryParamTable
                    table_id={"QUERY_PARAMS"}
                    inputRefs={queryParamsTableRef}
                    textAreaRef={textAreaRef}
                  />
                </div>
                <div className="path-params__container">
                  <div className="path-params__header">
                    <h4>Path Params</h4>
                    <Tooltip
                      placement="right"
                      title="Path parameters are placeholders in the URL path that are replaced with actual values during the request. Example: /movies/{id}"
                      className="tooltip"
                    >
                      <FontAwesomeIcon
                        className="tooltip-icon"
                        icon={faQuestionCircle}
                      />
                    </Tooltip>
                  </div>
                  {pathParams?.length > 0 ? (
                    <QueryParamTable
                      table_id={"PATH_PARAMS"}
                      name_disabled={true}
                      required_disabled={true}
                      new_row_disabled={true}
                      select_disabled={true}
                      delete_disabled={true}
                    />
                  ) : (
                    <p>No Params in the Path</p>
                  )}
                </div>
              </>
            ) : selectedAnchor === "body" ? (
              <div className="body-params__container">
                <div className="path-params__header">
                  <h4>Request Data</h4>
                  <Tooltip
                    placement="right"
                    title="Request body parameters contain data sent in the request body, usually for POST or PUT requests."
                    className="tooltip"
                  >
                    <FontAwesomeIcon
                      className="tooltip-icon"
                      icon={faQuestionCircle}
                    />
                  </Tooltip>
                </div>
                <QueryParamTable
                  table_id={"BODY_PARAMS"}
                  inputRefs={bodyParamsTableRef}
                  textAreaRef={textAreaRef}
                />
              </div>
            ) : (
              <div className="response-data__container">
                <div className="path-params__header">
                  <h4>Response data</h4>
                  <Tooltip
                    placement="right"
                    title={`Response data for the API. Example: { "orders": { "description": "List of orders placed by the user.", "type": "Array" } }`}
                    className="tooltip"
                  >
                    <FontAwesomeIcon
                      className="tooltip-icon"
                      icon={faQuestionCircle}
                    />
                  </Tooltip>
                </div>
                <QueryParamTable
                  table_id={"RESPONSE_DATA"}
                  inputRefs={responseDataTableRef}
                  textAreaRef={textAreaRef}
                />
              </div>
            )}
          </div>
        </div>
      </ConfigProvider>
    </>
  );
};

export default FormData;
