import PropTypes from "prop-types";
import { get } from "lodash";
import { Button, Input, InputNumber, Select } from "antd";
import { EyeFilled, EyeInvisibleFilled } from "@ant-design/icons";

import "./StyledInputField.scss";
import { InfoCircleFilled } from "@ant-design/icons";
import { useState } from "react";

const LOGIN_WITH_PASS = process.env.REACT_APP_LOGIN_WITH_PASS;

export function StyledInputField({ field, form, type, ...props }) {
  const { label } = props;
  const { errors, touched, values, setFieldTouched, handleBlur } = form;
  const { name } = field;
  const [showPassword, setShowPassword] = useState(false);
  const ComponentMapping = {
    textarea: Input.TextArea,
    select: Select,
    number: InputNumber,
    comment: Input.TextArea,
    passwordToggle: Input,
    default: Input,
  };
  const Component = ComponentMapping[type] || ComponentMapping.default;
  const fieldError = get(errors, name);
  const fieldTouched = get(touched, name);
  const handlePasswordToggle = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };
  return (
    <div
      className={`styled-input-field${
        type === "passwordToggle" ? " password-toggle" : ""
      }`}
    >
      <div className="label">{label}</div>
      <div className="input-container">
        <Component
          className={`input-styled${
            type === "passwordToggle" ? " password-input" : ""
          }`}
          data-testid={`input-${name}`}
          {...field}
          {...props}
          onBlur={(e) => {
            if (!fieldError && fieldTouched) {
              setFieldTouched(name, false, true);
            } else if (!values[name] && !fieldTouched) {
              handleBlur(e);
            }
          }}
          type={
            type === "passwordToggle" && !showPassword ? "password" : "text"
          }
          disabled={LOGIN_WITH_PASS === "FALSE" ? true : false}
        />
        {type === "passwordToggle" && (
          <Button
            type="text"
            icon={showPassword ? <EyeInvisibleFilled /> : <EyeFilled />}
            onClick={handlePasswordToggle}
            className="password-toggle-button"
          />
        )}
      </div>
      <span className="form-error-message">
        {fieldError && fieldTouched ? (
          <>
            <InfoCircleFilled className="error-info-icon" />{" "}
            <span>{fieldError}</span>
          </>
        ) : null}
      </span>
    </div>
  );
}

StyledInputField.propTypes = {
  field: PropTypes.object.isRequired,
  form: PropTypes.object.isRequired,
};
