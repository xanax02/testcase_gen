import React, { useEffect, useState } from "react";
import AceEditor from "react-ace";
import "ace-builds/src-noconflict/mode-python";
import "ace-builds/src-noconflict/theme-github";
import "ace-builds/src-noconflict/ext-language_tools";

import "./TestcodeTemplate.scss";
import { Input, Select } from "antd";
import {
  setTestTemplateCode,
  setTestTemplateName,
  setTestTemplateSteps,
} from "../../../store/actions/testcodeActions";
import { debounceDispatch } from "../../../libs/debounceDispatch";
import { useDispatch, useSelector } from "react-redux";
import {
  selectFlag,
  selectTestTemplateCode,
  selectTestTemplateSteps,
} from "../../../store/selectors/testcodeSelector";
import InfiniteScrollSearch from "../../common/InfiniteScrollSearch/InfiniteScrollSearch";
import {
  fetchRagInfoTableRowData,
  loadProjectJsonData,
  setInfiniteScrollDataEmpty,
} from "../../../store/actions/RagActions";
import {
  selectDetails,
  selectInfiniteScrollData,
  selectJsonloading,
  selectRagInfoDataTotal,
} from "../../../store/selectors/RagSelectors";
import { sanitizeForInifiniteScroll } from "../../../libs/dataSanitizer";
import InfoTooltip from "../../common/InfoTooltip";

const langOptions = [
  { value: "python", label: "Python" },
  { value: "javascript", label: "Javascript", disabled: true },
  { value: "c", label: "C", disabled: true },
  { value: "java", label: "Java", disabled: true },
];

const TestcodeTemplate = ({ chunkTemplate, chunkName }) => {
  const selectedTestTemplateCode = useSelector(selectTestTemplateCode);
  const selectedTestTemplateSteps = useSelector(selectTestTemplateSteps);

  // const selectedTestTemplateCode = testcode || testTemplateCode;
  // const selectedTestTemplateSteps = teststeps || testTemplateSteps;
  const selectedTestcodeFlag = useSelector(selectFlag);
  const [code, setCode] = useState(selectedTestTemplateCode || "");
  const [steps, setSteps] = useState(selectedTestTemplateSteps || "");
  const [mode, setMode] = useState("python");
  const [tcName, setTcName] = useState("");

  const dispatch = useDispatch();

  const handleCodeChange = (value) => {
    debounceDispatch(value, setTestTemplateCode); //needs to be updated with custom debounce hook
    setCode(value);
  };

  const handleStepsChange = (event) => {
    debounceDispatch(event.target?.value, setTestTemplateSteps); //needs to be updated with custom debounce hook
    setSteps(event?.target?.value);
  };

  const handleTcNameChange = (event) => {
    debounceDispatch(event?.target?.value, setTestTemplateName);
    setTcName(event?.target?.value);
  };

  const handleSelectChange = (value) => {
    setMode(value);
  };

  useEffect(() => {
    setCode(selectedTestTemplateCode || "");
    setSteps(selectedTestTemplateSteps || "");
  }, [
    selectedTestcodeFlag,
    selectedTestTemplateCode,
    selectedTestTemplateSteps,
  ]);

  ///////////// search fields utils ////////////
  const [sanitizedData, setSanitizedData] = useState([]); // data after properly parsed for infiniteScrollingComponent

  const testcases = useSelector(selectInfiniteScrollData);
  const dataLoading = useSelector(selectJsonloading);
  const project_id = useSelector(selectDetails)?.id;
  const dataCount = useSelector(selectRagInfoDataTotal);

  // to senitize data when testcases changes
  useEffect(() => {
    const sanitizedTestcases = sanitizeForInifiniteScroll({
      data: testcases,
      key: "id",
      label: "testcase_name",
      description: "data",
    });
    setSanitizedData(sanitizedTestcases);
  }, [testcases]);

  const dataFetcher = ({ ...params }) => {
    const queryObj = {};
    if (params.name) {
      queryObj["name"] = params.name;
    }
    if (params.sort_by) {
      queryObj["sort_by"] = params.sort_by;
    }
    if (params.offset) {
      queryObj["offset"] = params.offset;
    }
    if (params.limit) {
      queryObj["limit"] = params.limit;
    }
    dispatch(loadProjectJsonData({ project_id, ...queryObj }, true));
  };

  const blurCleanup = () => {
    dispatch(setInfiniteScrollDataEmpty());
  };

  const handleItemSelect = (item) => {
    dispatch(fetchRagInfoTableRowData(item, true)); // needs to be change
  };

  return (
    <div
      className={
        chunkTemplate
          ? "template__container margin-inline-zero"
          : "template__container"
      }
    >
      {/* <div className="template-heading">
        {score !== undefined && `Score: ${Number(score).toFixed(3)}`}
      </div> */}

      {/* testcase seach input */}
      {!chunkTemplate && (
        <div className="tc-search-input">
          <InfiniteScrollSearch
            dataFetcher={dataFetcher}
            loading={dataLoading}
            data={sanitizedData}
            count={dataCount}
            blurCleanup={blurCleanup}
            onItemSelect={handleItemSelect}
          />
        </div>
      )}

      {/* testcase name */}
      {chunkName && (
        <div className="tc-name-block">
          <p className="template-heading tc-name-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            Testcase Name
            <InfoTooltip content="Unique identifier for this test case." />
          </p>
          <input
            id="tcNameInput"
            type="text"
            placeholder="Testcase name"
            className="tc-name-input"
            value={tcName}
            onChange={(e) => handleTcNameChange(e)}
          />
        </div>
      )}

      {/* Test Steps Section */}
      <div
        className={
          !chunkTemplate ? "template-testcase margin-top" : "template-testcase"
        }
      >
        <p className="template-heading" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          Teststeps
          <InfoTooltip content="Describe the sequence of actions and expected results for this test." />
        </p>
        <Input.TextArea
          id="teststep-text-editor"
          value={steps}
          className="template-input"
          autoSize={{ minRows: 8, maxRows: 12 }}
          onChange={handleStepsChange}
        />
      </div>

      {/* Test Code Section */}
      <div className="template-testcode">
        <div className="template-heading testcode-heading">
          <p className="template-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            Testcode
            <InfoTooltip content="The executable code implementation for the defined test steps." />
          </p>
          <Select
            className="template-options"
            defaultValue={"python"}
            onChange={handleSelectChange}
            options={langOptions}
          />
        </div>
        <AceEditor
          value={code}
          className="template__code-editor"
          mode={mode}
          theme="github"
          onChange={handleCodeChange}
          name="THIS_IS_CODE_EDITOR"
        />
      </div>
    </div>
  );
};

export default TestcodeTemplate;
