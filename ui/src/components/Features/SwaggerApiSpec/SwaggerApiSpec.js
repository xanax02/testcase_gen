import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createSelectorCreator, lruMemoize } from "reselect";
import isEqual from "lodash.isequal";
import debounce from "lodash.debounce";
import { Button, Input, Tooltip, Table, Pagination } from "antd";
import { FilterOutlined } from "@ant-design/icons";
import "./SwaggerApiSpec.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuestionCircle } from "@fortawesome/free-solid-svg-icons";
import { ReactComponent as Vector } from "../../../assets/Vector.svg";

import constants from "../../../constants";
import { routes } from "../../../constants/routes";
import CommonModal from "../../common/CommonModal/CommonModal";
import Spinner from "../../common/Spinner/Spinner";
import DropDown from "../../common/DropDown/DropDown";
import APISpecForm from "../APISpecForm/APISpecForm";
import Disclaimer from "../../common/Disclaimer/Disclaimer";
import { cancelHandler } from "../../../constants/apiSpecCancelHandler";
import { createSpecObj } from "../../../libs/apiSpecFilters";
import { selectUser } from "../../../store/selectors/authSelectors";
import {
  selectProjectId,
  selectUserProfile,
} from "../../../store/selectors/RagSelectors";

// Selectors
import {
  selectSwaggerJSON,
  selectSwaggerFetchFailure,
  selectApiSpecOpenState,
  selectApiSpecInputType,
  selectApiSpecURL,
  selectApiSpecDescription,
  selectApiSpecMethod,
  selectApiSpecParamsData,
} from "../../../store/selectors/apiSpecSelector";
import {
  selectLLM,
  selectSelectedLLM,
  selectFocusedSwaggerConversations,
  selectNewSwaggerConversation,
  selectSwaggerUrl,
  selectSwaggerApiFilters,
  selectConvoInputType,
  selectSwaggerPaginationLoading,
} from "../../../store/selectors/chatSelectors";

// Actions
import {
  swaggerApiEndpointJsonData,
  swaggerFetchFailed,
  setSelectedLLM,
  loadLLMs,
  loadNewConvo,
  loadConversations,
  setSelectedConversation,
  initializeSwaggerConversation,
  setNewSwaggerConversationValue,
  setSwaggerUrl,
  updateSwaggerGeneratedTCEndpoint,
  loadSwaggerConversations,
  fetchAllSwaggerApi,
  loadConvoInputType,
  setSwaggerPaginationLoading,
  setMessages,
} from "../../../store/actions/chatActions";
import {
  setAPIspecOpenState,
  setAPISpecFirstRender,
} from "../../../store/actions/apiSpecAction";
import { callToast } from "../../common/Toast/toastHelper";

// Create a custom selector that uses deep equality checking with lruMemoize
const createDeepEqualSelector = createSelectorCreator(lruMemoize, isEqual);
const EMPTY_FILTERS = {};
export const selectFallbackFilters = createDeepEqualSelector(
  [selectSwaggerApiFilters, (_, conversationId) => conversationId],
  (swaggerApiFilters, conversationId) => {
    const filter = swaggerApiFilters.find(
      (filter) => filter.swagger_conversation_id === conversationId
    );
    return filter ? filter.table_filters : EMPTY_FILTERS;
  }
);

