import React from "react";
import { faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./FailureMessageBox.scss";
import { useDispatch, useSelector } from "react-redux";
import { retryProcess } from "../../../store/actions/chatbotAction";
import { selectTaskId } from "../../../store/selectors/chatSelectors";
import MarkDowns from "../../markDown/markDown";

const FailureMessageBox = (props) => {
  const { erroredFiles, message, center = false, small = false } = props;
  const dispatch = useDispatch();
  const task_id = useSelector(selectTaskId);

  const handleRetry = () => {
    dispatch(retryProcess(task_id));
  };

  let containerClass = "failure__container";
  if (center) containerClass = containerClass.concat(" ", "failure-center");
  if (small) containerClass = containerClass.concat(" ", "failure-small");

  return (
    <div className={containerClass}>
      <div className="icon__container">
        <FontAwesomeIcon className="failure__icon" icon={faCircleExclamation} />
      </div>
      <div className="info__container">
        {!center && <MarkDowns content={message} />}
        {center && <p>{message}</p>}
        <div className="info__controls">
          {!erroredFiles && <button onClick={handleRetry}>Retry</button>}
        </div>
      </div>
    </div>
  );
};

export default FailureMessageBox;
