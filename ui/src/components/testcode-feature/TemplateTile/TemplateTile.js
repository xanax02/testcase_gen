import { faFileContract, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import "./TemplateTile.scss";
import { useDispatch, useSelector } from "react-redux";
import { removeTestcodeTemplate } from "../../../store/actions/testcodeActions";
import { selectDetails } from "../../../store/selectors/RagSelectors";
import { Checkbox } from "antd"; // Import Checkbox from Ant Design (antd)
import InfoTooltip from "../../common/InfoTooltip";

const TemplateTile = ({
  id,
  index,
  title,
  lang,
  score,
  setOpenCallback,
  isClosable = false,
  addTcFlag, // Receive addTcFlag from parent
  handleAddTcToggle, // Receive handleAddTcToggle from parent
  source,
}) => {
  const dispatch = useDispatch();
  const status = useSelector(selectDetails)?.status;

  const handleCancel = () => {
    dispatch(removeTestcodeTemplate(id));
  };

  const handleClick = () => {
    try {
      setOpenCallback(); // Call the callback function to open modal or perform action
    } catch (error) {
      // Log any error if it occurs
    }
  };

  const handleChangeCheckbox = (id) => {
    try {
      handleAddTcToggle(id); // Toggle the addTcFlag on checkbox change
    } catch (error) {
      //Do nothing (we intentionally don't want to handle errors)
    }
  };

  return (
    <div className="chatwindow-template__contaier" onClick={handleClick}>
      <FontAwesomeIcon className="template-icon" icon={faFileContract} />
      <div className="template-details">
        <div className="details-config">
          <p>Template {index}</p>
          <div className="details-title">
            <p>:</p>
            <p className="steps-title">{title}</p>
          </div>
        </div>
        <div>
          <p className="config-lang">{lang}</p>
          {score && score > 0 && <p className="config-lang">score: {score}</p>}
        </div>
      </div>
      {/* Add TC Checkbox */}
      {status === "processed" && source === "add" && (
        <div
          className="add-tc-checkbox"
          onClick={(e) => e.stopPropagation()} // Prevent parent click event
        >
          <Checkbox
            checked={addTcFlag}
            onChange={() => handleChangeCheckbox(id)} // No need to stop propagation again here
          >
            <span style={{ display: 'flex', alignItems: 'center' }}>
              Add To Rag
              {/* Stop propagation on the tooltip wrapper so clicking it doesn't toggle the checkbox */}
              <div onClick={(e) => e.stopPropagation()} style={{ marginLeft: '4px' }}>
                <InfoTooltip content="Include this template in the knowledge base to improve future code generation accuracy." />
              </div>
            </span>
          </Checkbox>
        </div>
      )}

      {/* Cancel Icon */}
      {!isClosable && (
        <div
          className="cancel-icon"
          onClick={(e) => {
            e.stopPropagation();
            handleCancel();
          }}
        >
          <FontAwesomeIcon icon={faXmark} />
        </div>
      )}
    </div>
  );
};

export default TemplateTile;
