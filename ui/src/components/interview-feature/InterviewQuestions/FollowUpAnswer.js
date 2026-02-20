import React, { useState } from "react";
import MarkDowns from "../../markDown/markDown";
import "./InterviewQuestions.scss";

const FollowUpAnswer = ({ answer }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const isMarkdown = (text) => {
    return /```[\s\S]*?```/.test(text) || /`[^`]+`/.test(text);
  };

  return (
    <div>
      <p className="follow-up-toggle" onClick={toggleExpand}>
        <strong>Answer:</strong>
        <span className={`toggle-button ${isExpanded ? "open" : ""}`}></span>
      </p>
      {isExpanded && (
        <div className="answer">
          {isMarkdown(answer) ? (
            <MarkDowns content={answer} />
          ) : (
            <p>{answer}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default FollowUpAnswer;
