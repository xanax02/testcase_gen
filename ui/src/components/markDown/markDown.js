/* eslint-disable no-unused-vars */
/* eslint-disable react/no-children-prop */
import React, { useEffect, useLayoutEffect, useState, useMemo, useRef } from "react";
import ReactDOM from "react-dom";
import ReactMarkdown from "react-markdown";
import "./markDown.scss";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { dracula } from "react-syntax-highlighter/dist/cjs/styles/prism";
import remarkGfm from "remark-gfm";
import CodeCopyBtn from "../copyCodeButton/copyCodeButton";
import DownloadProvider from "../DownloadProvider/DownloadProvider";
import { Radio, Tooltip } from "antd";
import constants from "../../constants";

/**
 * Renders the MarkDowns component with working step highlights.
 *
 * @param {object} content - The markdown content to render.
 * @return {JSX.Element} The rendered component.
 */
function MarkDowns({ content, selectedApp = null }) {
  const [steps, setSteps] = useState([]);
  const [activeStep, setActiveStep] = useState(null);
  const [codeViewMode, setCodeViewMode] = useState("normal"); // "normal" or "stepwise"

  useEffect(() => {
    const stepRegex = /(#\s*Step\s*(\d+):\s*(.*?)(?=\n|$))|(?:#\s*-+\s*#\n#\s*Step\s*(\d+):\s*(.*?)\s*#\n#\s*-+\s*#)|("""\s*Step\s*(\d+)\.\s*(.*?)(?=\s*"""))|(?:#-{2,}\n#\s*STEP\s*(\d+):\s*(.*?)(?=\n|$))/gmi;
    const foundSteps = [];
    let match;
    while ((match = stepRegex.exec(content)) !== null) {
      let number = null;
      let title = null;

      if (match[2]) {
        // Format 1: # Step 1: Add two numbers
        number = parseInt(match[2]);
        title = match[3].trim();
      } else if (match[4]) {
        // Format 2: # ---------------------------------------------------------------- #\n# Step 2: Test the add function #\n# ---------------------------------------------------------------- #
        number = parseInt(match[4]);
        title = match[5].trim();
      } else if (match[6]) {
        // Format 3: """ Step 1. Create tempuser on agent machine and set password. """
        number = parseInt(match[7]);
        title = match[8].trim();
      } else if (match[9]) {
        // Format 4: #-------------------------------------------------------------------\n# STEP 3: Multiply two numbers\n#-------------------------------------------------------------------
        number = parseInt(match[9]);
        title = match[10].trim();
      }

      if (number !== null && title !== null) {
        foundSteps.push({ number, title });
      }
    }
    setSteps(foundSteps);
  }, [content]);

  const handleStepClick = (stepNumber) => {
    setActiveStep(stepNumber);
  };

  // Handler for radio group
  const handleCodeViewChange = (e) => {
    setCodeViewMode(e.target.value);
    if (e.target.value === "normal") {
      setActiveStep(null);
    }
  };

  // Pre component with CodeCopyBtn and DownloadProvider
  // Pre component with CodeCopyBtn and DownloadProvider
  const Pre = ({ children, codeViewMode }) => (
    <pre className={`markdown-pre${codeViewMode === "stepwise" ? " stepwise-fullwidth" : ""}`}>
      <CodeCopyBtn>{children}</CodeCopyBtn>
      {children}
      <DownloadProvider>{children}</DownloadProvider>
    </pre>
  );

  // Refs for dynamic height calculation and scrolling
  const codeContainerRef = useRef(null);
  const stepPanelRef = useRef(null);

  // State for dynamic height
  const [containerHeight, setContainerHeight] = useState(500);

  // Dynamically set height to max(minHeight, stepPanel.scrollHeight)
  useLayoutEffect(() => {
    if (stepPanelRef.current) {
      // Defer height calculation until after DOM update
      requestAnimationFrame(() => {
        const minHeight = 500;
        const stepsHeight = stepPanelRef.current.scrollHeight;
        setContainerHeight(Math.max(minHeight, stepsHeight));
      });
    }
  }, [steps, activeStep, codeViewMode]);

  // Memoize components to ensure re-render on activeStep change
  const markdownComponents = useMemo(
    () => ({
      pre: (props) => <Pre {...props} codeViewMode={codeViewMode} />,
      code({ node, inline, className, children, ...props }) {
        const match = /language-(\w+)/.exec(className || "");
        let codeContent = Array.isArray(children) ? children.join("") : String(children);

        if (!inline && match) {
          if (!codeContent.trim()) {
            return <code {...props}>{codeContent}</code>;
          }

          // Split code into lines
          const lines = codeContent.split("\n");

          // Find step comment line indices
          const stepLineRegex = new RegExp('^\\s*(?:#|//|\\*|""")\\s*Step (\\d+)[.:]', 'i');
          const stepIndices = [];
          lines.forEach((line, idx) => {
            const match = stepLineRegex.exec(line);
            if (match) {
              stepIndices.push({ index: idx, number: parseInt(match[1]) });
            }
          });

          // Filter steps relevant to this code block
          const relevantSteps = steps.filter((step) =>
            stepIndices.some((si) => si.number === step.number)
          );

          // Find the range for the active step
          let highlightStart = -1;
          let highlightEnd = -1;
          if (codeViewMode === "stepwise" && activeStep !== null) {
            for (let i = 0; i < stepIndices.length; i++) {
              if (stepIndices[i].number === activeStep) {
                highlightStart = stepIndices[i].index;
                // Default: next step or end of code
                let nextStepIndex = i + 1 < stepIndices.length ? stepIndices[i + 1].index : lines.length;
                highlightEnd = nextStepIndex;

                // Always stop at first empty line after start, or next step, whichever comes first
                for (let j = highlightStart + 1; j < nextStepIndex; j++) {
                  if (lines[j].trim() === "") {
                    highlightEnd = j;
                    break;
                  }
                }

                // Exclude last empty line from highlight for all steps
                if (
                  highlightEnd > highlightStart &&
                  lines[highlightEnd - 1] &&
                  lines[highlightEnd - 1].trim() === ""
                ) {
                  highlightEnd = highlightEnd - 1;
                }
                break;
              }
            }
          }

          // Use customStyle and className for highlighting
          const getLineProps = (lineNumber) => {
            if (codeViewMode !== "stepwise") return {};
            const isHighlighted =
              highlightStart !== -1 &&
              lineNumber - 1 >= highlightStart &&
              lineNumber - 1 < highlightEnd;
            return isHighlighted
              ? {
                style: { backgroundColor: "rgba(116, 83, 200, 0.4)", display: "block" },
                className: "highlighted-step",
                "data-highlighted-step": "true",
              }
              : {};
          };

          // Prepare code string for SyntaxHighlighter
          const codeForSyntaxHighlighter = lines.join("\n");
          if (codeViewMode === "stepwise" && stepIndices.length > 0) {
            return (
              <>
                {selectedApp == constants.TESTCODE_GENERATION && (
                  <div style={{ margin: "8px 16px" }}>
                    <Radio.Group
                      value={codeViewMode}
                      onChange={handleCodeViewChange}
                      size="middle"
                      optionType="button"
                      buttonStyle="solid"
                    >
                      <Radio.Button value="normal">Normal Code</Radio.Button>
                      <Radio.Button
                        value="stepwise"
                        disabled={steps.length === 0}
                      >
                        Stepwise Code
                      </Radio.Button>
                    </Radio.Group>
                  </div>
                )}
                <div
                  className="stepwise-code-container"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "220px 1fr",
                    height: containerHeight,
                    minHeight: containerHeight,
                    maxHeight: containerHeight,
                    marginTop: "1.5rem",
                    marginBottom: "1.5rem",
                    background: "rgb(40, 42, 54)",
                  }}
                >
                  <div
                    className="steps-panel"
                    ref={stepPanelRef}
                    style={{
                      height: "100%",
                      overflow: "hidden",
                    }}
                  >
                    {relevantSteps.map((step) => (
                      <Tooltip key={step.number} title={`Step ${step.number} : ${step.title}`} placement="top">
                        <button
                          className={`step-btn ${activeStep === step.number ? "active" : ""}`}
                          onClick={() => handleStepClick(step.number)}
                          type="button"
                        >
                          <span className="step-btn-text">
                            Step {step.number} : {step.title}
                          </span>
                        </button>
                      </Tooltip>
                    ))}
                  </div>
                  <div
                    className="syntax-scroll-x-python"
                    style={{
                      width: "100%",
                      height: "100%",
                      overflowY: "auto",
                      overflowX: "auto",
                    }}
                    ref={codeContainerRef}
                  >
                    <div style={{ width: "100%", paddingTop: "8px" }}>
                      <SyntaxHighlighter
                        style={dracula}
                        language={match[1]}
                        wrapLines={true}
                        useInlineStyles={true}
                        lineProps={getLineProps}
                        showLineNumbers={true}
                        {...props}
                      >
                        {codeForSyntaxHighlighter}
                      </SyntaxHighlighter>
                    </div>
                  </div>
                </div>
              </>
            );
          }
          // Normal code block rendering
          return (
            <>
              {selectedApp == constants.TESTCODE_GENERATION && (
                <div style={{ margin: "8px 16px" }}>
                  <Radio.Group
                    value={codeViewMode}
                    onChange={handleCodeViewChange}
                    size="middle"
                    optionType="button"
                    buttonStyle="solid"
                  >
                    <Radio.Button value="normal">Normal Code</Radio.Button>
                    <Radio.Button
                      value="stepwise"
                      disabled={steps.length === 0}
                    >
                      Stepwise Code
                    </Radio.Button>
                  </Radio.Group>
                </div>
              )}
              <div className="syntax-scroll-x-python" style={{ width: "100%" }}>
                <div style={{ width: "100%" }}>
                  <SyntaxHighlighter
                    style={dracula}
                    language={match[1]}
                    wrapLines={false}
                    useInlineStyles={true}
                    lineProps={() => ({})}
                    showLineNumbers={false}
                    {...props}
                  >
                    {codeForSyntaxHighlighter}
                  </SyntaxHighlighter>
                </div>
              </div>
            </>
          );
        }

        return (
          <code
            {...props}
            style={{
              padding: ".2rem .4rem",
              borderRadius: "4px",
              background: "#f5f5f5",
              color: "#333",
            }}
          >
            {codeContent}
          </code>
        );
      },
    }),
    [activeStep, steps, codeViewMode, containerHeight, selectedApp]
  );

  // Scroll highlighted lines into view when activeStep changes
  const lastScrollTopRef = useRef(0);
  useLayoutEffect(() => {
    if (codeContainerRef.current && codeViewMode === "stepwise" && activeStep !== null) {
      const container = codeContainerRef.current;

      // Restore previous scrollTop if it was reset
      if (container.scrollTop === 0 && lastScrollTopRef.current > 0) {
        container.scrollTop = lastScrollTopRef.current;
      }

      const highlightedEls = container.querySelectorAll('[data-highlighted-step="true"]');
      if (highlightedEls.length > 0) {
        // Scroll the first highlighted element into view, centered)
        highlightedEls[0].scrollIntoView({ block: "center", inline: "start", behavior: "smooth" });
      }

      // Store the current scrollTop for the next render
      lastScrollTopRef.current = container.scrollTop;
    }
  }, [activeStep, codeViewMode]);

  return (
    <div className="markdown-wrapper">
      <div className="markdown-container">
        <ReactMarkdown children={content} remarkPlugins={[remarkGfm]} components={markdownComponents} />
      </div>
    </div>
  );
}

export default MarkDowns;
