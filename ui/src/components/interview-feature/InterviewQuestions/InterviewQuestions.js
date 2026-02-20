//  renderInterviewQuestions.js
import React from "react";
import "./InterviewQuestions.scss";
import FollowUpAnswer from "./FollowUpAnswer";
import MarkDowns from "../../markDown/markDown";
import InfoTooltip from "../../common/InfoTooltip";

const isMarkdown = (text) => {
  return /```[\s\S]*?```/.test(text) || /`[^`]+`/.test(text);
};

const renderInterviewQuestions = (testCases) => {
  return testCases.map((testCase, index) => (
    <div key={index} className="interview-question-container">
      <div className="section">
        <div style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
          <h2 style={{ marginBottom: 0, marginRight: "8px" }}>Technical Questions:</h2>
          <InfoTooltip content="Questions focusing on specific coding skills, algorithms, and practical implementation." />
        </div>
        {(testCase.technicalQuestions || []).map((question, qIndex) => (
          <div key={qIndex} className="question-block">
            <p style={{ display: "flex", alignItems: "center" }}>
              <strong>Difficulty:</strong> <span style={{ marginLeft: "4px", marginRight: "4px" }}>{question.Difficulty}</span>
              <InfoTooltip content="The estimated complexity level of the question." />
            </p>
            <p>
              <strong>Question {qIndex + 1}:</strong> {question.question}
            </p>
            <p>
              <strong>Answer:</strong>{" "}
              {isMarkdown(question.answer) ? (
                <MarkDowns content={question.answer} />
              ) : (
                question.answer
              )}
            </p>
            <ul>
              {(question.followUpQuestions || []).map((followUp, fIndex) => (
                <li key={fIndex} className="follow-up-question">
                  <p>
                    <strong>Follow-up Question {fIndex + 1}:</strong>{" "}
                    {followUp.question}
                  </p>
                  <FollowUpAnswer answer={followUp.answer} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="section">
        <div className="divider"></div>
        <div style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
          <h2 style={{ marginBottom: 0, marginRight: "8px" }}>Conceptual Questions:</h2>
          <InfoTooltip content="Questions focusing on theoretical knowledge, system design, and understanding of core principles." />
        </div>
        {(testCase.conceptualQuestions || []).map((question, qIndex) => (
          <div key={qIndex} className="question-block">
            <p style={{ display: "flex", alignItems: "center" }}>
              <strong>Difficulty:</strong> <span style={{ marginLeft: "4px", marginRight: "4px" }}>{question.Difficulty}</span>
              <InfoTooltip content="The estimated complexity level of the question." />
            </p>
            <p>
              <strong>Question {qIndex + 1}:</strong> {question.question}
            </p>
            <p>
              <strong>Answer:</strong>{" "}
              {isMarkdown(question.answer) ? (
                <MarkDowns content={question.answer} />
              ) : (
                question.answer
              )}
            </p>
            <ul>
              {(question.followUpQuestions || []).map((followUp, fIndex) => (
                <li key={fIndex} className="follow-up-question">
                  <p>
                    <strong>Follow-up Question {fIndex + 1}:</strong>{" "}
                    {followUp.question}
                  </p>
                  <FollowUpAnswer answer={followUp.answer} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  ));
};

export default renderInterviewQuestions;