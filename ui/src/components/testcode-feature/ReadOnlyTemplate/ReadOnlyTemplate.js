import React from "react";
import { useSelector } from "react-redux";
import {
  selectTestTemplateCode,
  selectTestTemplateSteps,
} from "../../../store/selectors/testcodeSelector";
import MarkDowns from "../../markDown/markDown";
import "./ReadOnlyTemplate.scss";

const ReadOnlyTemplate = () => {
  const testcode = useSelector(selectTestTemplateCode);
  const teststeps = useSelector(selectTestTemplateSteps);

  //this should be changed and should be dynamic based on future enhancement when more langs are supported in app
  const codeMarkdown = `\`\`\`python\n${testcode}\n\`\`\``;
  // const stepsMarkdown = `\`\`\`\n${teststeps}\n\`\`\``;

  return (
    <div className="readonly-temp__container">
      <div className="readonly-steps">
        <p>TestSteps</p>
        {/* <MarkDowns content={stepsMarkdown} /> */}
        <div className="steps-container">{teststeps}</div>
      </div>
      <div className="readonly-code">
        <p>Testcode</p>
        <MarkDowns content={codeMarkdown} />
      </div>
    </div>
  );
};

export default ReadOnlyTemplate;