const SwaggerApiSpec = () => {
  const inputRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Selectors
  const user = useSelector((state) => selectUser(state));
  const llmData = useSelector((state) => selectLLM(state));
  const apiJson = useSelector((state) => selectSwaggerJSON(state));
  const fetchFailure = useSelector((state) => selectSwaggerFetchFailure(state));
  const modalOpenState = useSelector(selectApiSpecOpenState);
  const selectedLLMData = useSelector((state) => selectSelectedLLM(state));
  const selectedAPISpecUrl = useSelector((state) => selectApiSpecURL(state));
  const selectedAPISpecDesc = useSelector((state) =>
    selectApiSpecDescription(state)
  );
  const selectedAPISpecMethod = useSelector((state) =>
    selectApiSpecMethod(state)
  );
  const selectedAPISpecParams = useSelector((state) =>
    selectApiSpecParamsData(state)
  );
  const selectedAPISpecInputMethod = useSelector((state) =>
    selectApiSpecInputType(state)
  );
  const focusedSwaggerConversations = useSelector((state) =>
    selectFocusedSwaggerConversations(state)
  );
  const newSwaggerConversations = useSelector((state) =>
    selectNewSwaggerConversation(state)
  );
  const selectedSwaggerUrl = useSelector((state) => selectSwaggerUrl(state));
  const selectedSwaggerApiFilters = useSelector((state) =>
    selectSwaggerApiFilters(state)
  );
  const conversationTypes = useSelector((state) => selectConvoInputType(state));

  // States
  const [isDisclaimerClosed, setIsDisclaimerClosed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [invalidUrlRequest, setUrlError] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [disableElement, setDisableValue] = useState(true);
  const [inputDisable, setInputDisable] = useState(false);
  const [currentPage, setCurrentPage] = useState(1); // Track the current page
  const [tableFilters, setFilters] = useState({});
  const [searchTerm, setSearchTerm] = useState(null);
  const [disableSearchElement, setDisableSearchValue] = useState(true);
  const [pageSize, setPageSize] = useState(
    constants.SWAGGER_CONSTANTS.table_page_size
  ); // Default is 10
  const [isLLMDisabled, setIsLLMDisabled] = useState(false);
  const isLoading = useSelector((state) =>
    selectSwaggerPaginationLoading(state)
  );

  const token = sessionStorage.getItem("Token");
  const conversationId = focusedSwaggerConversations?.conversation_id;
  const swagger_url = focusedSwaggerConversations?.swagger_url;
  const totalItems = apiJson?.count || 0;
  const totalPages = Math.ceil(totalItems / pageSize); // Calculate total pages dynamically
  const Users = useSelector(selectUserProfile);
  const projectId = useSelector(selectProjectId);
  const adjustedCurrentPage =
    currentPage > totalPages ? totalPages : currentPage; // Ensure current page doesn't exceed the total pages
  const showTotal = (total, range) =>
    `${range[0]}-${range[1]} of ${total} items`;

  const fallbackFilters = useSelector((state) =>
    selectFallbackFilters(state, conversationId)
  ); // handle filters
  useEffect(() => {
    if (token) {
      dispatch(loadLLMs());
      dispatch(loadConvoInputType(constants.TESTCASE_GENERATION));
    }
  }, []);

  useEffect(() => {
    // When the conversation changes, clear local filters
    setFilters({});
    if (typeof conversationId !== "string" || conversationId.trim() === "") {
      return;
    }

    if (selectedSwaggerApiFilters && focusedSwaggerConversations) {
      const prevFilters = selectedSwaggerApiFilters.find(
        (filter) => filter.swagger_conversation_id === conversationId
      );
      if (prevFilters) {
        // Update the local state only when the conversation or selected filters change
        setPageSize(prevFilters?.table_filters?.page_limit);
        setCurrentPage(prevFilters?.table_filters?.page_number);
        setSearchTerm(prevFilters?.table_filters?.search_value);
      } else {
        // Set default values
        setCurrentPage(1);
        setPageSize(constants.SWAGGER_CONSTANTS.table_page_size);
        setSearchTerm(null);
      }
    }
  }, [conversationId]);

  useEffect(() => {
    if (typeof swagger_url !== "string" || swagger_url.trim() === "") {
      return;
    }
    dispatch(setSwaggerUrl(swagger_url));
  }, [swagger_url]);

  useEffect(() => {
    if (newSwaggerConversations) {
      dispatch(setSelectedLLM(null));
      setInputDisable(false);
      setDisableValue(false);
      setIsLLMDisabled(false);
      if (!invalidUrlRequest) {
        dispatch(setSwaggerUrl(null));
      }
    } else {
      setIsLLMDisabled(true);
    }
  }, [newSwaggerConversations]);

  useEffect(() => {
    if (focusedSwaggerConversations) {
      const fixedLLm = llmMenuItems?.find(
        (inst) => inst.id === focusedSwaggerConversations.llm
      );
      dispatch(setSelectedLLM(fixedLLm));
      setInputDisable(true);
      setDisableValue(false);
    }
  }, [focusedSwaggerConversations]);

  // Wrap handleFetchData in a useCallback so it doesn’t change on every render
  const handleFetchData = useCallback(
    (filters) => {
      if (typeof conversationId !== "string" || conversationId.trim() === "") {
        return;
      }
      if (conversationId) {
        dispatch(fetchAllSwaggerApi(focusedSwaggerConversations, filters));
      }
    },
    [dispatch, conversationId]
  );

  // Create a debounced version of your fetch function.
  const debouncedFetchData = useCallback(
    debounce((filters) => {
      handleFetchData(filters);
    }, 300),
    [handleFetchData]
  );

  useEffect(() => {
    if (conversationId) {
      // Choose which filters to use (either your local tableFilters or fallback to any defaults)
      const filtersToUse =
        Object.keys(tableFilters).length > 0 ? tableFilters : fallbackFilters;
      debouncedFetchData(filtersToUse);

      // Cleanup the debounce on unmount or when dependencies change
      return () => {
        debouncedFetchData.cancel();
      };
    }
  }, [tableFilters, conversationId, fallbackFilters]);

  // Update table menu items whenever apiJson changes
  useEffect(() => {
    if (apiJson && Users !== undefined && Users !== null) {
      dispatch(loadSwaggerConversations(user?.user, projectId));
      navigate(
        `${routes.TESTCASE_GENERATION.NEW_SWAGGER_CHAT}${conversationId}`
      );
      dispatch(setNewSwaggerConversationValue(false));
      setUrlError(false);
      setErrorMsg(null);
      setLoading(false);
      setInputDisable(true);
    } else {
      setInputDisable(false);
      dispatch(setSwaggerUrl(null));
    }
  }, [apiJson,Users]);

  useEffect(() => {
    if (fetchFailure) {
      setLoading(false);
      dispatch(swaggerFetchFailed(false));
      setUrlError(true);
      setErrorMsg("Provide correct URL");
    }
  }, [fetchFailure]);

  //selected dropdown items constants
  const DEFAULT_LLM = llmData && {
    id: llmData[0]?.llm_id,
    title: llmData[0]?.label,
  };

  const llmMenuItems = llmData?.map((llm) => {
    return { id: llm.llm_id, title: llm.label, status: llm.status };
  });

  const handlePageChange = (page, size) => {
    setFilters((tableFilters) => ({
      ...tableFilters,
      page_number: page,
      page_limit: size,
    }));
    setCurrentPage(page);
    setPageSize(size);
    dispatch(setSwaggerPaginationLoading(true));
  };

  const handleFilterChange = (_, newFilters, sorter) => {
    const methods = newFilters.method ? newFilters.method : null;
    const isTestCasesGenerated = newFilters.ApiGeneratedTestcases
      ? newFilters.ApiGeneratedTestcases[0]
      : null;
    const api_sections = newFilters.tags ? newFilters.tags : null;

    const sortBy = sorter.order
      ? sorter.order === "ascend"
        ? "alphabetically"
        : "reverse"
      : null;

    const search_value = searchTerm ? searchTerm : null;

    setFilters({
      methods,
      is_generated: isTestCasesGenerated,
      sort_criteria: sortBy,
      api_sections,
      search_value,
      page_number: 1,
      page_limit: constants.SWAGGER_CONSTANTS.table_page_size,
    });
    setCurrentPage(1);
    setPageSize(constants.SWAGGER_CONSTANTS.table_page_size);
    dispatch(setSwaggerPaginationLoading(true));
  };

  const selectedLLM = (selected_llm) => {
    return dispatch(setSelectedLLM(selected_llm));
  };

  const callbackLoadNewConv = (respPromise, dispatch) => {
    respPromise
      .then((resp) => {
        if (resp.data?.status?.status_type === "SUCCESS") {
          const newConversationId = resp?.data?.data?.conversation_id;
          user?.id && dispatch(loadConversations(user?.id, projectId));
          dispatch(
            updateSwaggerGeneratedTCEndpoint({
              endpoint: selectedAPISpecUrl,
              method: selectedAPISpecMethod,
              testcase_chat_id: newConversationId,
              swagger_chat_id: conversationId,
            })
          );
          dispatch(setSelectedConversation(resp?.data?.data));
          // dispatch(
          //   loadLLMResponse(
          //     resp.data?.data?.conversation_id,
          //     resp.data?.data?.mappings[0]
          //   )
          // );
          debouncedFetchData(tableFilters);

          // Navigate to the newly created test case
          navigate(`${routes.TESTCASE_GENERATION.PATH}${newConversationId}`);
        }
      })
      .catch((error) => {
        const errorMessage =
          error?.response?.data?.message ||
          error?.message ||
          "Failed to create testcases. Please try again.";

        callToast(
          {
            title: constants.ERROR,
            description: errorMessage,
          },
          constants.ERROR_TOAST
        );
      });
  };

  const dispatchFunc = (content) => {
    let title = "";
    if (selectedAPISpecMethod === "FORM")
      title = `Testcases for api ${selectedAPISpecUrl}`;
    else {
      title = `Testcases for ${content.slice(1, 30)}`;
    }
    const conversationTypeId = conversationTypes
      .filter(
        (conv) =>
          conv.label === constants.SWAGGER_CONSTANTS.testcase_conversation_type
      )
      .map((conv) => conv.id);
    dispatch(
      loadNewConvo(
        {
          title: title,
          conversation_input_type: conversationTypeId,
          llm: selectedLLMData?.id,
          userid: user?.id,
          content: content,
          project: Users?.current_project ?? null,
        },
        callbackLoadNewConv
      )
    );
  };

  const handleEndpointClick = (record) => {
    cancelHandler(dispatch);
    const apiData = getEndpointMethodData(record);
    dispatch(swaggerApiEndpointJsonData(apiData));

    dispatch(setAPISpecFirstRender(false));
    dispatch(setAPIspecOpenState(true));
  };

  const handleFormConfirm = () => {
    if (selectedAPISpecInputMethod === "FORM") {
      if (selectedAPISpecUrl?.length > 0 && selectedAPISpecDesc?.length > 0) {
        const filterdSpecObject = createSpecObj({
          api_endpoint: selectedAPISpecUrl,
          method: selectedAPISpecMethod,
          description: selectedAPISpecDesc,
          parameters: selectedAPISpecParams,
        });
        // cancelHandler(dispatch);
        dispatch(setMessages([]));
        dispatchFunc(filterdSpecObject);
        dispatch(setAPIspecOpenState(false));
      }
    }
  };

  const getApiSectionsList = (sections_list) => {
    if (sections_list) {
      const fn_sections_list = sections_list.map((tag) => ({
        text: tag,
        value: tag,
      }));
      return fn_sections_list;
    } else {
      return [];
    }
  };

  // Updates the search filter and resets pagination to their default states.
  const resetSearchFilters = (value) => {
    setFilters((tableFilters) => ({
      ...tableFilters,
      search_value: value,
      page_number: 1,
      page_limit: constants.SWAGGER_CONSTANTS.table_page_size,
    }));
    setCurrentPage(1);
    setPageSize(constants.SWAGGER_CONSTANTS.table_page_size);
    dispatch(setSwaggerPaginationLoading(true));
  };

  // Debounced function to update the search filter.
  const debouncedUpdateSearchFilter = useCallback(
    debounce((value) => {
      resetSearchFilters(value);
    }, 300),
    []
  );

  const handleSearchFilterChange = (event) => {
    const value = event.target.value;
    setSearchTerm(value);
    setDisableSearchValue(value.trim() === ""); // Disable if empty

    // If the input is empty, clear the search filter immediately.
    if (value.trim() === "") {
      resetSearchFilters(null);
    }
  };

  const handleEndpointSearch = () => {
    // Cancel any pending debounced updates
    debouncedUpdateSearchFilter.cancel();
    resetSearchFilters(searchTerm);
  };

  const handleSearchFilterEnter = (event) => {
    if (event.key === "Enter" && event.target.value.trim() !== "") {
      // Cancel any pending debounced updates for immediate action.
      debouncedUpdateSearchFilter.cancel();
      const value = event.target.value.trim();
      dispatch(setSwaggerPaginationLoading(true));
      resetSearchFilters(value);
    }
  };

  const handleUrlInput = (event) => {
    setDisableValue(event.target.value ? false : true);
    dispatch(setSwaggerUrl(event.target.value));
  };

  const handleFetchClick = () => {
    if (selectedSwaggerUrl) {
      dispatch(swaggerFetchFailed(false));
      setLoading(true);
      dispatch(setNewSwaggerConversationValue(false));
      dispatch(
        initializeSwaggerConversation({
          swagger_url: selectedSwaggerUrl,
          title: `Swagger URL: ${selectedSwaggerUrl}`,
          llm: selectedLLMData?.id || DEFAULT_LLM?.id,
          project: Users?.current_project,
        })
      );
      setIsLLMDisabled(true);
    }
  };

  const handleInputEnter = (event) => {
    if (event.key === "Enter") {
      handleFetchClick();
    }
  };

  const handleGenerateTestcaseClick = (chat_id) => {
    const chatRoute = `${routes.TESTCASE_GENERATION.PATH}${chat_id}`;
    navigate(chatRoute);
  };

  const getEndpointMethodData = (record) => {
    if (record?.endpoint) {
      // Add endpoint and method to the result
      const enrichedData = {
        endpoint: record?.endpoint,
        method: record?.method.toUpperCase(),
        description: record?.description,
        pathData: record?.path_parameters,
        parameterData: record?.parameters,
        responses: record?.responses,
        swaggerUrl: selectedSwaggerUrl,
      };
      return enrichedData;
    } else {
      return null;
    }
  };

  const handleDisclaimerClose = () => {
    setIsDisclaimerClosed(true);
  };

  return (
    <div className="swagger_apispec__body">
      <CommonModal
        childComp={APISpecForm}
        defaultModal={false}
        open={modalOpenState}
        setOpen={setAPIspecOpenState}
        title={"API Specification"}
        handleConfirm={handleFormConfirm}
        okText={"Generate"}
        onCancel={() => cancelHandler(dispatch)}
      />
      <div className="content__topcontainer">
        <div
          className={`disclaimer-testcase ${
            isDisclaimerClosed ? "no-display" : ""
          }`}
        >
          <Disclaimer small={true} closeHandler={handleDisclaimerClose} />
        </div>

        <div className="content__innercontainer">
          <div className="content__inner_innercontainer">
            {/* LLM Selection Dropdown */}
            <div className="dropdown__container--llm_data">
              {llmData ? (
                <DropDown
                  prefix_icon={<Vector />}
                  placeholder={"Select Large Language Model"}
                  dataSetter={selectedLLM}
                  dataLoader={loadLLMs}
                  selectedItem={selectedLLMData ? selectedLLMData : DEFAULT_LLM}
                  menuItems={llmMenuItems}
                  entityText="Select a model"
                  disabled={isLLMDisabled}
                />
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* Swagger Area */}
      <div className="swagger-apispec__main">
        <div className="swagger-apispec__main_div_top">
          <div className="swagger-apispec__head_div">
            <span className="swagger-apispec__head_div__heading">
              Swagger API
            </span>
            <div>
              <span className="required">*</span>
              <Tooltip
                placement="right"
                title="Enter your Swagger docs URL to view API definitions. Then, click on a endpoint to generate test cases for the API"
                className="tooltip"
              >
                <FontAwesomeIcon
                  className="tooltip-icon"
                  icon={faQuestionCircle}
                />
              </Tooltip>
            </div>
          </div>
          <div
            className="swagger-spispec__input_container"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <Input
              className="swagger-api-endpoint__input"
              placeholder="Enter Swagger URL"
              onChange={handleUrlInput}
              onKeyDown={handleInputEnter}
              value={selectedSwaggerUrl}
              ref={inputRef}
              disabled={inputDisable}
            />
            <Button
              className="url_input_enter--btn"
              onClick={handleFetchClick}
              disabled={disableElement}
            >
              {loading ? (
                <Spinner small={true} /> // Show a spinner while loading
              ) : apiJson ? (
                <span>Pull Latest</span>
              ) : (
                <span>Fetch</span>
              )}
            </Button>
          </div>
          {invalidUrlRequest && <p className="url--error-msg">{errorMsg}</p>}
        </div>

        <div className="swagger-table-container">
          {apiJson && (
            <>
              <div className="swagger-table__search_endpoint">
                <Input
                  className="swagger-table__search_endpoint__input"
                  placeholder="Search endpoints..."
                  allowClear
                  size="middle"
                  onChange={handleSearchFilterChange}
                  onKeyDown={handleSearchFilterEnter}
                  value={searchTerm}
                  ref={inputRef}
                />
                <Button
                  className="swagger-table__search_endpoint_enter--btn"
                  onClick={handleEndpointSearch}
                  disabled={disableSearchElement}
                >
                  <span>Search</span>
                </Button>
              </div>
              <Table
                key={conversationId}
                dataSource={apiJson?.results || []}
                rowKey="endpoint_id"
                size="middle"
                loading={isLoading}
                pagination={false} // Disable internal pagination
                onChange={handleFilterChange}
              >
                <Table.Column
                  title="Endpoint"
                  dataIndex="endpoint"
                  key="endpoint"
                  width={350}
                  ellipsis
                  sorter={true}
                  defaultSortOrder={
                    selectedSwaggerApiFilters.find(
                      (item) => item.swagger_conversation_id === conversationId
                    )?.table_filters?.sort_criteria === "reverse"
                      ? "descend"
                      : selectedSwaggerApiFilters.find(
                          (item) =>
                            item.swagger_conversation_id === conversationId
                        )?.table_filters?.sort_criteria === "alphabetically"
                      ? "ascend"
                      : null
                  }
                  render={(text, record) => (
                    <Tooltip title={text}>
                      <span
                        onClick={() => {
                          handleEndpointClick(record);
                        }}
                        style={{
                          display: "block",
                          textAlign: "left",
                          textDecoration: "underline",
                          padding: "0 0.67rem",
                          color: "#6695e6",
                          cursor: "pointer",
                          width: "95%",
                          textOverflow: "ellipsis",
                          fontSize: "15px",
                        }}
                      >
                        {text}
                      </span>
                    </Tooltip>
                  )}
                />
                <Table.Column
                  title="Method"
                  dataIndex="method"
                  key="method"
                  width={160}
                  filters={constants.SWAGGER_CONSTANTS.api_method_table_field}
                  filterMultiple={true}
                  filteredValue={
                    selectedSwaggerApiFilters.find(
                      (item) => item.swagger_conversation_id === conversationId
                    )?.table_filters?.methods || null
                  }
                  filterIcon={(filtered) => (
                    <FilterOutlined
                      style={{ color: filtered ? "#1890ff" : undefined }}
                    />
                  )}
                  render={(text) => (
                    <Tooltip title={text}>
                      <div
                        style={{
                          display: "block",
                          textAlign: "left",
                          width: "95%",
                          padding: "0 0.67rem",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          fontSize: "15px",
                        }}
                      >
                        {text}
                      </div>
                    </Tooltip>
                  )}
                />
                <Table.Column
                  title="Section"
                  dataIndex="tags"
                  key="tags"
                  width={180}
                  filters={getApiSectionsList(apiJson.api_sections)}
                  filterMultiple={true}
                  filteredValue={
                    selectedSwaggerApiFilters.find(
                      (item) => item.swagger_conversation_id === conversationId
                    )?.table_filters?.api_sections || null
                  }
                  filterIcon={(filtered) => (
                    <FilterOutlined
                      style={{ color: filtered ? "#1890ff" : undefined }}
                    />
                  )}
                  render={(text) => (
                    <Tooltip title={text}>
                      <div
                        style={{
                          display: "block",
                          textAlign: "left",
                          width: "95%",
                          padding: "0 0.67rem",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          fontSize: "15px",
                        }}
                      >
                        {text}
                      </div>
                    </Tooltip>
                  )}
                />
                <Table.Column
                  title="Description"
                  dataIndex="description"
                  key="description"
                  width={400}
                  render={(text) => (
                    <Tooltip title={text}>
                      <div
                        style={{
                          display: "block",
                          textAlign: "left",
                          width: "95%",
                          whiteSpace: "nowrap",
                          padding: "0 0.67rem",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          fontSize: "15px",
                        }}
                      >
                        {text}
                      </div>
                    </Tooltip>
                  )}
                />
                <Table.Column
                  title="Generated Testcases"
                  dataIndex="ApiGeneratedTestcases"
                  key="ApiGeneratedTestcases"
                  width={200}
                  filters={constants.SWAGGER_CONSTANTS.is_generated_table_field}
                  filterMultiple={false}
                  filteredValue={
                    selectedSwaggerApiFilters.find(
                      (item) => item.swagger_conversation_id === conversationId
                    )?.table_filters?.is_generated !== null
                      ? [
                          selectedSwaggerApiFilters.find(
                            (item) =>
                              item.swagger_conversation_id === conversationId
                          )?.table_filters?.is_generated,
                        ]
                      : null || null
                  }
                  filterIcon={(filtered) => (
                    <FilterOutlined
                      style={{ color: filtered ? "#1890ff" : undefined }}
                    />
                  )}
                  render={(text, record) => (
                    <Tooltip title={text}>
                      <Button
                        className="generated_testcase__btn"
                        onClick={() =>
                          handleGenerateTestcaseClick(
                            record.testcase_conversation
                          )
                        }
                        disabled={!record?.is_testcases_generated}
                      >
                        <span>Generated Testcases</span>
                      </Button>
                    </Tooltip>
                  )}
                />
              </Table>
              <Pagination
                className="swagger-table__pagination"
                current={adjustedCurrentPage}
                pageSize={pageSize}
                total={totalItems}
                showTotal={showTotal}
                onChange={handlePageChange}
                showSizeChanger
                showQuickJumper
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SwaggerApiSpec;
