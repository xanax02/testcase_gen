import React from "react";
import { Input, Select } from "antd";
import { useSelector } from "react-redux";
import { selectSelectedApp } from "../../../store/selectors/appSelector";
import constants from "../../../constants";
import "./Ratings.scss";

const { Option } = Select;

/**
 * RatingModalContent component for collecting user ratings and optional comments
 * @param {number} ratingValue - Current rating value
 * @param {function} setRatingValue - Function to update rating value
 * @param {string} reviewComment - Current review comment
 * @param {function} setReviewComment - Function to update review comment
 * @param {string} timeToFinalize - Current time to finalize selection
 * @param {function} setTimeToFinalize - Function to update time to finalize
 * @param {string} difficultyLevel - Current difficulty level selection
 * @param {function} setDifficultyLevel - Function to update difficulty level
 * @returns {JSX.Element} Rating form component
 */
export const RatingModalContent = ({
  ratingValue,
  setRatingValue,
  reviewComment,
  setReviewComment,
  timeToFinalize,
  setTimeToFinalize,
  difficultyLevel,
  setDifficultyLevel,
}) => {
  const selectedApp = useSelector(selectSelectedApp);
  const isTestCodeGenApp = selectedApp === constants.TESTCODE_GENERATION;

  const ratingNumbers = Array.from({ length: 10 }, (_, i) => i + 1);
  const THEME_COLOR = '#7453c8';

  // Default values (used only for UI until user sets their own)
  const defaultRating = 5;
  const defaultTimeToFinalize = 120;
  const defaultDifficulty = 'medium';

  return (
    <div className="rating-modal-content">
      <div className="numeric-rating">
        <p className="rating-label">How would you rate this response? (1-10)</p>
        <div className="rating-buttons">
          {ratingNumbers.map((num) => {
            const isSelected = (ratingValue ?? defaultRating) === num;
            return (
              <button
                key={num}
                className={`rating-number-btn ${isSelected ? 'selected' : ''}`}
                style={{
                  backgroundColor: isSelected ? THEME_COLOR : 'transparent',
                  color: isSelected ? '#fff' : THEME_COLOR,
                  borderColor: THEME_COLOR
                }}
                onClick={() => setRatingValue(num)}
              >
                {num}
              </button>
            );
          })}
        </div>
      </div>

      {isTestCodeGenApp && (
        <div className="additional-fields">
          <div className="time-to-finalize">
            <p>Time to finalize (minutes):</p>
            <Select
              value={timeToFinalize ?? defaultTimeToFinalize}
              onChange={(value) => setTimeToFinalize(parseInt(value))}
              placeholder="Select time taken"
            >
              <Option value={30}>{"< 30 min"}</Option>
              <Option value={120}>30 min - 2 hrs</Option>
              <Option value={240}>2-4 hrs</Option>
              <Option value={300}>{"> 4 hrs"}</Option>
            </Select>
          </div>

          <div className="difficulty-level">
            <p>Difficulty level:</p>
            <Select
              value={difficultyLevel ?? defaultDifficulty}
              onChange={setDifficultyLevel}
              placeholder="Select difficulty"
            >
              <Option value="easy">Easy</Option>
              <Option value="medium">Medium</Option>
              <Option value="hard">Hard</Option>
            </Select>
          </div>
        </div>
      )}

      <div className="rating-comment">
        <p>Comments (Optional):</p>
        <Input.TextArea
          rows={4}
          value={reviewComment ?? ''}
          onChange={(e) => setReviewComment(e.target.value)}
          placeholder="What did you like or dislike about this response?"
        />
      </div>
    </div>
  );
};

/**
 * ReviewModalContent component for displaying user review comments
 * @param {string} reviewComment - Review comment to display
 * @param {string} timeToFinalize - Time to finalize to display
 * @param {string} difficultyLevel - Difficulty level to display
 * @param {string} selectedApp - The current selected app
 * @returns {JSX.Element} Review display component
 */
export const ReviewModalContent = ({ 
  reviewComment, 
  ratingValue,
  timeToFinalize, 
  difficultyLevel,
  selectedApp,  // Add this new prop for the rating value
}) => {
  const isTestCodeGenApp = selectedApp === constants.TESTCODE_GENERATION;

  // Convert numeric timeToFinalize to human-readable format
  const getTimeLabel = (time) => {
    if (!time) return 'N/A';
    switch(time) {
      case 30: return "< 30 min";
      case 120: return "30 min - 2 hrs";
      case 240: return "2-4 hrs";
      case 300: return "> 4 hrs";
      default: return `${time} minutes`;
    }
  };

  const ratingNumbers = Array.from({ length: 10 }, (_, i) => i + 1);
  const THEME_COLOR = '#7453c8';

  return (
    <div className="rating-modal-content">
      <div className="numeric-rating">
        <p className="rating-label">Your Rating</p>
        <div className="rating-buttons">
          {ratingNumbers.map((num) => (
            <button
              key={num}
              className={`rating-number-btn ${ratingValue === num ? 'selected' : ''}`}
              style={{
                backgroundColor: ratingValue === num ? THEME_COLOR : 'transparent',
                color: ratingValue === num ? '#fff' : THEME_COLOR,
                borderColor: THEME_COLOR,
                cursor: 'default',
              }}
              disabled
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      {isTestCodeGenApp && (
        <div className="additional-fields">
          <div className="time-to-finalize">
            <p>Time to finalize:</p>
            <div className="readonly-field">
              {getTimeLabel(timeToFinalize)}
            </div>
          </div>

          <div className="difficulty-level">
            <p>Difficulty level:</p>
            <div className="readonly-field">{difficultyLevel || 'N/A'}</div>
          </div>
        </div>
      )}

      <div className="rating-comment">
        <p>Comments:</p>
        <div className="readonly-textarea">
          {reviewComment || "No comments provided."}
        </div>
      </div>
    </div>
  );
};
