/* eslint-disable no-unused-vars */
import { useState, useEffect, useRef, useCallback } from "react";
import { Input, Switch } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { setTestCodeSteps } from "../../../store/actions/testcodeActions";
import "./TestcaseForm.scss";
import { callToast } from "../../common/Toast/toastHelper";
import { selectTestCase } from "../../../store/selectors/chatSelectors";
import AceEditor from "react-ace";
import "ace-builds/src-noconflict/mode-text";
import "ace-builds/src-noconflict/theme-textmate";
import "ace-builds/src-noconflict/ext-language_tools";

import constants from "../../../constants";
import InfoTooltip from "../../common/InfoTooltip";
const { TextArea } = Input;

const aceEditorStyle = {
  border: "1px solid #d9d9d9",
  borderRadius: "6px",
  lineHeight: "1.5",
  whiteSpace: "pre-wrap",
};

const TestcaseForm = ({ onValidationChange }) => {
  const aceEditorRef = useRef(null);
  const dispatch = useDispatch();
  const TestCaseData = useSelector(selectTestCase);
  const [bulkMode, setBulkMode] = useState(false);
  const [singleInput, setSingleInput] = useState({
    testcase_name: "",
    testcase_description: "",
    teststeps: "",
  });

  const [bulkJson, setBulkJson] = useState("");
  const [errors, setErrors] = useState({
    testcase_name: false,
    teststeps: false,
    bulkJson: false,
  });

  const bulkTextareaRef = useRef(null);

  // Initialize form when TestCaseData changes
  useEffect(() => {
    if (TestCaseData && Object.keys(TestCaseData).length > 0) {
      try {
        setBulkJson(TestCaseData);
        setBulkMode(true);
        dispatch(setTestCodeSteps(TestCaseData));
      } catch (err) {
        callToast(
          {
            title: constants.ERROR,
            description: err.message,
          },
          constants.ERROR_TOAST
        );
      }
    } else {
      // Clear form if TestCaseData is empty
      setBulkJson("");
      setBulkMode(false);
      setSingleInput({
        testcase_name: "",
        testcase_description: "",
        teststeps: "",
      });
    }
  }, [TestCaseData, dispatch]);

  // Validate form whenever inputs change
  useEffect(() => {
    const isValid = bulkMode
      ? bulkJson?.trim() !== ""
      : singleInput?.testcase_name?.trim() && singleInput?.teststeps?.trim();

    onValidationChange?.(isValid);
  }, [bulkJson, singleInput, bulkMode, onValidationChange]);

  // Improved bulk input handler with debouncing

  const triggerValidation = useCallback((input) => {
    const cleanedInput = {
      testcase_name: normalizeText(input.testcase_name),
      testcase_description: normalizeText(input.testcase_description),
      teststeps: nomalizeSteps(input.teststeps), // Use nomalizeSteps instead of normalizeText
    };

    const hasErrors = !cleanedInput.testcase_name || !cleanedInput.teststeps;

    if (hasErrors) {
      setErrors({
        testcase_name: !cleanedInput.testcase_name,
        teststeps: !cleanedInput.teststeps,
        bulkJson: false,
      });
      return;
    }

    let testCaseString = `Test Case: ${cleanedInput.testcase_name}\n`;

    if (cleanedInput.testcase_description) {
      testCaseString += `Description: ${cleanedInput.testcase_description}\n`;
    }

    testCaseString += `Steps:\n${cleanedInput.teststeps}`;

    dispatch(setTestCodeSteps(testCaseString));
  });

  const validateField = useCallback(
    (field, value) => {
      // Only validate required fields (testcase_name and teststeps)
      setErrors((prev) => ({
        ...prev,
        [field]: value === "",
      }));

      if (!bulkMode) {
        setSingleInput((prev) => {
          const updated = {
            ...prev,
            [field]: value,
          };

          const allFilled = updated.testcase_name && updated.teststeps;

          if (allFilled) {
            triggerValidation(updated);
          }

          return updated;
        });
      }
    },
    [bulkMode]
  );
  const handleBulkInputChange = useCallback(
    (e) => {
      const value = e.target?.value;
      setBulkJson(value);

      try {
        if (value?.trim()) {
          dispatch(setTestCodeSteps(value));
        } else {
          setErrors((prev) => ({ ...prev, bulkJson: true }));
        }
      } catch (err) {
        setErrors((prev) => ({ ...prev, bulkJson: true }));
      }
    },
    [dispatch]
  );

  // Normalize text helper
  const normalizeText = (text) => {
    return text
      .replace(/\t+/g, " ")
      .replace(/ {2,}/g, " ")
      .replace(/\n{2,}/g, "\n")
      .trim();
  };

  //Normalize steps
  const nomalizeSteps = (steps) => {
    // First, perform basic text cleaning
    const cleanedText = steps
      .replace(/\t+/g, " ")
      .replace(/ {2,}/g, " ")
      .replace(/\n{2,}/g, "\n")
      .trim();

    // Split into lines
    const lines = cleanedText.split("\n");

    // Add step numbers to each line
    const stepPattern = /^Step\s\d+:\s/;
    const numberedLines = lines.map((line, index) => {
      // If line already has step pattern, replace it
      if (stepPattern.test(line)) {
        return `Step ${index + 1}: ${line.replace(stepPattern, "")}`.trim();
      } else {
        // Otherwise add the step prefix
        return `Step ${index + 1}: ${line}`.trim();
      }
    });

    // Join back to a string with newlines
    return numberedLines.join("\n");
  };

  // Handle form submission
  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();

      if (bulkMode) {
        if (!bulkJson?.trim()) {
          setErrors((prev) => ({ ...prev, bulkJson: true }));
          callToast(
            {
              title: constants.ERROR,
              description: "Bulk input cannot be empty.",
            },
            constants.ERROR_TOAST
          );
          return;
        }

        try {
          dispatch(setTestCodeSteps(bulkJson));
        } catch (err) {
          setErrors((prev) => ({ ...prev, bulkJson: true }));
          callToast(
            {
              title: constants.ERROR,
              description: "Invalid JSON format",
            },
            constants.ERROR_TOAST
          );
        }
      } else {
        const cleanedInput = {
          testcase_name: normalizeText(singleInput.testcase_name),
          testcase_description: normalizeText(singleInput.testcase_description),
          teststeps: nomalizeSteps(singleInput.teststeps), // Use nomalizeSteps instead of normalizeText
        };

        const hasErrors =
          !cleanedInput.testcase_name || !cleanedInput.teststeps;

        if (hasErrors) {
          setErrors({
            testcase_name: !cleanedInput.testcase_name,
            teststeps: !cleanedInput.teststeps,
            bulkJson: false,
          });
          return;
        }

        let testCaseString = `Test Case: ${cleanedInput.testcase_name}\n`;

        if (cleanedInput.testcase_description) {
          testCaseString += `Description: ${cleanedInput.testcase_description}\n`;
        }
        testCaseString += `Steps:\n${cleanedInput.teststeps}`;

        dispatch(setTestCodeSteps(testCaseString));
      }
    },
    [bulkMode, bulkJson, singleInput, dispatch]
  );

  const handleSingleInputChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      setSingleInput((prev) => ({
        ...prev,
        [name]: value,
      }));
    },
    [dispatch]
  );

  const createInputChangeHandler = (field) => (e) => {
    handleSingleInputChange(e);
    // Only validate required fields
    if (field === "testcase_name" || field === "teststeps") {
      validateField(field, e.target.value);
    }
  };

  const createClickHandler = (field) => (e) => {
    // Only validate required fields
    if (field === "testcase_name" || field === "teststeps") {
      validateField(field, e.target.value);
    }
  };

  const toggleBulkMode = useCallback(() => {
    setBulkMode((prev) => !prev);
  }, []);

  return (
    <form className="testcase-form" onSubmit={handleSubmit}>
      <div className="toggle-wrapper">
        <span className="toggle-text" style={{ display: 'flex', alignItems: 'center' }}>
          Raw Input
          <InfoTooltip content="Enable to edit the testcase as raw text or copy-paste multiple steps at once." />
        </span>
        <Switch
          checked={bulkMode}
          onChange={toggleBulkMode}
          className="bulk-toggle"
        />
      </div>

      {!bulkMode ? (
        <div className="single-testcase">
          {/* Testcase Name */}
          <label htmlFor="testcase_name">
            <strong>TestCase Name:</strong>
            <span id="mandatory"> *</span>
            <InfoTooltip content="A unique, descriptive name for this test case." />
          </label>
          <Input
            name="testcase_name"
            placeholder="Name"
            className={`testcaseName ${errors.testcase_name ? "error" : ""}`}
            value={singleInput.testcase_name}
            onChange={createInputChangeHandler("testcase_name")}
            onClick={createClickHandler("testcase_name")}
          />
          {errors.testcase_name && (
            <div className="error-message">Testcase name is required.</div>
          )}

          {/* Testcase Description */}
          <label htmlFor="testcase_description">
            <strong>TestCase Description:</strong>
          </label>
          <TextArea
            name="testcase_description"
            className="testCaseDescription"
            placeholder="Description (Optional)"
            value={singleInput.testcase_description}
            onChange={handleSingleInputChange}
            autoSize
          />

          {/* TestSteps */}
          <label htmlFor="teststeps" style={{ display: 'flex', alignItems: 'center' }}>
            <strong>Enter TestSteps:</strong>
            <span id="mandatory"> *</span>
            <InfoTooltip content="List the steps to execute. Format will automatically handle 'Step X:' numbering." />
          </label>
          <AceEditor
            ref={aceEditorRef}
            name="teststeps"
            mode="text"
            theme="textmate"
            style={aceEditorStyle}
            // className={`testStepDescription ${errors.teststeps ? "error" : ""}`}
            className="testStepDescription"
            value={singleInput.teststeps}
            onFocus={() =>
              createClickHandler("teststeps")({
                target: { value: singleInput.teststeps },
              })
            }
            onChange={(value) => {
              setSingleInput((prev) => ({
                ...prev,
                teststeps: value,
              }));

              validateField("teststeps", value);
            }}
            onLoad={(editor) => {
              editor.session.gutterRenderer = {
                getWidth: function (session, lastLineNumber, config) {
                  return (
                    ("Step " + lastLineNumber).length * config.characterWidth
                  );
                },
                getText: function (session, row) {
                  return "Step " + (row + 1);
                },
              };

              editor.renderer.updateCharacterSize();
              editor.renderer.$loop.schedule(editor.renderer.CHANGE_GUTTER);
              editor.renderer.$loop.schedule(editor.renderer.CHANGE_FULL);
              editor.resize(true);
            }}
            fontSize={14}
            width="100%"
            showPrintMargin={false}
            showGutter={true}
            highlightActiveLine={false}
            editorProps={{ $blockScrolling: Infinity }}
            setOptions={{
              // fontFamily: "DM Sans, monospace",
              useWorker: false,
              wrap: true,
              useSoftTabs: true,
              fixedWidthGutter: true,
            }}
          />
          {errors.teststeps && (
            <div className="error-message">TestSteps are required.</div>
          )}
        </div>
      ) : (
        <div className="bulk-testcase">
          <TextArea
            ref={bulkTextareaRef}
            name="json_input"
            className={`custom-textarea ${errors.bulkJson ? "error" : ""}`}
            value={bulkJson}
            placeholder={`Please provide the input`}
            onChange={handleBulkInputChange}
            autoSize
          />
          {errors.bulkJson && (
            <div className="error-message">Input is required.</div>
          )}
        </div>
      )}
    </form>
  );
};

export default TestcaseForm;
